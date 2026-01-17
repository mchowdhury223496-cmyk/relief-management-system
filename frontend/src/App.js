import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import About from "./pages/About";
import GetInvolved from "./pages/GetInvolved";
import ContactUs from "./pages/ContactUs";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SupervisorDashboard from "./pages/supervisorDashboard";
import UserDashboard from "./pages/userDashboard";
import VolunteerDashboard from "./pages/volunteerDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminDashboard2 from "./pages/AdminDashboard2";
import AdminAddVolunteer from "./pages/AdminAddVolunteer";
import AdminApproveVolunteers from "./pages/AdminApproveVolunteers";
import AdminCreateTask from "./pages/AdminCreateTask";
import AdminIssueCertificate from "./pages/AdminIssueCertificate";
import AdminAddDonation from "./pages/AdminAddDonation";
import AdminCreateEvent from "./pages/AdminCreateEvent";
import AdminNearbyShelters from "./pages/AdminNearbyShelters";
import VolunteerJoinRequest from "./pages/VolunteerJoinRequest";
import DonationsPage from "./pages/DonationsPage";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div style={{ paddingTop: 72 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/donations" element={<DonationsPage />} />
          <Route path="/volunteer-join" element={<VolunteerJoinRequest />} />

          <Route path="/admin" element={<AdminDashboard2 />} />
          <Route path="/admin/add-volunteer" element={<AdminAddVolunteer />} />
          <Route
            path="/admin/approve-volunteers"
            element={<AdminApproveVolunteers />}
          />
          <Route path="/admin/add-task" element={<AdminCreateTask />} />
          <Route
            path="/admin/issue-certificate"
            element={<AdminIssueCertificate />}
          />
          <Route path="/admin/add-donation" element={<AdminAddDonation />} />
          <Route path="/admin/create-event" element={<AdminCreateEvent />} />
          <Route
            path="/admin/nearby-shelters"
            element={<AdminNearbyShelters />}
          />
          <Route
            path="/user"
            element={
              <ProtectedRoute roles={["user"]}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/volunteer"
            element={
              <ProtectedRoute roles={["volunteer"]}>
                <VolunteerDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/supervisor"
            element={
              <ProtectedRoute roles={["supervisor"]}>
                <SupervisorDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
