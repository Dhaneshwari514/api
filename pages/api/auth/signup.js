import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/User';
import { validateSignupInput, hashPassword } from '../../../lib/auth';

// Mock database for development mode (shared with login.js)
const mockUsers = global.mockUsers || [];
if (!global.mockUsers) global.mockUsers = mockUsers;

export default async function handler(req, res) {
  // Only allow POST method
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    // Connect to database
    const db = await dbConnect();
    const devMode = db.connection?.mock === true;

    // Validate input data
    const { isValid, errors } = validateSignupInput(req.body);
    if (!isValid) {
      return res.status(400).json({ success: false, errors });
    }

    const { 
      fullName, 
      emailOrUsername, 
      password, 
      school, 
      age, 
      class: userClass, 
      gender, 
      role, 
      language, 
      termsAccepted 
    } = req.body;

    // Development mode logic
    if (devMode) {
      console.log('Using mock database for signup');
      
      // Check if user already exists in mock database
      const existingUser = mockUsers.find(user => user.emailOrUsername === emailOrUsername);
      if (existingUser) {
        return res.status(400).json({ 
          success: false, 
          errors: { emailOrUsername: 'User with this email or username already exists' } 
        });
      }

      // Hash password
      const hashedPassword = await hashPassword(password);

      // Create mock user with ID
      const mockUser = {
        _id: `mock_${Date.now()}`,
        fullName,
        emailOrUsername,
        password: hashedPassword,
        school,
        age,
        class: userClass,
        gender,
        role,
        language,
        termsAccepted,
        createdAt: new Date()
      };
      
      // Add to mock database
      mockUsers.push(mockUser);

      // Return success response
      return res.status(201).json({
        success: true,
        message: 'User registered successfully (Development Mode)',
        user: {
          id: mockUser._id,
          fullName: mockUser.fullName,
          emailOrUsername: mockUser.emailOrUsername,
          role: mockUser.role,
          language: mockUser.language
        }
      });
    }

    // Production mode with real MongoDB
    // Check if user already exists
    const existingUser = await User.findOne({ emailOrUsername });
    if (existingUser) {
      return res.status(400).json({ 
        success: false, 
        errors: { emailOrUsername: 'User with this email or username already exists' } 
      });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create new user
    const user = await User.create({
      fullName,
      emailOrUsername,
      password: hashedPassword,
      school,
      age,
      class: userClass,
      gender,
      role,
      language,
      termsAccepted
    });

    // Return success response (excluding password)
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        emailOrUsername: user.emailOrUsername,
        role: user.role,
        language: user.language
      }
    });
  } catch (error) {
    console.error('Signup error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error during registration',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}