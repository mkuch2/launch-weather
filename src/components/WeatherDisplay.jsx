import CurWeatherDisplay from "./CurWeatherDisplay";
import HourForecastDisplay from "./HourlyForecastDisplay";
import WeeklyForecastDisplay from "./WeeklyForecastDisplay";

export default function WeatherDisplay({
  curWeather,
  hourlyForecast,
  weeklyForecast,
}) {
  return (
    <div className="weather-display">
      {curWeather && <CurWeatherDisplay curWeather={curWeather} />}
      {hourlyForecast && (
        <HourForecastDisplay hourlyForecast={hourlyForecast} />
      )}
      {weeklyForecast && (
        <WeeklyForecastDisplay weeklyForecast={weeklyForecast} />
      )}
    </div>
  );
}
