import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./components/ThemeProvider";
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

// ✅ Protected route wrapper
function ProtectedRoute({ children }) {
  return isAuthenticated() ? children : <Navigate to="/login" />;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Landing Pages Layout */}
          <Route
            path="/"
            element={
              <>
                <Navigation
                  currentPage={currentPage}
                  onPageChange={(page) => setCurrentPage(page)}
                />
                <div className="pt-16">
                  <HomePage />
                  <Footer />
                </div>
              </>
            }
          />

          <Route
            path="/projects"
            element={
              <>
                <Navigation
                  currentPage={currentPage}
                  onPageChange={(page) => setCurrentPage(page)}
                />
                <div className="pt-16">
                  <ProjectsPage />
                  <Footer />
                </div>
              </>
            }
          />

          <Route
            path="/about"
            element={
              <>
                <Navigation
                  currentPage={currentPage}
                  onPageChange={(page) => setCurrentPage(page)}
                />
                <div className="pt-16">
                  <AboutPage />
                  <Footer />
                </div>
              </>
            }
          />

          <Route
            path="/blog"
            element={
              <>
                <Navigation
                  currentPage={currentPage}
                  onPageChange={(page) => setCurrentPage(page)}
                />
                <div className="pt-16">
                  <BlogPage />
                  <Footer />
                </div>
              </>
            }
          />

          <Route
            path="/contact"
            element={
              <>
                <Navigation
                  currentPage={currentPage}
                  onPageChange={(page) => setCurrentPage(page)}
                />
                <div className="pt-16">
                  <ContactPage />
                  <Footer />
                </div>
              </>
            }
          />

          <Route
            path="/login"
            element={
              <>
                <Navigation
                  currentPage={currentPage}
                  onPageChange={(page) => setCurrentPage(page)}
                />
                <div className="pt-16">
                  <LoginForm />
                  <Footer />
                </div>
              </>
            }
          />

          {/* Dashboard (No Nav, No Footer) */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <PortfolioDashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}
