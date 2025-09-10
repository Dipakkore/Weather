import { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import {
  WbSunny,
  DeviceThermostat,
  ArrowDownward,
  ArrowUpward,
  Water,
} from "@mui/icons-material";

export default function WeatherApp() {
  let [city, setCity] = useState("");
  let [weatherInfo, setWeatherInfo] = useState(null);

  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "f50f19a62993edc111513125a83314d4";

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`
      );
      let jsonResponse = await response.json();

      let result = {
        city: jsonResponse.name,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

      setWeatherInfo(result);
    } catch (err) {
      console.error("Error fetching weather:", err);
      setWeatherInfo(null);
    }
  };

  let handleSubmit = async (evt) => {
    evt.preventDefault();
    await getWeatherInfo();
    setCity("");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #141e30, #243b55)",
        padding: "20px",
      }}
    >
      {/* Main Card */}
      <div
        style={{
          width: "100%",
          maxWidth: "900px",
          background: "rgba(255,255,255,0.15)",
          borderRadius: "25px",
          padding: "30px",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
        }}
      >
        {/* SearchBox */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "15px",
            marginBottom: "30px",
          }}
        >
          <TextField
            id="outlined-basic"
            label="Enter City"
            variant="outlined"
            required
            value={city}
            onChange={(e) => setCity(e.target.value)}
            sx={{
              backgroundColor: "white",
              borderRadius: "10px",
              width: "70%",
            }}
          />
          <Button
            variant="contained"
            type="submit"
            sx={{ padding: "10px 20px", fontWeight: "bold" }}
          >
            Search
          </Button>
        </form>

        {/* InfoBox */}
        {weatherInfo ? (
          <Grid container spacing={4} alignItems="center" justifyContent="center">
            {/* Left Column */}
            <Grid item xs={12} md={6} style={{ textAlign: "center" }}>
              <Typography
                variant="h3"
                gutterBottom
                sx={{ fontWeight: "bold", color: "white" }}
              >
                {weatherInfo.city}
              </Typography>
              <Typography
                variant="h6"
                gutterBottom
                sx={{ fontSize: { xs: "1.2rem", md: "1.5rem" }, color: "#f1f1f1" }}
              >
                {weatherInfo.weather}
              </Typography>

              {/* Temperature Box */}
              <div
                style={{
                  margin: "20px auto",
                  padding: "40px 60px",
                  borderRadius: "25px",
                  background: "linear-gradient(135deg, #ff512f, #dd2476)",
                  boxShadow: "0 0 40px rgba(255, 81, 47, 0.8)",
                  display: "inline-block",
                }}
              >
                <Typography
                  variant="h2"
                  sx={{
                    fontWeight: "bold",
                    fontSize: { xs: "2.5rem", md: "4rem" },
                    color: "white",
                  }}
                >
                  🌡 {weatherInfo.temp}°C
                </Typography>
              </div>
            </Grid>

            {/* Right Column */}
            <Grid
              item
              xs={12}
              md={6}
              style={{
                textAlign: "left",
                paddingLeft: "20px",
                borderLeft: "2px solid rgba(255,255,255,0.3)",
              }}
            >
              <Typography
                variant="h5"
                gutterBottom
                sx={{ fontWeight: "500", marginBottom: "20px", color: "white" }}
              >
                Weather Details
              </Typography>

              {[
                {
                  icon: <DeviceThermostat sx={{ marginRight: 1 }} />,
                  label: `Feels Like: ${weatherInfo.feelsLike}°C`,
                },
                {
                  icon: <ArrowDownward sx={{ marginRight: 1 }} />,
                  label: `Min: ${weatherInfo.tempMin}°C`,
                },
                {
                  icon: <ArrowUpward sx={{ marginRight: 1 }} />,
                  label: `Max: ${weatherInfo.tempMax}°C`,
                },
                {
                  icon: <Water sx={{ marginRight: 1 }} />,
                  label: `Humidity: ${weatherInfo.humidity}%`,
                },
                {
                  icon: <WbSunny sx={{ marginRight: 1 }} />,
                  label: `Condition: ${weatherInfo.weather}`,
                },
              ].map((item, i) => (
                <Typography
                  key={i}
                  variant="h6"
                  sx={{
                    marginBottom: 2,
                    display: "flex",
                    alignItems: "center",
                    color: "#f1f1f1",
                    fontSize: { xs: "1rem", md: "1.2rem" },
                  }}
                >
                  {item.icon} {item.label}
                </Typography>
              ))}
            </Grid>
          </Grid>
        ) : (
          <Typography
            variant="h6"
            sx={{ textAlign: "center", color: "#ddd", marginTop: "20px" }}
          >
            Enter a city name to see weather details 🌍
          </Typography>
        )}
      </div>
    </div>
  );
}
