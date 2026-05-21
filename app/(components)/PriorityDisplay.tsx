import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFire } from "@fortawesome/free-solid-svg-icons";

async function PriorityDisplay() {
  return (
    <div className="flex justify-start align-baseline">
      <FontAwesomeIcon icon={faFire} className="text-red-500" />
      <FontAwesomeIcon icon={faFire} className="text-red-500" />
      <FontAwesomeIcon icon={faFire} className="text-red-500" />
      <FontAwesomeIcon icon={faFire} className="text-red-500" />
      <FontAwesomeIcon icon={faFire} className="text-red-500" />
    </div>
  );
}

export default PriorityDisplay;
