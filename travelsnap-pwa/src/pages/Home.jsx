import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import SkeletonCard from "../components/SkeletonCard";
import { toggleFavorite, isFavorited } from "../utils/favorites";

// Favorite Button Component
function FavoriteButton({ type, id }) {
  const [fav, setFav] = useState(isFavorited(type, id));

  const handleToggle = (e) => {
    e.preventDefault(); // mencegah Link terbuka saat klik hati
    toggleFavorite(type, id);
    setFav((prev) => !prev);
  };

  return (
    <button
      onClick={handleToggle}
      className={`px-2 py-1 rounded ${
        fav ? "bg-red-500 text-white" : "bg-gray-200 text-gray-700"
      }`}
    >
      {fav ? "♥" : "♡"}
    </button>
  );
}

export default function Home() {
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3000/api/places")
      .then((res) => res.json())
      .then((data) => {
        setPlaces(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // STATE LOADING → tampilkan skeleton
  if (loading) {
    return (
      <div className="p-4 mt-3">
        <h2 className="text-xl font-bold mb-4">Tempat Wisata</h2>

        <SkeletonCard />
        <div className="h-4"></div>
        <SkeletonCard />
        <div className="h-4"></div>
        <SkeletonCard />
      </div>
    );
  }

  return (
    <div className="p-4 mt-3">
      <h2 className="text-xl font-bold mb-4">Tempat Wisata</h2>

      <div className="grid grid-cols-1 gap-4">
        {places.map((p) => (
          <Link to={`/place/${p.id}`} key={p.id}>
            <div className="bg-white shadow rounded-lg overflow-hidden relative">
              {/* Gambar */}
              <img
                src={p.image_url}
                className="w-full h-40 object-cover"
                alt={p.name}
              />

              <div className="p-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg">{p.name}</h3>
                    <p className="text-gray-600">{p.location}</p>
                  </div>

                  {/* Tombol Favorite */}
                  <FavoriteButton type="places" id={p.id} />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
