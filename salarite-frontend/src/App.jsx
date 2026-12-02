import { BrowserRouter, Routes, Route } from "react-router-dom";

import EmployerDashboard from "./pages/EmployerDashboard";
import VirtualHRDashboard from "./pages/VirtualHRDashboard";
import InterviewScheduler from "./pages/InterviewScheduler";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<EmployerDashboard />} />
        <Route path="/virtualhr" element={<VirtualHRDashboard />} />
        <Route path="/schedule" element={<InterviewScheduler />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;