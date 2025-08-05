import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const createAdmin = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    const hashedPassword = await bcrypt.hash('yourPassword123', 10);
    await User.create({ email: 'you@example.com', password: hashedPassword });
    console.log('✅ Admin created');
    mongoose.disconnect();
};

createAdmin();
