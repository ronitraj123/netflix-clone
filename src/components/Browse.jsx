import React from "react";
import Navbar from "./Navbar";
import Banner from "./Banner";
import Row from "./Row";
import requests from "../utils/requests";
import "./Browse.css";

const Browse = () => {
  return (
    <div className="browse">
      <Navbar />
      <main className="browse-content">
        <Banner />
        <Row title="Netflix Originals" fetchUrl={requests.fetchNetflixOriginals} isLargeRow />
        <Row title="Trending Now" fetchUrl={requests.fetchTrending} />
        <Row title="Top Rated" fetchUrl={requests.fetchTopRated} />
        <Row title="Action Movies" fetchUrl={requests.fetchActionMovies} />
        <Row title="Romance Movies" fetchUrl={requests.fetchRomanceMovies} />
        <Row title="Horror Movies" fetchUrl={requests.fetchHorrorMovies} />
      </main>
    </div>
  );
};

export default Browse;


