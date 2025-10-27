import React, { useState } from "react";
import axios from "axios";

interface WeatherData {
  temp_C: string;
  weatherDesc: string;
}

const ThoiTiet: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string>("");

  const getWeather = async () => {
    try {
      const url = https://api.allorigins.win/get?url=${encodeURIComponent(https://wttr.in/${city}?format=j1`)}`;
      const res = await axios.get(url);
      const data = JSON.parse(res.data.contents);
      const current = data.current_condition[0];

      setWeather({
        temp_C: current.temp_C,
        weatherDesc: current.weatherDesc[0].value
      });
      setError("");
    } catch (err) {
      setError("Không lấy được dữ liệu thời tiết.");
      setWeather(null);
    }
  };

  return (
    <div>
      <h2>Ứng dụng Thời tiết</h2>
      <input
        type="text"
        placeholder="Nhập tên thành phố"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />
      <button onClick={getWeather}>Tra cứu</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {weather && (
        <div>
          <p>Nhiệt độ: {weather.temp_C}°C</p>
          <p>Tình trạng: {weather.weatherDesc}</p>
        </div>
      )}
    </div>
  );
};

export default ThoiTiet;
api.allorigins.win