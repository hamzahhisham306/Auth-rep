const express = require("express");
const {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
} = require("../controllers/authController");
const authenticateRefresh = require("../middlewares/authenticateRefreshToken");
const { generateAccessToken } = require("../utils/tokenUtils");
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.post("/refresh", refreshAccessToken);

router.post("/logout", logoutUser);

router.get("/check-auth", authenticateRefresh, (req, res) => {
  const user = req.user;
  const accessToken = generateAccessToken(user);

  res.status(200).json({
    success: true,
    message: "Authenticated user!",
    data: {
      user,
      accessToken,
    },
  });
});

module.exports = router;