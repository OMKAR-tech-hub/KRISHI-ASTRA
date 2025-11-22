// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "../components/Navbar.jsx";
// import Home from "../pages/Home.jsx";
// import Market from "../pages/Market.jsx";
// import AIDiary from "../pages/AIDiary.jsx";
// import Community from "../pages/Community.jsx";
// import CropPrediction from "../pages/CropPrediction";
// import FertilizerRecommendation from "../pages/FertilizerRecommendation";
// import WarehouseFinder from "../pages/WarehouseFinder";
// import Weather from "../pages/Weather";
// import Login from "../pages/Login";
// import Register from "../pages/Register";
// import Dashboard from "../pages/Dashboard";
// import ProtectedRoute from "../components/ProtectedRoute";

// export default function AppRouter() {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/market" element={<Market />} />
//         <Route path="/ai-diary" element={<AIDiary />} />
//         <Route path="/community" element={<Community />} />
//         <Route path="/crop-prediction" element={<CropPrediction />} />
//         <Route path="/fertilizer" element={<FertilizerRecommendation />} />
//         <Route path="/warehouse" element={<WarehouseFinder />} />
//         <Route path="/weather" element={<Weather />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/register" element={<Register />} />
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <Dashboard />
//             </ProtectedRoute>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Home from "../pages/Home.jsx";
import Market from "../pages/Market.jsx";
import AIDiary from "../pages/AIDiary.jsx";
import Community from "../pages/Community.jsx";
import CropPrediction from "../pages/CropPrediction";
import FertilizerRecommendation from "../pages/FertilizerRecommendation";
import WarehouseFinder from "../pages/WarehouseFinder";
import Weather from "../pages/Weather";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AiNews from "../pages/AiNews.jsx";


import ProtectedRoute from "../components/ProtectedRoute";

export default function AppRouter() {
  return (
    <Router>
      {/* Navbar will show on logged-in pages */}
      <Navbar />

      <Routes>
        {/* 🔒 Protected Routes */}
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/market"
          element={
            <ProtectedRoute>
              <Market />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ai-diary"
          element={
            <ProtectedRoute>
              <AIDiary />
            </ProtectedRoute>
          }
        />

        <Route
          path="/community"
          element={
            <ProtectedRoute>
              <Community />
            </ProtectedRoute>
          }
        />

        <Route
          path="/crop-prediction"
          element={
            <ProtectedRoute>
              <CropPrediction />
            </ProtectedRoute>
          }
        />

        <Route
          path="/fertilizer"
          element={
            <ProtectedRoute>
              <FertilizerRecommendation />
            </ProtectedRoute>
          }
        />

        <Route
          path="/warehouse"
          element={
            <ProtectedRoute>
              <WarehouseFinder />
            </ProtectedRoute>
          }
        />

        <Route
          path="/weather"
          element={
            <ProtectedRoute>
              <Weather />
            </ProtectedRoute>
          }
        />
         <Route path="/ainews" element={<AiNews />} />


        

        {/* 🔓 Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}