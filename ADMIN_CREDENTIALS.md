# GearUp Admin Credentials

## 🔐 Admin Account Details

**Created:** October 10, 2025

### Login Credentials
- **Username:** `admin`
- **Email:** `admin@gearup.com`
- **Password:** `Admin123!`

### Usage Instructions
1. Open your GearUp application at http://localhost:5173
2. Navigate to the admin login page
3. Use either the username `admin` or email `admin@gearup.com` as the identifier
4. Enter password: `Admin123!`

### Security Notes
- ✅ Password is securely hashed in the database using bcryptjs
- ✅ JWT tokens are used for session management
- ✅ Admin registration endpoint has been disabled for security
- ⚠️ **Keep this file secure and delete it after noting the credentials**

### Database Information
- **Admin ID:** 68e88c944b4483988d600a2d
- **Collection:** admins
- **Database:** Your MongoDB Atlas cluster

### API Endpoints
- **Login:** POST `/api/admin/login`
- **Get Bookings:** GET `/api/admin/getAllBookings`
- **Assign Mechanic:** POST `/api/admin/assignMechanic/:bookingId`

---
**Important:** Delete this file after noting the credentials for security purposes.
