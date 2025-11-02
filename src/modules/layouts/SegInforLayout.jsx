import { Outlet } from "react-router";

export default function SegInforLayout() {
  return (
    <div>
      <nav className="bg-blue-900 text-white px-6 py-4 shadow-md">
        <h1 className="text-2xl font-semibold tracking-wide">ContratoSegInfor</h1>
      </nav>
      <Outlet />
    </div>
  );
}
