import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import LocationForm from "./components/LocationForm";
import WeatherDisplay from "./components/WeatherDisplay";

function App() {
  const [searchType, setSearchType] = useState("city");
  const [usState, setUsState] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");
  const [curWeather, setCurWeather] = useState(null);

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

  const fetchLocation = async () => {
    try {
      setError("");

      const queryString = buildFetchWeatherUrl();

      const res = await fetch(queryString);

      if (!res.ok) {
        throw new Error(`Request returned with error ${res.status}`);
      }

      const contentType = res.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        const text = await res.text();
        throw new Error(
          `Expected JSON response, got ${contentType || "unknown type"}. Response: ${text.substring(0, 100)}`,
        );
      }

      const data = await res.json();
      console.log("Data: ", data);

      return data;
    } catch (e) {
      setError(e.message ?? "Unknown error occurred");
    }
  };

  const handleFetchWeather = async () => {
    let locData = await fetchLocation();

    console.log("Location data: ", locData);

    if (Array.isArray(locData)) {
      locData = locData[0];
    }

    const baseUrl = new URL("/api/data/2.5/weather", window.location.origin);
    baseUrl.searchParams.append("lat", locData.lat);
    baseUrl.searchParams.append("lon", locData.lon);
    baseUrl.searchParams.append("appid", import.meta.env.VITE_WEATHER_API_KEY);
    baseUrl.searchParams.append("units", "metric");

    try {
      const res = await fetch(baseUrl);

      if (!res.ok) {
        console.log("Fetch failed");
        throw new Error(
          `Error occurred while fetching weather data: ${res.status}`,
        );
      }

      const data = await res.json();

      console.log("Weather data: ", data);

      setCurWeather(() => ({
        location: data.name,
        title: data.weather[0].main,
        desc: data.weather[0].description,
        temp: data.main.temp,
        wind: data.wind.speed,
      }));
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
      <WeatherDisplay curWeather={curWeather} />
      {error && <span>Error occurred: {error}</span>}
    </>
  );
}

export default App;
