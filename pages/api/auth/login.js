import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/User';
import { validateLoginInput, comparePassword, generateToken } from '../../../lib/auth';

// Access the mock users array (shared with signup.js)
// In a real app, you'd use a proper state management solution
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
    const { isValid, errors } = validateLoginInput(req.body);
    if (!isValid) {
      return res.status(400).json({ success: false, errors });
    }

    const { emailOrUsername, password, role, language = 'en' } = req.body;

    // Development mode logic
    if (devMode) {
      console.log('Using mock database for login');
      
      // Find user in mock database
      const mockUser = mockUsers.find(user => 
        user.emailOrUsername === emailOrUsername && user.role === role
      );
      
      // Check if user exists
      if (!mockUser) {
        return res.status(401).json({ 
          success: false, 
          message: 'Invalid credentials or role (Development Mode)' 
        });
      }

      // Compare passwords
      const isPasswordValid = await comparePassword(password, mockUser.password);
      if (!isPasswordValid) {
        return res.status(401).json({ 
          success: false, 
          message: 'Invalid credentials (Development Mode)' 
        });
      }

      // Update language preference if provided
      if (language && language !== mockUser.language) {
        mockUser.language = language;
      }

      // Generate JWT token
      const token = generateToken(mockUser._id, mockUser.role);

      // Return success response
      return res.status(200).json({
        success: true,
        message: 'Login successful (Development Mode)',
        token,
        user: {
          id: mockUser._id,
          fullName: mockUser.fullName,
          role: mockUser.role,
          language: mockUser.language
        }
      });
    }

    // Production mode with real MongoDB
    // Find user by email/username and role
    const user = await User.findOne({ 
      emailOrUsername, 
      role 
    });

    // Check if user exists
    if (!user) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials or role' 
      });
    }

    // Compare passwords
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ 
        success: false, 
        message: 'Invalid credentials' 
      });
    }

    // Update language preference if provided
    if (language && language !== user.language) {
      user.language = language;
      await user.save();
    }

    // Generate JWT token
    const token = generateToken(user._id, user.role);

    // Return success response with token and user details
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        role: user.role,
        language: user.language
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error during login',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}