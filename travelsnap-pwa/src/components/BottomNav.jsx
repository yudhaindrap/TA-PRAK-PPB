import { Link, useLocation } from "react-router-dom";

export default function BottomNav() {
  const { pathname } = useLocation();

  const menus = [
    { name: "Home", path: "/" },
    { name: "Kuliner", path: "/kuliner" },
    { name: "Explore", path: "/explore" },
    { name: "Favorite", path: "/favorite" },
    { name: "Profile", path: "/profile" }
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white shadow-lg border-t flex justify-around py-2 z-50">
      {menus.map((m) => (
        <Link
          key={m.path}
          to={m.path}
          className={`text-sm font-medium ${
            pathname === m.path ? "text-blue-600" : "text-gray-500"
          }`}
        >
          {m.name}
        </Link>
      ))}
    </nav>
  );
}
