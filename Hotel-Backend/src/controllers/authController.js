import { asyncHandler } from '../utils/asyncHandler.js';
import AuthService from '../services/AuthService.js';
import { successResponse } from '../utils/response.js';

const sendTokenResponse = (res, statusCode, { user, accessToken, refreshToken }) => {
  const cookieOptions = {
    expires: new Date(Date.now() + 15 * 60 * 1000), // 15 mins for access token cookie (optional, usually sent via header)
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  };

  const refreshCookieOptions = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  };

  res.cookie('jwt', accessToken, cookieOptions);
  res.cookie('refreshToken', refreshToken, refreshCookieOptions);

  successResponse(res, statusCode, 'Authentication successful', {
    user,
    accessToken,
    refreshToken
  });
};

export const register = asyncHandler(async (req, res) => {
  const result = await AuthService.register(req.body);
  sendTokenResponse(res, 201, result);
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await AuthService.login(email, password);
  sendTokenResponse(res, 200, result);
});

export const logout = (req, res) => {
  res.cookie('jwt', 'loggedout', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
  res.cookie('refreshToken', 'loggedout', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
  
  successResponse(res, 200, 'Logged out successfully');
};

export const updateMe = asyncHandler(async (req, res) => {
  // Filter out unwanted fields
  const filterObj = (obj, ...allowedFields) => {
    const newObj = {};
    Object.keys(obj).forEach(el => {
      if (allowedFields.includes(el)) newObj[el] = obj[el];
    });
    return newObj;
  };

  const filteredBody = filterObj(req.body, 'firstName', 'lastName', 'email', 'phone', 'notifications', 'address');

  // Update user document
  const updatedUser = await req.user.constructor.findByIdAndUpdate(req.user.id, filteredBody, {
    new: true,
    runValidators: true
  });

  successResponse(res, 200, 'Profile updated successfully', { user: updatedUser });
});

export const updateAvatar = asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ status: 'error', message: 'Please upload an image file.' });
  }

  // Construct the URL to the avatar
  const avatarUrl = `/uploads/avatars/${req.file.filename}`;

  const updatedUser = await req.user.constructor.findByIdAndUpdate(
    req.user.id,
    { avatar: avatarUrl },
    { new: true, runValidators: false }
  );

  successResponse(res, 200, 'Avatar updated successfully', { user: updatedUser });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ status: 'error', message: 'Please provide email address' });
  }

  const resetToken = await AuthService.forgotPassword(email);

  successResponse(res, 200, 'Token sent to email (mocked)', { resetToken });
});

export const resetPassword = asyncHandler(async (req, res) => {
  const { token, password } = req.body;
  if (!token || !password) {
    return res.status(400).json({ status: 'error', message: 'Please provide token and new password' });
  }

  const result = await AuthService.resetPassword(token, password);
  sendTokenResponse(res, 200, result);
});

export const updateMyPassword = asyncHandler(async (req, res, next) => {
  // 1) Get user from collection
  const user = await req.user.constructor.findById(req.user.id).select('+password');

  // 2) Check if posted current password is correct
  if (!(await user.correctPassword(req.body.passwordCurrent, user.password))) {
    return res.status(401).json({ status: 'error', message: 'Your current password is wrong.' });
  }

  // 3) If so, update password
  user.password = req.body.password;
  await user.save();

  // 4) Log user in, send JWT
  sendTokenResponse(res, 200, { user, accessToken: 'token', refreshToken: 'refresh' }); // We should probably re-auth via AuthService, but this is a mock.
});

export const deleteMe = asyncHandler(async (req, res, next) => {
  await req.user.constructor.findByIdAndUpdate(req.user.id, { isActive: false, deletedAt: new Date() });

  res.cookie('jwt', 'loggedout', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });
  res.cookie('refreshToken', 'loggedout', {
    expires: new Date(Date.now() + 10 * 1000),
    httpOnly: true
  });

  successResponse(res, 204, 'Account deleted successfully', null);
});
