const RefreshToken = require("../models/refreshTokenSchema");

const authenticateRefreshToken = async (req, res, next) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(401).json({
        success: false,
        message: "No refresh token found",
      });
    }

    const tokenDoc = await RefreshToken.findOne({ token: refreshToken }).populate('userId');

    if (!tokenDoc) {
      return res.status(401).json({
        success: false,
        message: "Invalid refresh token",
      });
    }

    if (tokenDoc.expiresAt < new Date()) {
      await RefreshToken.deleteOne({ token: refreshToken });
      return res.status(401).json({
        success: false,
        message: "Refresh token expired",
      });
    }
    req.user = {
      _id: tokenDoc.userId._id,
      userName: tokenDoc.userId.userName,
      userEmail: tokenDoc.userId.userEmail,
      role: tokenDoc.userId.role
    };

    next();
  } catch (error) {
    console.error('Refresh token authentication error:', error);
    return res.status(401).json({
      success: false,
      message: "Authentication failed",
    });
  }
};

module.exports = authenticateRefreshToken;