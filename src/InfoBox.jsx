import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import {
  WbSunny,
  DeviceThermostat,
  ArrowDownward,
  ArrowUpward,
  Water,
} from '@mui/icons-material';
import './InfoBox.css';

export default function InfoBox({ info }) {
  if (!info) {
    return (
      <div className="no-data">
        {/* <h2>No data available</h2> */}
      </div>
    );
  }

  const INIT_URL =
    "https://images.unsplash.com/photo-1688610684671-5b70bc92af4d?q=80&w=1200&auto=format&fit=crop&ixlib=rb-4.1.0";

  return (
    <div
      className="infobox-bg"
      style={{ backgroundImage: `url(${INIT_URL})` }}
    >
      {/* Gradient Overlay */}
      <div className="overlay" />

      {/* Weather Info Main Container */}
      <div className="infobox-container">
        <Grid container spacing={4} alignItems="center" justifyContent="center">
          {/* Left Column */}
          <Grid item xs={12} md={6} className="left-col">
            <Typography variant="h3" gutterBottom className="city-name">
              {info.city}
            </Typography>
            <Typography variant="h6" gutterBottom className="weather-text">
              {info.weather}
            </Typography>

            {/* Temperature Big Box */}
            <div className="temp-box">
              <Typography variant="h2" className="temp-text">
                🌡 {info.temp}°C
              </Typography>
            </div>
          </Grid>

          {/* Right Column */}
          <Grid item xs={12} md={6} className="right-col">
            <Typography variant="h5" gutterBottom className="details-heading">
              Weather Details
            </Typography>

            {[
              {
                icon: <DeviceThermostat className="icon" />,
                label: `Feels Like: ${info.feelsLike}°C`,
              },
              {
                icon: <ArrowDownward className="icon" />,
                label: `Min: ${info.tempMin}°C`,
              },
              {
                icon: <ArrowUpward className="icon" />,
                label: `Max: ${info.tempMax}°C`,
              },
              {
                icon: <Water className="icon" />,
                label: `Humidity: ${info.humidity}%`,
              },
              {
                icon: <WbSunny className="icon" />,
                label: `Condition: ${info.weather}`,
              },
            ].map((item, i) => (
              <Typography key={i} variant="h6" className="detail-item">
                {item.icon} {item.label}
              </Typography>
            ))}
          </Grid>
        </Grid>
      </div>
    </div>
  );
}
