import { cities } from "./cities";
import styles from "./component/suggestionsList.module.css"

function SuggestionsList({count}) {
const matchCount = cities.filter((city) => city.startsWith(count)).length;

if (!count.length) {
  return (
    <div className={styles.suggest}>
      <div></div>
      <p>Type a city name to search.</p>
    </div>
  );
} else if (cities.includes(count)) {
  return (
    <div className={styles.Complete}>
      <div></div>
      <p>{count} is in the city list.</p>
    </div>
  );
} else if (matchCount > 0) {
  return (
    <div className={styles.Success}>
      <div></div>
      <p>{matchCount === 1 ? "1 city matches." : `${matchCount} cities match.`}</p>
    </div>
  );
} else {
  return (
    <div className={styles.error }>
      <div></div>
      <p>No matches. Check spelling and capitalization.</p>
    </div>
  );
}
}

export default SuggestionsList