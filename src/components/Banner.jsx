import React, { useEffect, useState } from "react";
import axios from "../utils/axios";
import requests from "../utils/requests";
import "./Browse.css";

const baseImgUrl = "https://image.tmdb.org/t/p/original";

const Banner = () => {
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const request = await axios.get(requests.fetchNetflixOriginals);
      const randomMovie =
        request.data.results[
          Math.floor(Math.random() * request.data.results.length)
        ];
      setMovie(randomMovie);
    }
    fetchData();
  }, []);

  return (
    <header
      className="banner"
      style={{
        backgroundImage: movie
          ? `url(${baseImgUrl}${movie.backdrop_path})`
          : "none",
      }}
    >
      <div className="banner-overlay">
        <div className="banner-contents">
          <h1 className="banner-title">
            {movie?.title || movie?.name || movie?.original_name}
          </h1>
          <div className="banner-buttons">
            <button className="btn btn-red">Play</button>
            <button className="btn">My List</button>
          </div>
          <p className="banner-description">
            {movie?.overview?.length > 150
              ? movie.overview.slice(0, 150) + "..."
              : movie?.overview}
          </p>
        </div>
      </div>
      <div className="banner-fadeBottom"></div>
    </header>
  );
};

export default Banner;



