import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Signup from './pages/SignUp';
import Login from './pages/Login';
import TermsOfService from './pages/TermsOfServices';
import AllDrivers from './pages/admin/AllDrivers';
import Profile from './pages/driver/Profile';
import AllUsers from './pages/admin/AllUsers';
import AllBookings from './pages/admin/AllBookings';
import BookCar from './pages/user/BookCar';
import UserProfile from './pages/user/UserProfile';
import Queries from './pages/user/Queries';
import DriverBookings from './pages/driver/DriverBookings';
import AllQueries from './pages/admin/AllQueries';
import AboutUs from './pages/AboutUs';
import Careers from './pages/Careers';
import Press from './pages/Press';
import Blog from './pages/Blog';
import HelpCenter from './pages/HelpCenter';
import Safety from './pages/Safety';
import CommunityGuidelines from './pages/CommunityGuidelines';
import ContactUs from './pages/ContactUs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import CookiePolicy from './pages/CookiePolicy';
import Licenses from './pages/Licenses';


const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/terms-of-services" element={<TermsOfService />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />

          {/* Company Routes */}
          <Route path="/about-us" element={<AboutUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/press" element={<Press />} />
          <Route path="/blog" element={<Blog />} />

          {/* Support Routes */}
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/community-guidelines" element={<CommunityGuidelines />} />
          <Route path="/contact-us" element={<ContactUs />} />

          {/* Legal Routes */}
          <Route path="/cookie-policy" element={<CookiePolicy />} />
          <Route path="/licenses" element={<Licenses />} />

          {/* ADMIN Routes */}
          <Route path="/allDrivers" element={<AllDrivers />} />
          <Route path="/allUsers" element={<AllUsers />} />
          <Route path="/allBookings" element={<AllBookings />} />
          <Route path="/queries" element={<AllQueries />} />

          {/* DRIVER ROUTES */}
          <Route path="/driver/profile" element={<Profile />} />
          <Route path="/driver/bookings" element={<DriverBookings />} />

          {/* USER ROUTES */}
          <Route path="/user/bookings" element={<BookCar />} />
          <Route path="/user/profile" element={<UserProfile />} />
          <Route path="/user/queries" element={<Queries />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
