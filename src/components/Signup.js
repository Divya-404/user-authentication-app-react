import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import InputField from "./InputField";
import './styles.css';
function Signup() {
  const [form, setForm] = useState({
    name: "",
    username: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let newErrors = {};

    if (!/^[A-Za-z ]+$/.test(form.name)) {
      newErrors.name = "Name must contain only alphabets";
    }
    if (!/^[A-Za-z0-9@#$]+$/.test(form.username)) {
      newErrors.username = "Username must be alphanumeric with @, #, $ allowed";
    }
    if (
      !/^[A-Za-z0-9@#$]+$/.test(form.password) ||
      form.password === form.username
    ) {
      newErrors.password =
        "Password must be alphanumeric with @, #, $ allowed and not same as username";
    }
    if (form.confirmPassword !== form.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    if (!/^[\w.%+-]+@gmail\.com$/.test(form.email)) {
      newErrors.email = "Email must be a valid Google email";
    }
    if (!/^\+\d{1,3}\d{7,12}$/.test(form.phone)) {
      newErrors.phone = "Phone must include country code (e.g. +91...)";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length === 0) {
      alert("Signup successful (demo only)");
      navigate("/");
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <>
      <div className="form-container">
        <div className="form-header">
          <h2>Create new Account</h2>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="dual-input">
            <div className="form-group">
              <InputField
                label="Name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                error={errors.name}
              />
            </div>
            <div className="form-group">
              <InputField
                label="Username"
                type="text"
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                error={errors.username}
              />
            </div>
          </div>
          <div className="dual-input">
            <div className="form-group">
              <InputField
                label="Email"
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                error={errors.email}
              />
            </div>
            <div className="form-group">
              <InputField
                label="Phone"
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                error={errors.phone}
              />
            </div>
          </div>
          <div className="dual-input">
          <div className="form-group">
            <InputField
              label="Password"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              error={errors.password}
            />
            <span className="password-toggle"></span>
          </div>
          <div className="form-group">
            <InputField
              label="Confirm Password"
              type="password"
              value={form.confirmPassword}
              onChange={(e) =>
                setForm({ ...form, confirmPassword: e.target.value })
              }
              error={errors.confirmPassword}
            />
            <span className="password-toggle"></span>
          </div>
          </div>
          <button type="submit">SIGN UP</button>
        </form>
      </div>
    </>
  );
}

export default Signup;