export default function CurWeatherDisplay({ curWeather }) {
  return (
    <div className="cur-weather-display">
      <h2>Current Weather in {curWeather.location}</h2>
      <div className="cur-weather-stats">
        <h3>{curWeather.title}</h3>
        <img
          src={`https://openweathermap.org/payload/api/media/file/${curWeather.icon}.png`}
          width={50}
          height={50}
        />
        <h4>{curWeather.desc}</h4>
        <h5>Temperature: {curWeather.temp}</h5>
        <h5>Wind speed: {curWeather.wind}</h5>
      </div>
    </div>
  );
}
