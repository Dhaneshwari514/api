import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Hash password
export const hashPassword = async (password) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

// Compare password
export const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};

// Generate JWT token
export const generateToken = (userId, role) => {
  return jwt.sign(
    { 
      userId, 
      role 
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Validate email format
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

// Input validation for signup
export const validateSignupInput = (data) => {
  const errors = {};
  
  if (!data.fullName || data.fullName.trim() === '') {
    errors.fullName = 'Full name is required';
  }
  
  if (!data.emailOrUsername || data.emailOrUsername.trim() === '') {
    errors.emailOrUsername = 'Email or username is required';
  }
  
  if (!data.password || data.password.length < 6) {
    errors.password = 'Password must be at least 6 characters long';
  }
  
  if (!data.school || data.school.trim() === '') {
    errors.school = 'School name is required';
  }
  
  if (!data.age || isNaN(data.age) || data.age < 5) {
    errors.age = 'Valid age is required';
  }
  
  if (!data.class || data.class.trim() === '') {
    errors.class = 'Class is required';
  }
  
  if (!data.gender || !['male', 'female', 'other'].includes(data.gender)) {
    errors.gender = 'Gender must be male, female, or other';
  }
  
  if (!data.role || !['student', 'teacher', 'parent'].includes(data.role)) {
    errors.role = 'Role must be student, teacher, or parent';
  }
  
  if (!data.language) {
    errors.language = 'Language preference is required';
  }
  
  if (!data.termsAccepted || data.termsAccepted !== true) {
    errors.termsAccepted = 'You must accept the terms and conditions';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

// Input validation for login
export const validateLoginInput = (data) => {
  const errors = {};
  
  if (!data.emailOrUsername || data.emailOrUsername.trim() === '') {
    errors.emailOrUsername = 'Email or username is required';
  }
  
  if (!data.password || data.password.trim() === '') {
    errors.password = 'Password is required';
  }
  
  if (!data.role || !['student', 'teacher', 'parent'].includes(data.role)) {
    errors.role = 'Role must be student, teacher, or parent';
  }
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};