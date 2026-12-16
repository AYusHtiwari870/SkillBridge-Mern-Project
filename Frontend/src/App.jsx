import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Header from "./components/Header";
import Footer from "./components/Footer";
import FindTalent from "./pages/FindTalent";
import FindWork from "./pages/FindWork";
import ProjectDetails from "./pages/ProjectDetails";
import HowItWorks from "./pages/HowItWorks";
import { UserContextProvider } from "./context/UserContext";
import BecomeFreelancer from "./pages/BecomeFreelancer";
import FreelancerProfile from "./pages/FreelancerProfile";
import MyProjects from "./pages/Myproject";
import MyApplications from "./pages/MyApplication";
const App = () => {
  return (
    <UserContextProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/find-work" element={<FindWork />} />
          <Route path="/project/:projectId" element={<ProjectDetails />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/find-talent" element={<FindTalent />} />
          <Route path="/become-freelancer" element={<BecomeFreelancer />} />
          <Route path="/freelancer/:id" element={<FreelancerProfile />} />
          <Route path="/my-project" element={<MyProjects />} />
          <Route path="/my-applications" element={<MyApplications/>} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </UserContextProvider>
  );
};

export default App;
