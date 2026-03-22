type TrendPoint = {
  hour: string;
  aqi: number;
};

type TrendChartProps = {
  trend: TrendPoint[];
};

function TrendChart({ trend }: TrendChartProps) {
  const maxAqi = Math.max(...trend.map((point) => point.aqi));

  return (
    <div className="card">
      <h2 className="section-title">24-Hour AQI Trend</h2>
      <div className="chart">
        {trend.map((point) => (
          <div key={point.hour} className="chart-bar-group">
            <div
              className="chart-bar"
              style={{
                height: `${(point.aqi / maxAqi) * 160}px`,
              }}
              title={`AQI ${point.aqi}`}
            />
            <span className="chart-label">{point.hour}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TrendChart;