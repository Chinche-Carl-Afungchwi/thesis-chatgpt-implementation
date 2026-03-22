type PollenLevels = {
  birch: number;
  grass: number;
  alder: number;
};

type PollenCardProps = {
  pollen: PollenLevels;
};

function PollenCard({ pollen }: PollenCardProps) {
  return (
    <div className="card">
      <h2 className="section-title">Pollen Levels</h2>
      <div className="info-grid">
        <div>Birch: {pollen.birch}</div>
        <div>Grass: {pollen.grass}</div>
        <div>Alder: {pollen.alder}</div>
      </div>
    </div>
  );
}

export default PollenCard;