import { Route, Routes } from "react-router-dom";
import "./App.css";
import HomePage from "./Pages/HomePageNew";
import SignupOption from "./Pages/SignupOption";
import Esignup from "./Pages/Esignup";
import MDahshboard from "./Pages/mechanicDashboard/MDashboard";
import Login from "./Pages/LoginNew";
import Signup from "./Pages/Signup";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/Resetpassword";
import Bookingdetails from "./Pages/Bookingdetails";
import ContactUs from "./Pages/ContactUs.jsx";
import EmergencyService from "./Pages/EmergencyService.jsx";
import EBService from "./Pages/EBService.jsx";
import Store from "./Pages/store/Store.jsx";
import Invoice from "./Pages/Invoice.jsx";
import Payment from "./Pages/Payment.jsx";
import Addwork from "./Pages/mechanicDashboard/Addwork.jsx";
import ADashboard from "./Pages/adminDashboard/ADashboard.jsx";
import ManageBooking from "./Pages/adminDashboard/ManageBooking.jsx";
import ASideBar from "./Pages/adminDashboard/ASideBar.jsx";
import "./Pages/adminDashboard/ADashboard.css"; // Add your own styling
import SingleMechanic from "./Pages/adminDashboard/mechanicPages/SingleMechanic.jsx";
import MechanicProfile from "./Pages/adminDashboard/mechanicPages/MechanicProfile.jsx";
// import Dashboard from "./Pages/mechanicDashboard/MDashboard";
import DashboardContent from "./Pages/adminDashboard/adminComponent/DashboardContent.jsx";
import PaymentCancel from "./components/PaymentCancel.jsx";
import PaymentSuccess from "./components/PaymentSuccess.jsx";
import AddItem from "./Pages/store/AddItem.jsx";
import InventorySection from "./Pages/store/InventorySection.jsx";
import BookingDashboard from "./Pages/BookingDashboard.jsx";
import UsersDetails from "./Pages/adminDashboard/adminComponent/UsersDetails.jsx";
import OffersPage from "./Pages/Offerpage.jsx";
import ServicePage from "./Pages/ServicePage.jsx"
import MechanicUserProfile from "./Pages/mechanicDashboard/MechanicUserProfile.jsx";
import AdminLayoutModern from "./Pages/adminDashboard/AdminLayoutModern.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/esignup" element={<Esignup />} />
      <Route path="/login" element={<Login />} />
      <Route path="/csignup" element={<Signup />} />
      <Route path="/signupoption" element={<SignupOption />} />
      <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/resetpassword" element={<ResetPassword />} />
      <Route path="/bdetails" element={<Bookingdetails />} />
      <Route path="/mdashboard" element={<MDahshboard />} />
      <Route path="/contactus" element={<ContactUs />} />
      <Route path="/emergencyservice" element={<EmergencyService />} />
      <Route path="/ebservice" element={<EBService />} />
      <Route path="/store" element={<Store />} />
      <Route path="/addwork" element={<Addwork />} />
      <Route path="/invoice" element={<Invoice />} />
      <Route path="/payment/:bookingId" element={<Payment />} />
      <Route path="/paymentcancel" element={<PaymentCancel />} />
      <Route path="/paymentSuccess/:id" element={<PaymentSuccess />} />
      <Route path="/bookings" element={<BookingDashboard />} />
      <Route path="/offerpage" element={<OffersPage />} />
      <Route path="/servicepage" element={<ServicePage />} />
      <Route path="/mprofile" element={<MechanicUserProfile />} />

      {/* admin dashboard */}
      <Route path="/admin" element={<DashboardContent />} />
      <Route path="/admin/*" element={<AdminLayoutModern />} />
      {/* <Route path="/admin" element={<ADashboard />} /> */}
    </Routes>
  );
}

export default App;