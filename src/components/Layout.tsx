import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";

export default function Layout() {
  return (
    <div className="relative mx-auto min-h-screen max-w-md bg-linear-to-b from-blush-100 to-blush-50 pb-24">
      <Outlet />
      <BottomNav />
    </div>
  );
}