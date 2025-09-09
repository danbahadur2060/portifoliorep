import { useEffect, useState } from "react";
import { Card, CardContent } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { motion } from "framer-motion";
import { Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const validate = () => {
    let newErrors = { email: "", password: "" };

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 4) {
      newErrors.password = "Password must be at least 4 characters";
    }

    setErrors(newErrors);
    // Check if there are no error messages
    return !newErrors.email && !newErrors.password;
  };

  // Hardcoded credentials (replace with backend logic in production)


  // const correctEmail = "dan@gmail.com";
  // const correctPassword = "1234567";
  if (isAuthenticated || localStorage.getItem("isLoggedIn") === "true") {
    navigate("/dashboard");
  }
  useEffect(() => {
    if (isAuthenticated || localStorage.getItem("isLoggedIn") === "true") {
      navigate("/dashboard");
    }
  }, [isAuthenticated, navigate]);
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
    const response = async()=>{
<<<<<<< HEAD
      const backend = import.meta.env.VITE_BACKEND_URL
      await axios.post(`${backend}/api/login`,{
=======
      await axios.post("https://portfolio-backend-puce-gamma.vercel.app/api/login",{
>>>>>>> e414212baa6a6760a4e2a416d9149c5d99625219
        email:formData.email,
        password:formData.password
      }).then((res)=>{
        if(res.data.success){
          setIsAuthenticated(true);
          localStorage.setItem("isLoggedIn", "true");
          localStorage.setItem("token",res.data.token);
          navigate("/dashboard");
        }
      })
    }
    response();
    }
  };

  // If authenticated, show admin dashboard


  return (
    <div className="flex items-center justify-center min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <Card style={{width:"400px",height:"330px"}} className="w-full max-w-sm rounded-2xl shadow-2xl border border-gray-200 bg-white">
          <CardContent className="p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
              <LogIn className="w-6 h-6" /> Sign In
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    setErrors({ ...errors, email: "" });
                  }}
                  className={`${errors.email ? "border-red-500" : ""}`}
                  style={{ marginTop: "30px" }}
                />
                {errors.email && (
                  <p className="text-red-500 text-sm  mt-1 flex items-center gap-1">
                    <AlertCircle size={14} /> {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={(e) => {
                      setFormData({ ...formData, password: e.target.value });
                      setErrors({ ...errors, password: "" });
                    }}
                    className={`${errors.password ? "border-red-500" : ""}`}
                    style={{ marginTop: "30px" }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-3 flex items-center text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                    <AlertCircle size={14} /> {errors.password}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                style={{
                  backgroundColor: "blue",
                  color: "white",
                  width: "100%",
                  marginTop: "25px",
                  cursor: "pointer",
                }}
              >
                Sign In
              </Button>
            </form>

            <div className="flex justify-start text-sm text-gray-500 mt-6">
              <a href="#" className="hover:text-blue-600 transition" style={{ color: "gray",marginTop:'10px ' }}>
                Forgot Password?
              </a>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
