import React from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Section from "./Section";
import FAQ from "./FAQ";
import Footer from "./Footer";
import "../index.css";

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Section
        title="Enjoy on your TV"
        desc="Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more."
        img="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png"
        video="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-tv-in-0819.m4v"
      />
      <Section
        reverse
        title="Download your shows to watch offline"
        desc="Save your favourites easily and always have something to watch."
        img="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/mobile-0819.jpg"
      />
      <Section
        title="Watch everywhere"
        desc="Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV."
        img="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/tv.png"
        video="https://assets.nflxext.com/ffe/siteui/acquisition/ourStory/fuji/desktop/video-devices-in.m4v"
      />
      <Section
        reverse
        title="Create profiles for kids"
        desc="Send children on adventures with their favourite characters in a space made just for them—free with your membership."
        img="https://occ-0-2849-3646.1.nflxso.net/dnm/api/v6/19OhWN2dO19C9txTON9tvTFtefw/AAAABVr8nYuAg0xDpXDv0VI9HUoH7r2aGp4TKRCsKNQrMwxzTtr-NlwOHeS8bCI2oeZddmu3nMYr3j9MjYhHyjBASb1FaOGYZNYvPBCL.png?r=54d"
      />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;

