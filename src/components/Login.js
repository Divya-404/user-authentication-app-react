import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import InputField from "./InputField";
import './styles.css';
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    let newErrors = {};
    if (!username) newErrors.username = "Username is required";
    if (!password) newErrors.password = "Password is required";
    return newErrors;
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length === 0) {
      alert("Login successful (demo only)");
    } else {
      setErrors(formErrors);
    }
  };

  return (
    <>
      <div className="form-container">
        <div className="form-header">
          <h2>Login</h2>
          <p>Sign in to continue</p>
        </div>
        <form onSubmit={handleLogin}>
          <div className="form-group">
            <InputField
              label="Username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              error={errors.username}
            />
          </div>
          <div className="form-group">
            <InputField
              label="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />
            <span className="password-toggle"></span>
          </div>
          <button type="submit">LOGIN</button>
          <div className="link">
            Don’t have an account?{" "}
            <Link to="/signup">SignUp</Link>
          </div>
        </form>
      </div>
    </>
  );
}

export default Login;