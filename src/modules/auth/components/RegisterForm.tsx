import React from "react";

const RegisterForm = () => {
  return (
    <div className="h-full w-full">
      <p>Enter your account details</p>
      <form action="">
        {/* Email Section */}
        <div className="flex flex-col">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            placeholder="name@gamil.com"
            className="bg-white py-2"
          />
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;
