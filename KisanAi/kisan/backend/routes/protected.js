const express = require("express");
const router = express.Router();
const { verifyAccessToken, requireRole } = require("../middleware/auth");

router.get("/me", verifyAccessToken, (req, res) => {
  // req.user created by verifyAccessToken
  res.json({ user: req.user });
});

// admin-only example
router.get(
  "/admin/secret",
  verifyAccessToken,
  requireRole("admin"),
  (req, res) => {
    res.json({ secret: "only for admins" });
  }
);

module.exports = router;