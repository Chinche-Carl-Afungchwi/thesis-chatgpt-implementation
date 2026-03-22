type TrendPoint = {
  hour: string;
  aqi: number;
};

type TrendChartProps = {
  trend: TrendPoint[];
};

function TrendChart({ trend }: TrendChartProps) {
  const width = 640;
  const height = 220;
  const padding = 24;

  const maxAqi = Math.max(...trend.map((point) => point.aqi), 60);
  const minAqi = Math.min(...trend.map((point) => point.aqi), 0);

  const points = trend.map((point, index) => {
    const x =
      padding + (index * (width - padding * 2)) / Math.max(trend.length - 1, 1);

    const y =
      height -
      padding -
      ((point.aqi - minAqi) / Math.max(maxAqi - minAqi, 1)) * (height - padding * 2);

    return { x, y, ...point };
  });

  const pathData = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`)
    .join(' ');

  const areaPath = [
    `M ${points[0].x} ${height - padding}`,
    ...points.map((point) => `L ${point.x} ${point.y}`),
    `L ${points[points.length - 1].x} ${height - padding}`,
    'Z',
  ].join(' ');

  const gridLines = 4;

  return (
    <div className="card trend-panel">
      <h2 className="section-title">24-Hour Trend</h2>

      <div className="trend-chart-wrapper">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="trend-svg"
          preserveAspectRatio="none"
        >
          {Array.from({ length: gridLines + 1 }).map((_, index) => {
            const y = padding + ((height - padding * 2) / gridLines) * index;
            return (
              <line
                key={index}
                x1={padding}
                y1={y}
                x2={width - padding}
                y2={y}
                className="trend-grid-line"
              />
            );
          })}

          <path d={areaPath} className="trend-area" />
          <path d={pathData} className="trend-line" />

          {points.map((point) => (
            <circle
              key={point.hour}
              cx={point.x}
              cy={point.y}
              r="3"
              className="trend-point"
            />
          ))}
        </svg>

        <div className="trend-label-row">
          {trend.map((point) => (
            <span key={point.hour} className="trend-hour-label">
              {point.hour}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrendChart;