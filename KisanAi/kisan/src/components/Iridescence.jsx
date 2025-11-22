import { Renderer, Program, Mesh, Triangle } from "ogl";
import { useEffect, useRef } from "react";
import "./Iridescence.css";

const vertexShader = `
attribute vec2 uv;
attribute vec2 position;
varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const fragmentShader = `
precision highp float;

uniform float uTime;
uniform vec2 uResolution;
uniform vec3 uColor;
uniform vec2 uMouse;
uniform float uAmplitude;
uniform float uSpeed;

varying vec2 vUv;

void main() {
  vec2 uv = (vUv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);

  uv += (uMouse - 0.5) * uAmplitude;

  float t = uTime * uSpeed;
  float v = 0.0;

  for (float i = 1.0; i < 5.0; i++) {
    v += sin(i * 3.0 * uv.x + t) * 0.15;
    v += cos(i * 4.0 * uv.y - t) * 0.15;
  }

  vec3 col = vec3(
    0.5 + 0.5 * sin(v + t),
    0.5 + 0.5 * sin(v + t * 1.2),
    0.5 + 0.5 * sin(v + t * 1.5)
  );

  col *= uColor;

  gl_FragColor = vec4(col, 1.0);
}
`;

export default function Iridescence({
  color = [0.9, 1.0, 0.9],
  speed = 1.0,
  amplitude = 0.15,
  mouseReact = true,
  ...rest
}) {
  const containerRef = useRef(null);
  const mouse = useRef([0.5, 0.5]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const renderer = new Renderer({ alpha: true, antialias: true });
    const gl = renderer.gl;

    container.appendChild(gl.canvas);

    let width = container.clientWidth;
    let height = container.clientHeight;

    renderer.setSize(width, height);

    const geometry = new Triangle(gl);

    const program = new Program(gl, {
      vertex: vertexShader,
      fragment: fragmentShader,
      uniforms: {
        uTime: { value: 0 },
        uResolution: { value: new Float32Array([width, height]) },
        uColor: { value: new Float32Array(color) },
        uMouse: { value: new Float32Array(mouse.current) },
        uAmplitude: { value: amplitude },
        uSpeed: { value: speed },
      },
    });

    const mesh = new Mesh(gl, { geometry, program });

    let raf;

    const update = (t) => {
      raf = requestAnimationFrame(update);
      program.uniforms.uTime.value = t * 0.001;
      renderer.render({ scene: mesh });
    };
    update(0);

    const resize = () => {
      width = container.clientWidth;
      height = container.clientHeight;

      renderer.setSize(width, height);
      program.uniforms.uResolution.value = new Float32Array([width, height]);
    };

    window.addEventListener("resize", resize);

    const handleMouse = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.current = [
        (e.clientX - rect.left) / rect.width,
        1 - (e.clientY - rect.top) / rect.height,
      ];
      program.uniforms.uMouse.value = new Float32Array(mouse.current);
    };

    if (mouseReact) {
      container.addEventListener("mousemove", handleMouse);
    }

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      if (mouseReact) container.removeEventListener("mousemove", handleMouse);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      container.removeChild(gl.canvas);
    };
  }, [color, speed, amplitude, mouseReact]);

  return <div ref={containerRef} className="iridescence-container" {...rest} />;
}