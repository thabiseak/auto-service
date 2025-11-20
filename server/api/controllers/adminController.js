const Admin = require("../schemas/adminSchema");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Booking = require("../schemas/bookingSchema");
const Notification = require("../schemas/notificationSchema");
const mongoose = require("mongoose");

// Admin registration (temporary for creating admin accounts)
exports.createAdmin = async (req, res) => {
  const { username, email, password } = req.body;

  // Check if input fields are empty
  if (!username || !email || !password) {
    return res.status(400).json({
      status: "FAILED",
      message: "Empty input fields",
    });
  }

  try {
    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      $or: [{ username: username }, { email: email }],
    });

    if (existingAdmin) {
      return res.status(400).json({
        status: "FAILED",
        message: "Admin with this username or email already exists",
      });
    }

    // Hash the password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // Create new admin
    const newAdmin = new Admin({
      username: username,
      email: email,
      password: hashedPassword,
    });

    const result = await newAdmin.save();

    return res.status(201).json({
      status: "SUCCESS",
      message: "Admin created successfully",
      data: {
        id: result._id,
        username: result.username,
        email: result.email,
      },
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      status: "FAILED",
      message: "An error occurred while creating admin",
    });
  }
};

// Admin login
exports.postAdmin = async (req, res) => {
  const { identifier, password } = req.body;

  // Check if input fields are empty
  if (!identifier || !password) {
    return res.status(400).json({
      status: "FAILED",
      message: "Empty input fields",
    });
  }

  try {
    console.log(`[Admin Login] Attempting login for: ${identifier}`);
    
    // Find the admin by username or email
    const data = await Admin.findOne({
      $or: [{ username: identifier }, { email: identifier }],
    });

    console.log(`[Admin Login] Admin found:`, data ? 'Yes' : 'No');

    if (data) {
      const hashedPassword = data.password;

      // Compare the provided password with the stored hashed password
      const result = await bcrypt.compare(password, hashedPassword);

      console.log(`[Admin Login] Password match:`, result);

      if (result) {
        // Generate JWT token
        const token = jwt.sign({ id: data._id }, "your_jwt_secret", {
          expiresIn: "1h",
        });

        console.log(`[Admin Login] Login successful for: ${identifier}`);
        
        return res.status(200).json({
          status: "SUCCESS",
          message: "Login successful",
          token: token,
          data: data,
        });
      } else {
        console.log(`[Admin Login] Invalid password for: ${identifier}`);
        return res.status(401).json({
          status: "FAILED",
          message: "Invalid password",
        });
      }
    } else {
      console.log(`[Admin Login] Admin not found: ${identifier}`);
      return res.status(404).json({
        status: "FAILED",
        message: "Invalid username or email",
      });
    }
  } catch (error) {
    console.error('[Admin Login] Error:', error.message);
    console.error('[Admin Login] Stack:', error.stack);
    return res.status(500).json({
      status: "FAILED",
      message: "An error occurred during login",
      error: error.message,
    });
  }
};

// Get admin by username or email
exports.getAdmin = async (req, res) => {
  const { identifier } = req.params;

  try {
    // Find admin by either username or email
    const adminData = await Admin.findOne({
      $or: [{ username: identifier }, { email: identifier }],
    });

    if (adminData) {
      res.status(200).json({
        status: "SUCCESS",
        message: "Admin data fetched successfully",
        data: adminData,
      });
    } else {
      res.status(404).json({
        status: "FAILED",
        message: "Admin not found",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "FAILED",
      message: "An error occurred while fetching admin data",
    });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const allBookings = await Booking.find()
      .populate("userId")
      .populate("mechanicId");

    if (allBookings) {
      res.status(200).json({
        status: "SUCCESS",
        message: "Admin data fetched successfully",
        data: allBookings,
      });
    } else {
      res.status(404).json({
        status: "FAILED",
        message: "Booking not found",
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({
      status: "FAILED",
      message: "An error occurred while fetching admin data",
    });
  }
};

exports.assignMechanic = async (req, res) => {
  const bookingId = req.params.bookingId;
  const { mechanicId } = req.body;

  try {
    const mechanicObjectId = new mongoose.Types.ObjectId(mechanicId);

    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { mechanicId: mechanicObjectId, isAccepted: 'pending' },
      { new: true }
    );

    if (!booking) {
      return res.status(404).send('Booking not found');
    }

    const newNotification = new Notification({
      topic: "Booking",
      message: "Booking created successfully",
      recieverId: booking.userId,
      mechanicId: mechanicObjectId,
      bookingId: booking._id,
    });
    await newNotification.save();

    res.status(200).send('Booking updated successfully');
  } catch (error) {
    console.error('Error during updating booking', error);
    res.status(500).send('Internal Server Error');
  }
};
