import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toggleFavorite, isFavorited } from "../utils/favorites";

// Button favorit
function FavoriteButton({ type, id }) {
  const [fav, setFav] = useState(isFavorited(type, id));

  const handleToggle = (e) => {
    e.preventDefault(); // agar Link tidak ikut ter-trigger
    toggleFavorite(type, id);
    setFav((prev) => !prev);
  };

  return (
    <button
      onClick={handleToggle}
      className={`px-2 py-1 rounded text-lg ${
        fav ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
      }`}
    >
      {fav ? "♥" : "♡"}
    </button>
  );
}

export default function Kuliner() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/api/foods")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="p-4 mt-3">
        <h2 className="text-xl font-bold mb-4">Kuliner Lokal</h2>
        <p className="text-gray-500">Memuat data...</p>
      </div>
    );
  }

  return (
    <div className="p-4 mt-3">
      <h2 className="text-xl font-bold mb-4">Kuliner Lokal</h2>

      <div className="grid grid-cols-1 gap-4">
        {foods.map((f) => (
          <Link to={`/food/${f.id}`} key={f.id}>
            <div className="flex bg-white shadow rounded-lg p-3 gap-3 items-center">
              <img
                src={f.image_url}
                alt={f.name}
                className="w-20 h-20 rounded-lg object-cover"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-lg">{f.name}</h3>
                <p className="text-gray-600">{f.location}</p>
                <p className="text-yellow-500 font-bold">⭐ {f.rating}</p>
              </div>

              {/* Tombol Favorite */}
              <FavoriteButton type="foods" id={f.id} />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
