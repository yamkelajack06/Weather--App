export default function WeeklyForecast(){
    return (
        <div className="weekly-forecast">
            <h2>7-Day Forecast</h2>
            <div className="weekly-forecast-card-container">

            </div>
        </div>
    )
}

function ForecastCard({day, description, temperature}){
    return (
        <div className="weekly-forecast-card">
            <h2>Icon</h2>
            <div className="weekly-details">
                <h2>{day}</h2>
                <p>{description}</p>
            </div>
            <p>{temperature}</p>
        </div>
    )
}