import React from "react";
import bg from "../assets/images/bg.jpg";

const Hero = () => {
  return (
    <section
      className="hero"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="overlay" />
      <div className="hero-content">
        <h1>Enjoy big movies, hit series and more from ₹149.</h1>
        <h2>Join today. Cancel anytime.</h2>
        <p>
          Ready to watch? Enter your email to create or restart your membership.
        </p>
        <div className="hero-buttons">
          <input type="email" placeholder="Email Address" />
          <button className="btn btn-red">Get Started &gt;</button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
