import React, { useState } from "react";
import InputField from "./InputField";
import Button from "./Button";

const ExampleForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      alert(`Email: ${email}, Password: ${password}`);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-sm mx-auto mt-10 p-6 rounded-2xl shadow-lg bg-white dark:bg-gray-900">
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-4">
        Login
      </h2>

      <InputField
        label="Email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        helperText="We’ll never share your email."
        variant="outlined"
        size="md"
        clearable
      />

      <InputField
        label="Password"
        placeholder="Enter your password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        type="password"
        passwordToggle
        variant="outlined"
        size="md"
        errorMessage="Password must be at least 8 characters"
        invalid={password.length > 0 && password.length < 8}
      />

      <div className="mt-4">
        <Button
          onClick={handleSubmit}
          disabled={!email || password.length < 8}
          loading={loading}
          variant="primary"
          size="md"
        >
          Submit
        </Button>
      </div>
    </div>
  );
};

export default ExampleForm;
