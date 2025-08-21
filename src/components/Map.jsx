import { useNavigate, useSearchParams } from "react-router-dom";
import styles from "./Map.module.css";

function Map() {
  const navigate = useNavigate(); /// returns a funcion that helps you move to any url

  //You can update the query strings using the setSearchParams like use state
  const [searchParams, setSearchParams] = useSearchParams();

  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");
  return (
    <div className={styles.mapContainer} onClick={() => navigate("form")}>
      Map:{`${lat}:${lng}`}
    </div>
  );
}

export default Map;
