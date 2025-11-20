require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./api/schemas/adminSchema');
const User = require('./api/schemas/userSchema');
const bcrypt = require('bcryptjs');

const MONGO_URL = process.env.MONGO_URL || "mongodb+srv://thabuthavanesan_db_user:B9QVdtXF5Yo5Xh5m@cluster0.bg1a40i.mongodb.net/gearup?retryWrites=true&w=majority&appName=Cluster0";

async function seed() {
  await mongoose.connect(MONGO_URL, { serverSelectionTimeoutMS: 10000 });

  // Seed admin
  const adminUsername = 'admin';
  const adminEmail = 'admin@gearup.com';
  const adminPassword = await bcrypt.hash('Admin123!', 10);
  let admin = await Admin.findOne({ $or: [{ username: adminUsername }, { email: adminEmail }] });
  if (!admin) {
    admin = new Admin({ username: adminUsername, email: adminEmail, password: adminPassword });
    await admin.save();
    console.log('✅ Admin seeded');
  } else {
    console.log('ℹ️ Admin already exists');
  }

  // Seed sample users (with required fields)
  const users = [
    { username: 'user1', email: 'user1@gearup.com', password: 'User123!', phone: '1234567890', fullname: 'User One', address: 'Address 1', securityQuestion: 'What is your favorite color?', answer: 'Blue' },
    { username: 'user2', email: 'user2@gearup.com', password: 'User123!', phone: '2345678901', fullname: 'User Two', address: 'Address 2', securityQuestion: 'What is your pet’s name?', answer: 'Max' }
  ];
  for (const u of users) {
    let user = await User.findOne({ $or: [{ username: u.username }, { email: u.email }] });
    if (!user) {
      user = new User({ ...u, password: await bcrypt.hash(u.password, 10) });
      await user.save();
      console.log(`✅ User seeded: ${u.username}`);
    } else {
      console.log(`ℹ️ User already exists: ${u.username}`);
    }
  }

  await mongoose.disconnect();
  console.log('✅ Seeding complete');
}

seed().catch(e => { console.error(e); mongoose.disconnect(); });
