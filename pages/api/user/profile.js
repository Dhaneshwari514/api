import dbConnect from '../../../lib/dbConnect';
import User from '../../../models/User';
import { authMiddleware } from '../../../middleware/authMiddleware';

async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  try {
    await dbConnect();
    
    // Get user ID from authenticated request
    const { userId } = req.user;
    
    // Find user by ID (excluding password)
    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    // Return user profile
    return res.status(200).json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        emailOrUsername: user.emailOrUsername,
        school: user.school,
        age: user.age,
        class: user.class,
        gender: user.gender,
        role: user.role,
        language: user.language
      }
    });
  } catch (error) {
    console.error('Profile error:', error);
    return res.status(500).json({ 
      success: false, 
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
}

// Wrap the handler with the auth middleware
export default authMiddleware(handler);