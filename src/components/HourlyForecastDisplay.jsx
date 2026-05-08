export default function HourForecastDisplay({ hourlyForecast }) {
  return (
    <div className="hourly-forecast-display">
      <h2>Tomorrow's Hourly Forecast</h2>
      <div className="hourly-forecast-stats">
        {hourlyForecast.map((f) => {
          const d = new Date(f.time);
          const hour = d.getUTCHours();

          return (
            <div key={hour} className="hourly-forecast-box">
              <h5>{`${hour}:00 UTC`}</h5>
              <p>Temp</p>
              <p className="hourly-temps">{f.values.temperature}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
