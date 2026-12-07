import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;
const expiration = '2h';

export function signToken({ email, _id }) {
  const payload = { email, _id };
  return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
};