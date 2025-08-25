import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
function InputField({ label, type, value, onChange, error }) {
     const [showPassword, setShowPassword] = useState(false);
      const togglePassword = () => {
    setShowPassword(prev => !prev);
  };
  const inputType = type === "password" && showPassword ? "text" : type;
  return (
    <div className="mb-4">
      <label className="block text-gray-700">{label}</label>
      <div style={{ position: "relative" }}>
      <input
        type={inputType}
        value={value}
        onChange={onChange}
        className="w-full px-3 py-2 border"
      />
      {type === "password" && (
        <span
          onClick={togglePassword}
          style={{
            position: "absolute",
            right: "10px",
            top: "70%",
            transform: "translateY(-50%)",
            cursor: "pointer",
          }}
        >
          {showPassword ? <FaEyeSlash /> : <FaEye />}
        </span>
      )}
      </div>
      {error && <p className="error-message">{error}</p>}
    </div>
  );
}

export default InputField;
