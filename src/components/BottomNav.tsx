import { NavLink } from "react-router-dom";
import { Home, Sparkles, BookOpen, User } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/cook-ai", label: "Cook AI", icon: Sparkles },
  { to: "/menu", label: "Menu", icon: BookOpen },
  { to: "/profile", label: "Profile", icon: User },
];

export default function BottomNav() {
  return (
    <nav className="fixed bottom-0 left-1/2 w-full max-w-md -translate-x-1/2 border-t border-blush-200 bg-blush-50/95 backdrop-blur">
      <ul className="flex justify-around px-2 py-2">
        {items.map(({ to, label, icon: Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 rounded-full px-4 py-1.5 text-xs transition ${
                  isActive
                    ? "bg-mint-100 text-mint-600 font-bold"
                    : "text-ink/60"
                }`
              }
            >
              <Icon size={20} />
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}