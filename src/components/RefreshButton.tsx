type RefreshButtonProps = {
  onRefresh: () => void;
};

function RefreshButton({ onRefresh }: RefreshButtonProps) {
  return (
    <button className="refresh-button" onClick={onRefresh}>
      Refresh Data
    </button>
  );
}

export default RefreshButton;