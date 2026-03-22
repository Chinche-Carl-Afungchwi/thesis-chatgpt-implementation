type CitySelectorProps = {
  cities: string[];
  selectedCity: string;
  onCityChange: (city: string) => void;
};

function CitySelector({
  cities,
  selectedCity,
  onCityChange,
}: CitySelectorProps) {
  return (
    <div className="card">
      <label htmlFor="city-select" className="label">
        Select city
      </label>
      <select
        id="city-select"
        value={selectedCity}
        onChange={(e) => onCityChange(e.target.value)}
        className="select"
      >
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CitySelector;