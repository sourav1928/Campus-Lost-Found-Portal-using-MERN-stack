import User from '../../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';

dotenv.config();

const secretKey = process.env.SECRET_KEY;

const generateJWT = async (id) => {
  return jwt.sign({ id }, secretKey, { expiresIn: '24h' });
};

const createUser = async (req, res) => {
  try {
    const { nickname, fullname, email, password, img } = req.body;

    if (!nickname || !fullname || !email || !password) {
      return res.status(400).json({ ok: false, msg: "Missing fields" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(200).json({ ok: false, msg: "Email already used" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = new User({
      nickname,
      fullname,
      email,
      password: hashedPassword,
      img: img || ""
    });

    await newUser.save();

    await generateJWT(newUser.id);

    return res.status(201).send("Done");
  } catch (error) {
    console.error("Signup Error:", error);
    return res.status(500).json({ ok: false, msg: "Server error" });
  }
};

export default createUser;
