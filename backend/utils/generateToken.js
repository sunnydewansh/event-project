/**
 * Generate JWT Token
 * @param {string} id - User's MongoDB _id
 * @returns {string} Signed JWT token
 */
const jwt = require('jsonwebtoken');

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '30d',
  });
};

module.exports = generateToken;
