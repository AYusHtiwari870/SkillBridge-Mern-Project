import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Login.module.css";
import { useUser } from "../context/UserContext";

const Login = () => {
  const { login } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
const navigate=useNavigate()
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await login(form); // was login(data)

    if (response.success) {
      alert("Login Successfully");
      navigate("/")
    } else {
      alert(response.message);
    }
  };

  return (
    <main className={styles.wrap}>
      <form onSubmit={handleSubmit} className={styles.formData}>
        <div>
          <h1>Welcome Back</h1>
          <p>Log in to continue to SkillBridge.</p>
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            type="email"
            name="email"
            id="email"
            placeholder="Enter Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            id="password"
            placeholder="Enter Your Password"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className={styles.row}>
          <label className={styles.check}>
            <input type="checkbox" /> Remember me
          </label>
          <Link to="/" className={styles.link}>
            Forgot Password?
          </Link>
        </div>

        <button type="submit" className={styles.button}>
          Login
        </button>

        <p className={styles.foot}>
          New to SkillBridge?{" "}
          <Link to="/register" className={styles.link}>
            Create an account
          </Link>
        </p>
      </form>
    </main>
  );
};

export default Login;
