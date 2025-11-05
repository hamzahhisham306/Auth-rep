import express from "express";
import {
  registerUser,
  loginUser,
  refreshAccessToken,
  logoutUser,
  getUsers
} from "../controllers/authController.js";
import authenticateRefresh from "../middlewares/authenticateRefreshToken.js";
import { generateAccessToken } from "../utils/tokenUtils.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

router.post("/refresh", refreshAccessToken);

router.post("/users", getUsers)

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

export default router;