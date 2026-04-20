import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import JobsPage from "./pages/Dashboard";        
import MyDashboard from "./pages/MyDashboard";   
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* default → jobs */}
        <Route path="/" element={<Navigate to="/jobs" />} />

        {/* PUBLIC */}
        <Route path="/jobs" element={<JobsPage />} />

        {/* PRIVATE */}
        <Route path="/dashboard" element={<MyDashboard />} />

        {/* auth */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;