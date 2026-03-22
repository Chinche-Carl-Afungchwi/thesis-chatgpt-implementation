import { useState } from 'react';
import { airQualityData } from './data/airQualityData';
import CitySelector from './components/CitySelector';
import AQICard from './components/AQICard';
import PollutantsCard from './components/PollutantsCard';
import PollenCard from './components/PollenCard';
import TrendChart from './components/TrendChart';
import RefreshButton from './components/RefreshButton';

function getHealthRecommendation(aqi: number): string {
  if (aqi <= 50) return 'Air quality is good. Most people can enjoy normal outdoor activities.';
  if (aqi <= 100) return 'Air quality is moderate. Sensitive people should limit prolonged outdoor exertion.';
  if (aqi <= 150) return 'Air quality is unhealthy for sensitive groups. Consider reducing time outdoors.';
  return 'Air quality is poor. It is better to limit outdoor activity.';
}

// helper to slightly vary numbers
function randomize(value: number, range: number = 5) {
  const change = Math.floor(Math.random() * (range * 2 + 1)) - range;
  return Math.max(0, value + change);
}

function App() {
  const [data, setData] = useState(airQualityData);
  const [selectedCity, setSelectedCity] = useState(data[0].city);

  const cities = data.map((item) => item.city);

  const currentCityData = data.find(
    (item) => item.city === selectedCity
  )!;

  const handleRefresh = () => {
    const updatedData = data.map((city) => ({
      ...city,
      aqi: randomize(city.aqi),
      pollutants: {
        pm25: randomize(city.pollutants.pm25),
        pm10: randomize(city.pollutants.pm10),
        no2: randomize(city.pollutants.no2),
        o3: randomize(city.pollutants.o3),
        so2: randomize(city.pollutants.so2),
        co: parseFloat(randomize(city.pollutants.co * 10, 2).toFixed(1)) / 10,
      },
      pollen: {
        birch: randomize(city.pollen.birch),
        grass: randomize(city.pollen.grass),
        alder: randomize(city.pollen.alder),
      },
      trend: city.trend.map((point) => ({
        ...point,
        aqi: randomize(point.aqi),
      })),
    }));

    setData(updatedData);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Real-Time Air Quality & Allergen Tracker (Finland)</h1>
        <p className="subtitle">Mock environmental dashboard for selected Finnish cities</p>
      </header>

      <div className="top-bar">
        <CitySelector
          cities={cities}
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
        />
        <RefreshButton onRefresh={handleRefresh} />
      </div>

      <div className="grid">
        <AQICard
          aqi={currentCityData.aqi}
          recommendation={getHealthRecommendation(currentCityData.aqi)}
        />
        <PollutantsCard pollutants={currentCityData.pollutants} />
        <PollenCard pollen={currentCityData.pollen} />
        <TrendChart trend={currentCityData.trend} />
      </div>
    </div>
  );
}

export default App;