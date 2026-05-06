import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import LocationForm from "./components/LocationForm";

function App() {
  const [searchType, setSearchType] = useState("city");
  const [usState, setUsState] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [country, setCountry] = useState("");

  const handleSetSearchType = (e) => {
    setSearchType(e.target.value);
  };

  const handleSetCountry = (e) => {
    setCountry(e.target.value);
  };

  const handleSetUsState = (e) => {
    setUsState(e.target.value);
  };

  return (
    <>
      <Header />
      <LocationForm
        searchType={searchType}
        handleSetSearchType={handleSetSearchType}
        country={country}
        handleSetCountry={handleSetCountry}
        usState={usState}
        handleSetUsState={handleSetUsState}
      />
    </>
  );
}

export default App;
