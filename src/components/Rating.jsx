import { useState } from "react";

const StarRating = ({ totalStars = 5, value, onChange }) => {
  const [hoveredStar, setHoveredStar] = useState(0);

  const activeRating = hoveredStar || value;

  return (
    <div
      key={value}
      style={{ width: "100%", display: "flex", flexDirection: "row" }}
    >
      {Array.from({ length: totalStars }, (_, i) => i + 1).map((star) => (
        <button
          onClick={() => onChange(star)}
          onMouseEnter={() => setHoveredStar(star)}
          onMouseLeave={() => setHoveredStar(0)}
        >
          {star <= activeRating ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
};
export default StarRating;
