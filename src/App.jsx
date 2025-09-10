import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import Footer from "./Footer";   // ✅ import footer

export default function App() {
  let [weatherInfo, setWeatherInfo] = useState(null);

  return (
    <div>
      <SearchBox setWeatherInfo={setWeatherInfo} />
      <InfoBox info={weatherInfo} />
      <Footer />
    </div>
  );
}
