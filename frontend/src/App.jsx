import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Services from './pages/Services';
import AboutUs from './pages/AboutUs';
import ContactUs from './pages/ContactUs';
import AdminDashboard from './pages/Admin/Dashboard';
import ServiceManager from './pages/Admin/ServiceManager';
import ProjectManager from './pages/Admin/ProjectManager';
import AboutManager from './pages/Admin/AboutManager';

import ProposalForm from './pages/Admin/ProposalForm';
// Auth disabled: expose admin routes directly
import ClientManager from './pages/Admin/ClientManager';
import SolarQuotationForm from './pages/Admin/SolarQuotationForm';

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/services" element={<ServiceManager />} />
            <Route path="/admin/projects" element={<ProjectManager />} />
            <Route path="/admin/about" element={<AboutManager />} />
            <Route path="/admin/clients" element={<ClientManager />} />
            <Route path="/admin/ProposalForm" element={<SolarQuotationForm/>} />
       
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
