import { getFavorites } from "../utils/favorites";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Favorite() {
  const [items, setItems] = useState({ places: [], foods: [] });

  useEffect(() => {
    setItems(getFavorites());
  }, []);

  return (
    <div className="p-4 mt-3">
      <h2 className="text-xl font-bold mb-4">Favorit</h2>

      <section className="mb-6">
        <h3 className="font-semibold mb-2">Tempat Wisata</h3>
        <div className="space-y-3">
          {items.places.length === 0 && <p className="text-gray-500">Belum ada favorit.</p>}
          {items.places.map(id => (
            <Link key={id} to={`/place/${id}`} className="block bg-white shadow p-3 rounded">
              <span>Tempat ID: {id} — klik untuk lihat</span>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h3 className="font-semibold mb-2">Kuliner</h3>
        <div className="space-y-3">
          {items.foods.length === 0 && <p className="text-gray-500">Belum ada favorit.</p>}
          {items.foods.map(id => (
            <Link key={id} to={`/food/${id}`} className="block bg-white shadow p-3 rounded">
              <span>Makanan ID: {id} — klik untuk lihat</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
