import { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/Header";
import LocationForm from "./components/LocationForm";
import WeatherDisplay from "./components/WeatherDisplay";
import NewsDisplay from "./components/NewsDisplay";
import NewsDisplayContainer from "./components/NewsDisplayContainer";

function App() {
  const [searchType, setSearchType] = useState("city");
  const [usState, setUsState] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [country, setCountry] = useState("");
  const [error, setError] = useState("");
  const [curWeather, setCurWeather] = useState(null);
  const [hourlyForecast, setHourlyForecast] = useState(null);
  const [weeklyForecast, setWeeklyForecast] = useState(null);
  const [news, setNews] = useState(null);
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);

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

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const res = await fetch(
          `https://api.nytimes.com/svc/mostpopular/v2/viewed/1.json?api-key=${import.meta.env.VITE_NEWS_API_KEY}`,
        );

        if (!res.ok) {
          throw new Error("Error fetching news: ", res.status);
        }

        const data = await res.json();

        console.log("data is: ", data);

        const news = data.results;

        console.log("news data is: ", news);

        const filteredNews = [];

        for (let i = 0; i < 5; i++) {
          filteredNews[i] = {
            title: news[i].title,
            author: news[i].byline,
            desc: news[i].abstract,
            image_url: news[i].media[0]["media-metadata"][0].url,
            link: news[i].url,
          };
        }

        console.log("filtered news is: ", filteredNews);
        setNews(() => filteredNews);
      } catch (e) {
        setError(e.message);
      }
    };

    fetchNews();
  }, []);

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

      const data = await res.json();
      console.log("Data: ", data);

      return data;
    } catch (e) {
      setError(e.message ?? "Unknown error occurred");
    }
  };

  // Get all hourly entries for the next calendar day
  const filterNextCalendarDayLocal = (hourlyArray) => {
    const now = new Date();
    const target = new Date(now.getTime() + 24 * 60 * 60 * 1000);

    const ty = target.getUTCFullYear();
    const tm = target.getUTCMonth();
    const td = target.getUTCDate();

    return (hourlyArray || [])
      .filter((item) => {
        const d = new Date(item.time); // parsed as UTC
        return (
          d.getUTCFullYear() === ty &&
          d.getUTCMonth() === tm &&
          d.getUTCDate() === td
        );
      })
      .sort((a, b) => new Date(a.time) - new Date(b.time));
  };

  const handleFetchWeather = async () => {
    let locData = await fetchLocation();

    console.log("Location data: ", locData);

    if (Array.isArray(locData)) {
      locData = locData[0];
    }

    setLat(locData.lat);
    setLon(locData.lon);

    // Current Weather
    try {
      const baseUrl = new URL("/api/data/2.5/weather", window.location.origin);
      baseUrl.searchParams.append("lat", locData.lat);
      baseUrl.searchParams.append("lon", locData.lon);
      baseUrl.searchParams.append(
        "appid",
        import.meta.env.VITE_WEATHER_API_KEY,
      );
      baseUrl.searchParams.append("units", "metric");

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
        icon: data.weather[0].icon,
      }));
    } catch (e) {
      setError(e.message ?? "Unknown error occurred");
    }

    // Tomorrow's hourly forecast
    try {
      const baseUrl = new URL("tomorrow/forecast", window.location.origin);
      baseUrl.searchParams.append("location", `${locData.lat},${locData.lon}`);
      baseUrl.searchParams.append("timesteps", "hourly");
      baseUrl.searchParams.append("timesteps", "daily");
      baseUrl.searchParams.append("units", "metric");
      baseUrl.searchParams.append(
        "apikey",
        import.meta.env.VITE_FORECAST_API_KEY,
      );

      console.log("Forecast url: ", baseUrl);

      const res = await fetch(baseUrl);
      if (!res.ok) {
        throw new Error(`Error fetching forecast: ${res.status}`);
      }

      const data = await res.json();
      console.log("Forecast data: ", data);
      const tomorrowHourly = data?.timelines?.hourly
        ? filterNextCalendarDayLocal(data.timelines.hourly)
        : [];

      console.log("Filtered next calendar day hourly: ", tomorrowHourly);
      setHourlyForecast(tomorrowHourly);

      // Only 5 days because tomorrow's weather forecast API only allows 5
      const weeklyForecast = data?.timelines?.daily.slice(1);

      console.log("Weekly forecast data: ", weeklyForecast);
      setWeeklyForecast(weeklyForecast);
    } catch (e) {
      setError(e.message ?? "Unknown error occurred");
    }
  };

  return (
    <>
      <Header />
      {news && <NewsDisplayContainer newsArticles={news} />}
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
      <WeatherDisplay
        curWeather={curWeather}
        hourlyForecast={hourlyForecast}
        weeklyForecast={weeklyForecast}
      />
      {error && <span>Error occurred: {error}</span>}
    </>
  );
}

export default App;
