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
  return (
    <div className="card">
      <h2 className="section-title">Pollutant Levels</h2>
      <div className="info-grid">
        <div>PM2.5: {pollutants.pm25}</div>
        <div>PM10: {pollutants.pm10}</div>
        <div>NO2: {pollutants.no2}</div>
        <div>O3: {pollutants.o3}</div>
        <div>SO2: {pollutants.so2}</div>
        <div>CO: {pollutants.co}</div>
      </div>
    </div>
  );
}

export default PollutantsCard;