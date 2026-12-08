import jwt from 'jsonwebtoken';

const secret = process.env.JWT_SECRET;
const expiration = '2h';

export function signToken({ email, _id }) {
  const payload = { email, _id };
  return jwt.sign({ data: payload }, secret, { expiresIn: expiration });
};

export function authMiddleware(req, res, next) {
  // 1. grab the wristband off the request
  let token = req.headers.authorization;
  if (token) {
    token = token.split(' ').pop().trim();
  }

  // 2. no wristband? stop!
  if (!token) {
    return res.status(401).json({ message: 'You must be logged in to do that.' });
  }

  // 3. check the stamp is real
  try {
    const { data } = jwt.verify(token, secret, { maxAge: expiration });
    req.user = data;
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token.' });
  }

  // 4. all good, go on in!
  next();
}