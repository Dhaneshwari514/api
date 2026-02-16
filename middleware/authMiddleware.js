import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

export function authMiddleware(handler) {
  return async (req, res) => {
    try {
      // Check for token in headers
      const token = req.headers.authorization?.split(' ')[1];
      
      if (!token) {
        return res.status(401).json({ success: false, message: 'Authentication required' });
      }

      // Verify token
      const decoded = jwt.verify(token, JWT_SECRET);
      
      // Add user data to request
      req.user = {
        userId: decoded.userId,
        role: decoded.role
      };
      
      // Continue to the API handler
      return handler(req, res);
    } catch (error) {
      console.error('Auth middleware error:', error);
      return res.status(401).json({ success: false, message: 'Invalid or expired token' });
    }
  };
}