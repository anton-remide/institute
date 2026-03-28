export default function MapPage() {
  return (
    <div className="inst-page inst-map-page">
      <header className="inst-page-header">
        <h1 className="inst-page-title">World Map</h1>
      </header>

      <div className="inst-map-placeholder" role="img" aria-label="Map preview placeholder">
        <div className="inst-map-placeholder-inner">
          <p className="inst-map-placeholder-title">Interactive map</p>
          <p className="inst-map-placeholder-text">
            Placeholder region: choropleth or point layers for regimes, entities, and instruments would
            render here.
          </p>
        </div>
      </div>

      <p className="inst-map-note">
        <strong className="inst-map-note-label">Note:</strong> Map component will be integrated from tracker.
      </p>
    </div>
  );
}
