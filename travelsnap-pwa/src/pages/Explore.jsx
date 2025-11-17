export default function Explore() {
  return (
    <div className="p-4 mt-3">
      <h2 className="text-xl font-bold mb-4">Explore</h2>

      <input
        type="text"
        placeholder="Cari tempat atau kuliner..."
        className="w-full p-3 rounded-lg border shadow-sm mb-4"
      />

      <div className="text-gray-500">Hasil pencarian akan muncul di sini...</div>
    </div>
  );
}
