import { Navigate } from 'react-router-dom';

/** Map lives on the jurisdictions page (interactive map + table). */
export default function MapPage() {
  return <Navigate to="/data/jurisdictions" replace />;
}
