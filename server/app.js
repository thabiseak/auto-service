require('dotenv').config(); // Load environment variables from .env file

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");
const inventoryRoutes = require("./api/routes/inventoryRoutes");
const adminRoutes = require("./api/routes/adminRoutes");
const loginRoutes = require("./api/routes/loginRoutes");
const notificationRoutes = require("./api/routes/notificationRoutes");
const chatbotRoutes = require("./api/routes/chatbotRoutes");
const paymentRoutes = require("./api/routes/paymentRoutes");
const Cookies = require('js-cookie');

app.use(bodyParser.json());
app.use(cors());

// Serve static files from the "uploads" directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

/// atlas
mongoose
.connect("mongodb+srv://thabuthavanesan_db_user:B9QVdtXF5Yo5Xh5m@cluster0.bg1a40i.mongodb.net/gearup?retryWrites=true&w=majority&appName=Cluster0", {
  serverSelectionTimeoutMS: 30000, // Increase timeout to 30s
  socketTimeoutMS: 45000,
})
.then(() => {
  console.log("✅ Connected to MongoDB Atlas successfully");
  console.log("📊 Database: gearup");
})
.catch((error) => {
  console.error("❌ Failed to connect to MongoDB Atlas");
  console.error("Error:", error.message);
  console.error("\n🔧 To fix this:");
  console.error("1. Go to MongoDB Atlas → Network Access");
  console.error("2. Add your current IP address or use 0.0.0.0/0 for development");
  console.error("3. Restart the server\n");
});

// Handle connection errors after initial connection
mongoose.connection.on('error', (error) => {
  console.error('❌ MongoDB connection error:', error.message);
});

mongoose.connection.on('disconnected', () => {
  console.log('⚠️ MongoDB disconnected');
});

mongoose.connection.on('reconnected', () => {
  console.log('✅ MongoDB reconnected');
});

// Use routes
app.use("/api", adminRoutes);
app.use("/api", loginRoutes);
app.use("/api", require("./api/routes/bookingRoutes"));
app.use("/api", require("./api/routes/userRoutes"));
app.use("/api", notificationRoutes);
app.use("/api", chatbotRoutes);
app.use("/api", paymentRoutes);
app.use("/api", inventoryRoutes);
app.use("/api", require("./api/routes/mechanicRoutes"));
app.use("/api", require("./api/routes/ratingRoutes")); // Make sure path matches your project structure

app.get('/set-cookie', (req, res) => {
  res.cookie('myCookie', 'cookieValue', {
    httpOnly: true,
    secure: true,
    sameSite: 'Lax', // or 'Strict' or 'None'
  });
  res.send('Cookie has been set');
});

Cookies.set('myCookie', 'cookieValue', {
  expires: 7, // 7 days
  secure: true,
  sameSite: 'Lax', // or 'Strict' or 'None'
});

module.exports = app;
