const jwt = require('jsonwebtoken');

module.exports = function(requiredRole) {
  return (req, res, next) => {
    const header = req.header('Authorization');
    if (!header) return res.status(401).json({ msg: 'No token, authorization denied' });
    const parts = header.split(' ');
    if (parts.length !== 2 || parts[0] !== 'Bearer') return res.status(401).json({ msg: 'Malformed token' });
    const token = parts[1];
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded; // { id, role }
      if (requiredRole && req.user.role !== requiredRole) return res.status(403).json({ msg: 'Forbidden' });
      next();
    } catch (err) {
      return res.status(401).json({ msg: 'Token is not valid' });
    }
  };
};
