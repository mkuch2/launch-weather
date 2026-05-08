import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import LocationForm from "./components/LocationForm";

function App() {
  const [searchType, setSearchType] = useState("city");
  const [usState, setUsState] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");

  const handleSetSearchQuery = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleSetSearchType = (e) => {
    setSearchType(e.target.value);
  };

  const handleSetCountry = (e) => {
    setCountry(e.target.value);
  };

  const handleSetUsState = (e) => {
    setUsState(e.target.value);
  };

  const buildFetchWeatherUrl = () => {
    const baseUrl = new URL("/api/geo/1.0", window.location.origin);

    if (!searchQuery) {
      throw new Error("Enter a location before searching.");
    }

    if (!country) {
      throw new Error("Select a country.");
    }

    if (country === "US" && searchType === "city" && !usState) {
      throw new Error("Select a US state for city searches.");
    }

    let locationUrl = searchQuery;

    if (country === "US" && searchType === "city") {
      locationUrl += `,${usState}`;
    }

    locationUrl += country ? `,${country}` : "";
    if (searchType === "city") {
      baseUrl.pathname = "/api/geo/1.0/direct";

      baseUrl.searchParams.append("q", locationUrl);
    } else {
      baseUrl.pathname = "/api/geo/1.0/zip";

      baseUrl.searchParams.append("zip", locationUrl);
    }

    baseUrl.searchParams.append("appid", import.meta.env.VITE_WEATHER_API_KEY);

    return baseUrl;
  };

  const handleFetchWeather = async () => {
    try {
      setError("");

      const queryString = buildFetchWeatherUrl();

      const res = await fetch(queryString);

      if (!res.ok) {
        throw new Error(`Request returned with error ${res.status}`);
      }

      const data = await res.json();
      console.log("Data: ", data);
    } catch (e) {
      setError(e.message ?? "Unknown error occurred");
    }
  };

  return (
    <>
      <Header />
      <LocationForm
        searchType={searchType}
        searchQuery={searchQuery}
        handleSetSearchQuery={handleSetSearchQuery}
        handleSetSearchType={handleSetSearchType}
        country={country}
        handleSetCountry={handleSetCountry}
        usState={usState}
        handleSetUsState={handleSetUsState}
        handleFetchWeather={handleFetchWeather}
      />
      {error && <span>Error occurred: {error}</span>}
    </>
  );
}

export default App;
