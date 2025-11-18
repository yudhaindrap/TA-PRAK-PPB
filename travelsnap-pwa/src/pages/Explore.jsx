import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import { Link } from "react-router-dom";

export default function Explore() {
  const [q, setQ] = useState("");
  const deb = useDebounce(q, 300);
  const [results, setResults] = useState({ places: [], foods: [] });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!deb.trim()) {
      setResults({ places: [], foods: [] });
      return;
    }
    setLoading(true);
    Promise.all([
      fetch(`http://localhost:3000/api/places?q=${encodeURIComponent(deb)}`).then(r=>r.json()),
      fetch(`http://localhost:3000/api/foods?q=${encodeURIComponent(deb)}`).then(r=>r.json())
    ]).then(([places, foods]) => {
      setResults({ places, foods });
      setLoading(false);
    }).catch(()=> setLoading(false));
  }, [deb]);

  return (
    <div className="p-4 mt-3">
      <h2 className="text-xl font-bold mb-4">Explore</h2>
      <input value={q} onChange={e=>setQ(e.target.value)}
        placeholder="Cari tempat atau kuliner..." className="w-full p-3 rounded-lg border mb-4" />

      {loading && <p className="text-gray-500">Mencari...</p>}
      {!loading && (
        <>
          <h3 className="font-semibold mt-2">Tempat</h3>
          {results.places.length === 0 && <p className="text-gray-500">Tidak ditemukan</p>}
          {results.places.map(p => (
            <Link key={p.id} to={`/place/${p.id}`} className="block bg-white p-3 rounded shadow mb-2">
              <div className="flex gap-3 items-center">
                <img src={p.image_url} className="w-16 h-12 object-cover rounded" />
                <div>
                  <div className="font-semibold">{p.name}</div>
                  <div className="text-sm text-gray-600">{p.location}</div>
                </div>
              </div>
            </Link>
          ))}

          <h3 className="font-semibold mt-4">Kuliner</h3>
          {results.foods.length === 0 && <p className="text-gray-500">Tidak ditemukan</p>}
          {results.foods.map(f => (
            <Link key={f.id} to={`/food/${f.id}`} className="block bg-white p-3 rounded shadow mb-2">
              <div className="flex gap-3 items-center">
                <img src={f.image_url} className="w-16 h-12 object-cover rounded" />
                <div>
                  <div className="font-semibold">{f.name}</div>
                  <div className="text-sm text-gray-600">{f.location} — ⭐ {f.rating}</div>
                </div>
              </div>
            </Link>
          ))}
        </>
      )}
    </div>
  );
}
