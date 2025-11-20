require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./api/schemas/adminSchema');
const bcrypt = require('bcryptjs');

const MONGO_URL = process.env.MONGO_URL || "mongodb+srv://thabuthavanesan_db_user:B9QVdtXF5Yo5Xh5m@cluster0.bg1a40i.mongodb.net/gearup?retryWrites=true&w=majority&appName=Cluster0";

async function seedAdmin() {
  await mongoose.connect(MONGO_URL, { serverSelectionTimeoutMS: 5000 });
  const username = 'admin';
  const email = 'admin@gearup.com';
  const password = 'Admin123!';

  const existing = await Admin.findOne({ $or: [{ username }, { email }] });
  if (existing) {
    console.log('Admin already exists:', existing);
    await mongoose.disconnect();
    return;
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const admin = new Admin({ username, email, password: hashedPassword });
  await admin.save();
  console.log('Admin seeded:', { username, email });
  await mongoose.disconnect();
}

seedAdmin().catch(e => { console.error(e); mongoose.disconnect(); });
