type AQICardProps = {
  aqi: number;
  recommendation: string;
};

function getAqiStatus(aqi: number) {
  if (aqi <= 50) {
    return { label: 'Good', colorClass: 'good' };
  }
  if (aqi <= 100) {
    return { label: 'Moderate', colorClass: 'moderate' };
  }
  if (aqi <= 150) {
    return { label: 'Unhealthy', colorClass: 'unhealthy' };
  }
  return { label: 'Poor', colorClass: 'poor' };
}

function AQICard({ aqi }: AQICardProps) {
  const status = getAqiStatus(aqi);

  const rotation = Math.max(-90, Math.min(90, (aqi / 150) * 180 - 90));

  return (
    <div className="card aqi-card">
      <div className="aqi-gauge">
        <div className="gauge-arc" />
        <div className="gauge-center-dot" />
        <div
          className="gauge-needle"
          style={{ transform: `rotate(${rotation}deg)` }}
        />
      </div>

      <div className={`aqi-box ${status.colorClass}`}>
        <span className="aqi-box-value">{aqi}</span>
      </div>

      <div className={`aqi-status ${status.colorClass}`}>{status.label}</div>
      <div className="aqi-caption">Air Quality Index</div>
    </div>
  );
}

export default AQICard;