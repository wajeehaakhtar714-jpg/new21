"use client";

import React from "react";

const About: React.FC = () => {
  return (
    <div className="text-center">
      <img
        src="/about page.jpg"
        alt="about page.jpg"
        className="mx-auto rounded-2xl shadow-lg mb-6 w-full max-w-2xl"
      />
      <h1 className="text-3xl font-bold mb-4">About Us</h1>
      <p className="text-lg text-gray-700 mb-2">
        Welcome to our website! We are passionate about building simple and
        effective web solutions using the latest technologies.
      </p>
      <p className="text-lg text-gray-700">
        Our mission is to create clean, fast, and user-friendly experiences for
        everyone. This project is built with Next.js, TypeScript, and Tailwind
        CSS.
      </p>
    </div>
  );
};

export default About;
