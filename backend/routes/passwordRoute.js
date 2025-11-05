const express = require("express");
const router = express.Router();
const zxcvbn = require("zxcvbn");

// POST /api/password/check
router.post("/check", (req, res) => {
  const { password } = req.body;

  if (!password) {
    return res.status(400).json({ error: "Password is required" });
  }

  const result = zxcvbn(password);

  return res.json({
    score: result.score, // 0 (very weak) → 4 (strong)
    feedback: result.feedback,
    crackTime: result.crack_times_display.offline_slow_hashing_1e4_per_second,
  });
});

module.exports = router;
