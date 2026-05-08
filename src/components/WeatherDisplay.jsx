import CurWeatherDisplay from "./CurWeatherDisplay";
import HourForecastDisplay from "./HourlyForecastDisplay";

export default function WeatherDisplay({ curWeather, hourlyForecast }) {
  return (
    <div className="weather-display">
      {curWeather && <CurWeatherDisplay curWeather={curWeather} />}
      {hourlyForecast && (
        <HourForecastDisplay hourlyForecast={hourlyForecast} />
      )}
    </div>
  );
}
