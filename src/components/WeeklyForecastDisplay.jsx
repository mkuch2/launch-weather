export default function HourForecastDisplay({ weeklyForecast }) {
  return (
    <div className="weekly-forecast-display">
      <h2>Weekly Forecast</h2>
      <div className="weekly-forecast-stats">
        {weeklyForecast.map((f) => {
          const date = new Date(f.time);

          const formattedDate = new Intl.DateTimeFormat("en-US", {
            month: "long",
            day: "numeric",
            timeZone: "UTC",
          }).format(date);

          return (
            <div key={f.time} className="weekly-forecast-box">
              <h5>{formattedDate}</h5>
              <p>Average Temp</p>
              <p className="daily-temps">{f.values.temperatureAvg}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
