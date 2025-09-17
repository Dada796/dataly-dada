import React from "react";
import Button from "./Button";
import { useState } from "react";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) {
      setError("Please fill the inputs");
      return;
    }
    //clear input fields
    setEmail("");
    setError("");
  };
  return (
    <main className="p-3 h-[100%] md:h-[30vh] flex items-center bg-black text-white">
      <div className="layout flex flex-col justify-between gap-5 md:gap-20 md:flex-row">
        <div>
          <h2 className="text-4xl">
            Want tips & tricks to{" "}
            <span className="text-green-400 font-bold">optimize</span> your
            flow?
          </h2>
          <p className="mt-3">
            Sign up to our newsletter and stay up to date..
          </p>
        </div>
        <div>
          <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-3">
            <div>
              <input
                type="email"
                placeholder="Enter Email"
                className="bg-white text-black rounded-md w-[200px] p-2 font-medium mr-3 mb-5"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <p className="text-red-500 text-sm">{error}</p>
            </div>
            <div>
              <Button
                content={"Notify Me"}
                className="bg-green-400"
                type={"submit"}
              />
            </div>
          </form>
          <p className="mt-3">
            We care bout the protection of your data. Read our <br />{" "}
            <span className="text-green-400">Privacy Policy.</span>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Newsletter;
