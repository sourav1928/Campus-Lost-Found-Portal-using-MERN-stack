import User from '../../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();
const secretKey = process.env.SECRET_KEY;

const generateJWT = async (id) => {
  const token = jwt.sign({ id }, secretKey, {
    expiresIn: '24h',
  });
  return token;
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ ok: false, msg: 'Email and password required' });

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ ok: false, msg: 'Email not found' });
    }

    const validPassword = bcrypt.compareSync(password, user.password);
    if (!validPassword) {
      return res.status(401).json({ ok: false, msg: 'Incorrect password' });
    }

    const token = await generateJWT(user.id);

    // ✅ Send proper structure frontend expects
    return res.status(200).json({
      ok: true,
      user: {
        _id: user._id,
        fullname: user.fullname,
        nickname: user.nickname,
        email: user.email,
        img: user.img,
      },
      token,
    });
  } catch (error) {
    console.error("❌ Login Error:", error.message);
    return res.status(500).json({
      ok: false,
      msg: 'An error occurred while logging in',
      error: error.message,
    });
  }
};
