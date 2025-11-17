import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function DetailPlace() {
  const { id } = useParams();
  const [place, setPlace] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/places/${id}`)
      .then(res => res.json())
      .then(data => setPlace(data));
  }, [id]);

  if (!place) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4 mt-3">
      <img
        src={place.image_url}
        alt={place.name}
        className="w-full h-60 object-cover rounded-lg"
      />

      <h2 className="text-2xl font-bold mt-4">{place.name}</h2>
      <p className="text-gray-600 mt-2">{place.location}</p>

      <p className="mt-4 text-gray-800">{place.description}</p>
    </div>
  );
}
