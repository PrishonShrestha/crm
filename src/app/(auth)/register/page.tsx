import RegisterForm from "@/modules/auth/components/RegisterForm";
import React from "react";

export default function RegiserPage() {
  return (
    <div className="h-screen w-full flex bg-black">
      <RegisterForm />
      <div className="w-full h-full bg-white"></div>
    </div>
  );
}
