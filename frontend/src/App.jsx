import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';

import Navbar from './components/Navbar';
import Login from './pages/auth/Login';
import Register from './pages/users/CreateUser';
import LandingPage from './pages/home/LandingPage';
import Dashboard from './pages/home/Dashboard';
import ListPatients from './pages/patient/ListPatients';
import PatientDetails from './pages/patient/PatientDetails';
import ListUsers from './pages/users/ListUsers';
import CreatePatient from './pages/patient/CreatePatient';
import UpdateUser from './pages/users/UpdateUser';

const NavbarLayout = () => (
  <div className="min-h-screen bg-[#121212] pt-20">
    <Navbar />
    <Outlet />
  </div>
);

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/home" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />

        <Route element={<NavbarLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/users/create" element={<Register />} />
          <Route path="/patient-details/:id" element={<PatientDetails />} />
          <Route path="/users" element={<ListUsers />} />
          <Route path="/patients" element={<ListPatients />} />
          <Route path="/patients/create" element={<CreatePatient />} />
          <Route path="/users/edit/:id" element={<UpdateUser />} />
        </Route>

        <Route path="/" element={<Navigate to="/home" />} />
      </Routes>
    </Router>
  );
}

export default App;
