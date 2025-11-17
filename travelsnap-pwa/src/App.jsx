import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Kuliner from "./pages/Kuliner";
import Explore from "./pages/Explore";
import Favorite from "./pages/Favorite";
import Profile from "./pages/Profile";
import BottomNav from "./components/BottomNav";
import DetailPlace from "./pages/DetailPlace";
import DetailFood from "./pages/DetailFood";

export default function App() {
  return (
    <BrowserRouter>
      {/* Agar konten tidak tertutup BottomNav */}
      <div style={{ paddingBottom: "70px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/kuliner" element={<Kuliner />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/favorite" element={<Favorite />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/place/:id" element={<DetailPlace />} />
          <Route path="/food/:id" element={<DetailFood />} />
        </Routes>
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </BrowserRouter>
  );
}
