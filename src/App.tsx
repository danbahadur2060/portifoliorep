import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
import { Layout } from "./components/Layout";
import { HomePage } from "./components/pages/HomePage";
import { ProjectsPage } from "./components/pages/ProjectsPage";
import { AboutPage } from "./components/pages/AboutPage";
import { BlogPage } from "./components/pages/BlogPage";
import { ContactPage } from "./components/pages/ContactPage";
import LoginForm from "./components/pages/LoginPage";
import { PortfolioDashboard } from "./components/PortfolioDashboard";
import { isAuthenticated } from "./utils/auth";
import { Navigation } from "./components/Navigation";
import Footer from "./components/Footer";

function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" />;
}

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        
          <Routes>
            <Route path="/" element={<><Navigation /> <HomePage /> <Footer /> </>} />
            <Route path="/projects" element={<><Navigation /> <ProjectsPage /> <Footer /> </>} />
            <Route path="/about" element={<><Navigation /> <AboutPage /> <Footer /> </>} />
            <Route path="/blog" element={<><Navigation /> <BlogPage /> <Footer /> </>} />
            <Route path="/contact" element={<><Navigation /> <ContactPage /> <Footer /> </>} />
            <Route path="/login" element={<><Navigation /> <LoginForm /> <Footer /> </>} />


            {/* Protected Dashboard */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <PortfolioDashboard />
                </ProtectedRoute>
              }
            />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
      </Router>
    </ThemeProvider>
  );
}
