import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Please provide your full name'],
    trim: true,
  },
  emailOrUsername: {
    type: String,
    required: [true, 'Please provide an email or username'],
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: [6, 'Password should be at least 6 characters long'],
  },
  school: {
    type: String,
    required: [true, 'Please provide your school name'],
    trim: true,
  },
  age: {
    type: Number,
    required: [true, 'Please provide your age'],
  },
  class: {
    type: String,
    required: [true, 'Please provide your class'],
    trim: true,
  },
  gender: {
    type: String,
    required: [true, 'Please provide your gender'],
    enum: ['male', 'female', 'other'],
  },
  role: {
    type: String,
    required: [true, 'Please specify your role'],
    enum: ['student', 'teacher', 'parent'],
    default: 'student',
  },
  language: {
    type: String,
    required: [true, 'Please specify your preferred language'],
    enum: ['en', 'hi', 'ta', 'te', 'ml', 'kn', 'bn', 'gu', 'mr', 'pa'],
    default: 'en',
  },
  termsAccepted: {
    type: Boolean,
    required: [true, 'You must accept the terms and conditions'],
    validate: {
      validator: function(v) {
        return v === true;
      },
      message: 'You must accept the terms and conditions',
    },
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);