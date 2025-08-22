import React, { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import "./App.css";


interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string;
  errorMessage?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: "filled" | "outlined" | "ghost";
  size?: "sm" | "md" | "lg";
  type?: "text" | "password" | "email" | "number";
  clearable?: boolean;
  passwordToggle?: boolean;
}


const InputField: React.FC<InputFieldProps> = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = "outlined",
  size = "md",
  type = "text",
  clearable = false,
  passwordToggle = false,
}) => {
  const [showPassword, setShowPassword] = useState(false);

  const sizeClasses: Record<typeof size, string> = {
    sm: "px-2 py-1 text-sm",
    md: "px-3 py-2 text-base",
    lg: "px-4 py-3 text-lg",
  };

  const variantClasses: Record<typeof variant, string> = {
    filled:
      "bg-gray-100 dark:bg-gray-800 border border-transparent focus:ring-2 focus:ring-blue-500",
    outlined:
      "border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-blue-500",
    ghost:
      "bg-transparent border-b border-gray-300 dark:border-gray-600 focus:ring-0 focus:border-blue-500",
  };

  return (
    <div className="w-full flex flex-col space-y-1">
      {label && (
        <label className="text-sm font-medium text-white-700 dark:text-gray-300">
          {label}
        </label>
      )}

      <div className="relative flex items-center">
        <input
  value={value}
  onChange={onChange}
  type={passwordToggle ? (showPassword ? "text" : "password") : type}
  placeholder={placeholder}
  disabled={disabled}
  className={`
    w-full rounded-lg outline-none transition duration-200
    ${sizeClasses[size]}
    ${variantClasses[variant]}
    ${disabled ? "opacity-50 cursor-not-allowed" : ""}
    ${invalid ? "border-red-500 focus:ring-red-500" : ""}
    placeholder-gray-400  // ← add this
  `}
/>

        {clearable && value && !disabled && (
          <button
            type="button"
            onClick={() =>
              onChange?.({
                target: { value: "" },
              } as React.ChangeEvent<HTMLInputElement>)
            }
            className="absolute right-10 text-gray-400 hover:text-gray-600"
          >
            <X size={16} />
          </button>
        )}

        {passwordToggle && type === "password" && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 text-gray-400 hover:text-gray-600"
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}

        {loading && (
          <div className="absolute right-3 animate-spin border-2 border-gray-400 border-t-transparent rounded-full w-4 h-4"></div>
        )}
      </div>

      {invalid && errorMessage ? (
        <p className="text-sm text-red-500">{errorMessage}</p>
      ) : helperText ? (
        <p className="text-sm text-gray-500 dark:text-gray-400">{helperText}</p>
      ) : null}
    </div>
  );
};


const App: React.FC = () => {
  const [inputValue, setInputValue] = useState("");

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-md">
        <InputField
          label="Password"
          placeholder="Enter your password"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          passwordToggle
          clearable
          helperText="Make sure your password is strong"
        />
      </div>
    </div>
  );
};

export default App;
