// components/PlaceCard.tsx
import React from "react";


export interface Place {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  moreinfo: string;
}


type PlaceCardProps = {
  place: Place;
};


const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "16px",
        marginBottom: "16px",
        display: "flex",
        gap: "16px",
      }}
    >
      <img
        src={place.imageUrl}
        alt={place.name}
        style={{
          width: "200px",
          height: "140px",
          objectFit: "cover",
          borderRadius: "8px",
        }}
      />

      <div>
        <div className="rating">
          <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
          <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="2 star" />
          <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
          <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
          <input type="radio" name="rating-5" className="mask mask-star-2 bg-orange-400" aria-label="5 star" defaultChecked/>
        </div>
        <h2 style={{ margin: "0 0 8px", fontSize: "1.25rem" }}>
          {place.name}
        </h2>
        <p style={{ margin: 0 }}>{place.description}</p>
        <details className="collapse bg-base-200 border border-base-300" name="my-accordion-det-1">
          <summary className="collapse-title font-semibold text-center">ข้อมูลเพิ่มเติม</summary>
          <div className="collapse-content text-sm">{place.moreinfo}</div>
        </details>
      </div>
    </div>
  );
};


export default PlaceCard;