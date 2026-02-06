import { useState } from "react";
import {
  HiOutlineHome,
  HiOutlineViewGrid,
  HiOutlineChevronLeft,
  HiOutlineChevronRight,
} from "react-icons/hi";
import SidebarItem from "@/components/layout/SideBar/SidebarItem/Index";

function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`${
        collapsed ? "w-16" : "w-64"
      } bg-black text-white flex flex-col transition-all duration-300 border-t-2 border-t-gray-500`}
    >
      {/* Header */}
      <div className="h-20 flex items-center px-4 border-b border-gray-700">
        {!collapsed && <span className="text-lg font-semibold">Menú</span>}
      </div>

      {/* Navegación */}
      <nav className="flex-1 px-2 py-6 space-y-2">
        <SidebarItem
          to="/"
          icon={<HiOutlineHome size={20} />}
          label="Inicio"
          collapsed={collapsed}
        />

        <SidebarItem
          to="/dashboard"
          icon={<HiOutlineViewGrid size={20} />}
          label="Dashboard"
          collapsed={collapsed}
        />
      </nav>

      {/* Botón colapsar */}
      <div className="p-3 border-t border-gray-700">
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md text-gray-300 hover:bg-gray-800 hover:text-white transition border-2 border-gray-800"
        >
          {collapsed ? (
            <HiOutlineChevronRight size={18} />
          ) : (
            <>
              <HiOutlineChevronLeft size={18} />
              <span className="text-sm">Ocultar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
