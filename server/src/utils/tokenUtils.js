const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const RefreshToken = require('../models/refreshTokenSchema');

const generateAccessToken = (user) => {
  return jwt.sign(
    {
      _id: user._id,
      userName: user.userName,
      userEmail: user.userEmail,
      role: user.role
    },
    process.env.JWT_SECRET,
    { expiresIn: '15m' }
  );
};

const generateRefreshToken = async (userId) => {
  const token = crypto.randomBytes(64).toString('hex');
  const expiresAt = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);

  await RefreshToken.create({
    token,
    userId,
    expiresAt
  });

  return token;
};

const verifyRefreshToken = async (token) => {
  const refreshToken = await RefreshToken.findOne({ token }).populate('userId');

  if (!refreshToken) {
    throw new Error('Invalid refresh token');
  }

  if (refreshToken.expiresAt < new Date()) {
    await RefreshToken.deleteOne({ token });
    throw new Error('Refresh token expired');
  }

  return refreshToken.userId;
};

const revokeRefreshToken = async (token) => {
  await RefreshToken.deleteOne({ token });
};



module.exports = {
  generateAccessToken,
  generateRefreshToken,
  verifyRefreshToken,
  revokeRefreshToken,
};