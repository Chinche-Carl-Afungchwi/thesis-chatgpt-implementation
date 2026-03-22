type AQICardProps = {
  aqi: number;
  recommendation: string;
};

function AQICard({ aqi, recommendation }: AQICardProps) {
  return (
    <div className="card">
      <h2 className="section-title">Air Quality Index</h2>
      <p className="aqi-value">{aqi}</p>
      <p className="recommendation">{recommendation}</p>
    </div>
  );
}

export default AQICard;