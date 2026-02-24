import React from "react";
import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";

const HomePage = () => {
  return (
    <>
      <SearchBar />
      <Tabs />
      <ResultGrid />
    </>
  );
};

export default HomePage;
