import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

export default function DetailFood() {
  const { id } = useParams();
  const [food, setFood] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3000/api/foods/${id}`)
      .then(res => res.json())
      .then(data => setFood(data));
  }, [id]);

  if (!food) return <p className="p-4">Loading...</p>;

  return (
    <div className="p-4 mt-3">
      <img
        src={food.image_url}
        alt={food.name}
        className="w-full h-60 object-cover rounded-lg"
      />

      <h2 className="text-2xl font-bold mt-4">{food.name}</h2>
      <p className="text-gray-600 mt-2">⭐ {food.rating}</p>

      <p className="mt-4 text-gray-800">{food.description}</p>
      <p className="mt-2 text-gray-600">Lokasi: {food.location}</p>
    </div>
  );
}
