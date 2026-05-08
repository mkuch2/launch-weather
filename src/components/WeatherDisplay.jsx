import CurWeatherDisplay from "./CurWeatherDisplay";

export default function WeatherDisplay({ curWeather }) {
  return (
    <div className="weather-display">
      {curWeather && <CurWeatherDisplay curWeather={curWeather} />}
    </div>
  );
}
