export default function Profile() {
  return (
    <div className="p-4 mt-3">
      <h2 className="text-xl font-bold mb-4">Tentang Aplikasi</h2>

      <div className="bg-white shadow rounded-lg p-4">
        <h3 className="font-semibold text-lg mb-2">TravelSnap PWA</h3>
        <p className="text-gray-700 mb-2">
          Aplikasi panduan wisata dan kuliner lokal berbasis Progressive Web App.
        </p>

        <h4 className="font-semibold mt-4">Developer</h4>
        <p className="text-gray-600">Nama: <b>Yudha Indra</b></p>
        <p className="text-gray-600">Versi: 1.0.0</p>
      </div>
    </div>
  );
}
