type Pollutants = {
  pm25: number;
  pm10: number;
  no2: number;
  o3: number;
  so2: number;
  co: number;
};

type PollutantsCardProps = {
  pollutants: Pollutants;
};

function PollutantsCard({ pollutants }: PollutantsCardProps) {
  const items = [
    {
      key: 'pm25',
      label: 'PM2.5',
      value: pollutants.pm25,
      unit: 'µg/m³',
      subtitle: 'Fine particulate matter',
    },
    {
      key: 'pm10',
      label: 'PM10',
      value: pollutants.pm10,
      unit: 'µg/m³',
      subtitle: 'Coarse particulate matter',
    },
    {
      key: 'no2',
      label: 'NO₂',
      value: pollutants.no2,
      unit: 'µg/m³',
      subtitle: 'Nitrogen dioxide',
    },
    {
      key: 'o3',
      label: 'O₃',
      value: pollutants.o3,
      unit: 'µg/m³',
      subtitle: 'Ozone',
    },
    {
      key: 'so2',
      label: 'SO₂',
      value: pollutants.so2,
      unit: 'µg/m³',
      subtitle: 'Sulfur dioxide',
    },
    {
      key: 'co',
      label: 'CO',
      value: pollutants.co,
      unit: 'mg/m³',
      subtitle: 'Carbon monoxide',
    },
  ];

  const dominantKey = items.reduce((max, item) =>
    Number(item.value) > Number(max.value) ? item : max
  ).key;

  return (
    <div className="card pollutants-panel">
      <div className="panel-header">
        <h2 className="section-title">Pollutant Levels</h2>
      </div>

      <div className="pollutants-grid">
        {items.map((item) => (
          <div key={item.key} className="pollutant-item">
            {item.key === dominantKey && (
              <span className="pollutant-dominant-badge">Dominant</span>
            )}

            <div className="pollutant-value-row">
              <span className="pollutant-value">{item.value}</span>
              <span className="pollutant-unit">{item.unit}</span>
            </div>

            <div className="pollutant-label">{item.label}</div>
            <div className="pollutant-subtitle">{item.subtitle}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PollutantsCard;