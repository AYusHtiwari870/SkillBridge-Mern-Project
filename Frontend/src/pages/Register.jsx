import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Register.module.css";
import { useUser } from "../context/UserContext";

const Register = () => {
  const { register } = useUser();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirm: "",
    agree: false,
  });
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // check first, before calling the backend
    if (form.password !== form.confirm) {
      setError("Passwords don't match. Re-enter both and try again.");
      return;
    }
    setError("");

    // send only what the backend needs
    const { name, email, password } = form;
    const response = await register({ name, email, password });
    console.log(response);
    if (response.success){
      alert("Registered Successfully")
      navigate("/login")
    }
    else{
      alert("Register Fail")
    }
  };

  return (
    <main className={styles.wrap}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div>
          <h1>Create Your Account</h1>
          <p className={styles.sub}>
            Join SkillBridge as a Client or Freelancer.
          </p>
        </div>

        <div className={styles.field}>
          <label htmlFor="name">Full Name</label>
          <input
            name="name"
            id="name"
            type="text"
            placeholder="Enter Your Name"
            value={form.name}
            onChange={handleChange}
            required
            minLength={2}
            maxLength={30}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="email">Email</label>
          <input
            name="email"
            id="email"
            type="email"
            placeholder="Enter Your Email"
            value={form.email}
            onChange={handleChange}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            name="password"
            id="password"
            type={showPassword ? "text" : "password"}
            placeholder="At least 8 characters"
            value={form.password}
            onChange={handleChange}
            required
          />
          <button type="button" onClick={() => setShowPassword(!showPassword)}>
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className={styles.field}>
          <label htmlFor="confirm">Confirm Password</label>
          <input
            name="confirm"
            id="confirm"
            type="password"
            placeholder="Re-enter Your Password"
            value={form.confirm}
            onChange={handleChange}
            required
          />
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <label className={styles.agree}>
          <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handleChange}
            required
          />
          I agree to the Terms of Service and Privacy Policy.
        </label>

        <button type="submit" className={styles.button}>
          Create account
        </button>

        <p className={styles.foot}>
          Already have an account?{" "}
          <Link to="/login" className={styles.link}>
            Log in
          </Link>
        </p>
      </form>
    </main>
  );
};

export default Register;
