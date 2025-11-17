import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/places")
      .then(res => res.json())
      .then(data => setPlaces(data));
  }, []);

  return (
    <div className="p-4 mt-3">
      <h2 className="text-xl font-bold mb-4">Tempat Wisata</h2>

      <div className="grid grid-cols-1 gap-4">
        {places.map((p) => (
          <Link to={`/place/${p.id}`} key={p.id}>
            <div className="bg-white shadow rounded-lg overflow-hidden">
              <img src={p.image_url} className="w-full h-40 object-cover"/>
              <div className="p-3">
                <h3 className="font-semibold text-lg">{p.name}</h3>
                <p className="text-gray-600">{p.location}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
