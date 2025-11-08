import React from "react";

const Section = ({ title, desc, img, video, reverse }) => {
  return (
    <>
      <div className={`section ${reverse ? "reverse" : ""}`}>
        <div className="text">
          <h1>{title}</h1>
          <p>{desc}</p>
        </div>
        <div className="media">
          <img src={img} alt={title} />
          {video && <video src={video} autoPlay loop muted  />}
        </div>
      </div>
      <div className="divider"></div>
    </>
  );
};

export default Section;
