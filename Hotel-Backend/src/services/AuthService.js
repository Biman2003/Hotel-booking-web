import jwt from 'jsonwebtoken';
import UserRepository from '../repositories/UserRepository.js';
import AppError from '../utils/appError.js';
import crypto from 'crypto';

class AuthService {
  signAccessToken(id) {
    return jwt.sign({ id }, process.env.JWT_ACCESS_SECRET, {
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN
    });
  }

  signRefreshToken(id) {
    return jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN
    });
  }

  async register(userData) {
    // Check if user exists
    const existingUser = await UserRepository.findOne({ email: userData.email });
    if (existingUser) {
      throw new AppError('Email already in use', 400);
    }

    const user = await UserRepository.create(userData);
    
    // Remove password from output
    user.password = undefined;

    return {
      user,
      accessToken: this.signAccessToken(user._id),
      refreshToken: this.signRefreshToken(user._id)
    };
  }

  async login(email, password) {
    if (!email || !password) {
      throw new AppError('Please provide email and password!', 400);
    }

    const user = await UserRepository.findByEmailWithPassword(email);

    if (!user || !(await user.correctPassword(password, user.password))) {
      throw new AppError('Incorrect email or password', 401);
    }

    // Remove password from output
    user.password = undefined;

    return {
      user,
      accessToken: this.signAccessToken(user._id),
      refreshToken: this.signRefreshToken(user._id)
    };
  }
  
  async verifyToken(token) {
    try {
      return jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    } catch (err) {
      return null;
    }
  }

  async forgotPassword(email) {
    const user = await UserRepository.findOne({ email });
    if (!user) {
      throw new AppError('There is no user with that email address.', 404);
    }

    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    // In a real app, send an email here.
    // For now, return the token so the controller can send it to the client.
    return resetToken;
  }

  async resetPassword(token, newPassword) {
    // Hash the incoming token
    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await UserRepository.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() }
    });

    if (!user) {
      throw new AppError('Token is invalid or has expired', 400);
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    user.password = undefined;

    return {
      user,
      accessToken: this.signAccessToken(user._id),
      refreshToken: this.signRefreshToken(user._id)
    };
  }

  async getUserById(id) {
    return await UserRepository.findById(id);
  }
}

export default new AuthService();
