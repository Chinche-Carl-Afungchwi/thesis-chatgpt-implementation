import { useState } from 'react';
import { airQualityData } from './data/airQualityData';
import CitySelector from './components/CitySelector';
import RefreshButton from './components/RefreshButton';
import AQICard from './components/AQICard';
import PollutantsCard from './components/PollutantsCard';
import PollenCard from './components/PollenCard';
import TrendChart from './components/TrendChart';

function getHealthRecommendation(aqi: number): string {
  if (aqi <= 50) {
    return 'Air quality is satisfactory, and air pollution poses little or no risk. Enjoy outdoor activities!';
  }
  if (aqi <= 100) {
    return 'Air quality is acceptable, but unusually sensitive people should consider reducing prolonged outdoor exertion.';
  }
  if (aqi <= 150) {
    return 'Sensitive groups should reduce outdoor activity and monitor symptoms closely.';
  }
  return 'Air quality is poor. Reduce outdoor activity where possible.';
}

function getPollenLevelLabel(value: number): 'Low' | 'Moderate' | 'High' {
  if (value < 15) return 'Low';
  if (value < 30) return 'Moderate';
  return 'High';
}

function randomize(value: number, range: number = 5) {
  const change = Math.floor(Math.random() * (range * 2 + 1)) - range;
  return Math.max(0, value + change);
}

function App() {
  const [data, setData] = useState(airQualityData);
  const [selectedCity, setSelectedCity] = useState(data[0].city);
  const [lastUpdated, setLastUpdated] = useState(
    new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  );

  const cities = data.map((item) => item.city);

  const currentCityData = data.find((item) => item.city === selectedCity)!;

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
        co: Number((randomize(city.pollutants.co * 10, 2) / 10).toFixed(1)),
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
    setLastUpdated(
      new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
    );
  };

  return (
    <div className="page-shell">
      <header className="top-nav">
        <div className="top-nav-inner">
          <div className="brand">
            <div className="brand-icon">✦</div>
            <div>
              <div className="brand-title">AirQuality Finland</div>
              <div className="brand-subtitle">Real-time air monitoring</div>
            </div>
          </div>

          <div className="nav-controls">
            <CitySelector
              cities={cities}
              selectedCity={selectedCity}
              onCityChange={setSelectedCity}
            />
            <RefreshButton onRefresh={handleRefresh} />
          </div>

          <div className="last-updated">Last updated: {lastUpdated}</div>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>
            Real-Time Air Quality <span>for Finland</span>
          </h1>
          <p>
            Monitor air quality and allergen levels across Finnish cities. Make
            informed decisions for your health and outdoor activities.
          </p>
        </section>

        <section className="dashboard-section">
          <div className="location-row">{currentCityData.city}, Finland</div>

          <div className="dashboard-layout">
            <div className="left-column">
              <AQICard
                aqi={currentCityData.aqi}
                recommendation={getHealthRecommendation(currentCityData.aqi)}
              />

              <div className="custom-card recommendation-card">
                <h3>Health Recommendation</h3>
                <p>{getHealthRecommendation(currentCityData.aqi)}</p>
              </div>

              <div className="custom-card pollen-panel">
  <h3>Pollen Levels</h3>

  {[
    { label: 'Birch', value: currentCityData.pollen.birch },
    { label: 'Grass', value: currentCityData.pollen.grass },
    { label: 'Alder', value: currentCityData.pollen.alder },
  ].map((item) => {
    const level = getPollenLevelLabel(item.value).toLowerCase();

    return (
      <div key={item.label} className="pollen-row">
        <span>{item.label}</span>
        <span className={`pollen-badge ${level}`}>
          {getPollenLevelLabel(item.value)}
        </span>
      </div>
    );
  })}

  <p className="pollen-note">
    Pollen forecast for allergen-sensitive individuals
  </p>
</div>
            </div>

            <div className="right-column">
              <PollutantsCard pollutants={currentCityData.pollutants} />
              <TrendChart trend={currentCityData.trend} />
            </div>
          </div>
        </section>

        <section className="about-section">
          <h2>About This Project</h2>
          <p>
            This Real-Time Air Quality & Allergen Tracker is a university
            capstone project demonstrating a dashboard for Finnish cities using
            mock environmental monitoring data. It helps users review air
            quality, pollutants, pollen conditions, and short-term trends in a
            clear interface.
          </p>

          <div className="stats-row">
            <div className="stat-box">
              <strong>10+</strong>
              <span>Cities</span>
            </div>
            <div className="stat-box">
              <strong>6</strong>
              <span>Pollutants</span>
            </div>
            <div className="stat-box">
              <strong>Real-time</strong>
              <span>Updates</span>
            </div>
            <div className="stat-box">
              <strong>3</strong>
              <span>Pollens</span>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <h4>AirQuality Finland</h4>
            <p>
              Real-time air quality and allergen monitoring for Finnish cities.
            </p>
          </div>
          <div>
            <h4>Data Sources</h4>
            <p>Mock AQI data for thesis demonstration purposes.</p>
          </div>
          <div>
            <h4>About</h4>
            <p>
              This application demonstrates dashboard design, UI structure, and
              dynamic updates using React and TypeScript.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;