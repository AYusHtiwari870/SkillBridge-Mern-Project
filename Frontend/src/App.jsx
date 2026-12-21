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
import RoleBasedAccessControl from "./protectedRoutes/RoleBasedAccessControl";
import LoginAccessRoute from "./protectedRoutes/LoginAccessRoute";
const App = () => {
  return (
    <UserContextProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <LoginAccessRoute>
                <Login />
              </LoginAccessRoute>
            }
          />
          <Route
            path="/register"
            element={
              <LoginAccessRoute>
                <Register />
              </LoginAccessRoute>
            }
          />
          <Route path="/find-work" element={<FindWork />} />
          <Route
            path="/project/:projectId"
            element={
              <RoleBasedAccessControl allowedRoles={["client", "freelancer"]}>
                <ProjectDetails />
              </RoleBasedAccessControl>
            }
          />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/find-talent" element={<FindTalent />} />
          <Route
            path="/become-freelancer"
            element={
              <RoleBasedAccessControl allowedRoles={["client"]}>
                <BecomeFreelancer />
              </RoleBasedAccessControl>
            }
          />
          <Route
            path="/freelancer/:id"
            element={
              <RoleBasedAccessControl allowedRoles={["freelancer", "client"]}>
                <FreelancerProfile />
              </RoleBasedAccessControl>
            }
          />
          <Route
            path="/my-project"
            element={
              <RoleBasedAccessControl allowedRoles={["client"]}>
                <MyProjects />
              </RoleBasedAccessControl>
            }
          />
          <Route
            path="/my-applications"
            element={
              <RoleBasedAccessControl allowedRoles={["freelancer"]}>
                <MyApplications />
              </RoleBasedAccessControl>
            }
          />
        </Routes>
        <Footer />
      </BrowserRouter>
    </UserContextProvider>
  );
};

export default App;
