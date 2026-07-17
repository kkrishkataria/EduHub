import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  IconHome,
  IconNotes,
  IconCheckbox,
  IconSettings,
  IconUser,
  IconCalculator,
  IconCalendarEventFilled,
} from "@tabler/icons-react";

const Layout = () => {
  const navItem =
    "flex items-center gap-3 w-full px-4 py-3 rounded-xl text-zinc-300 hover:bg-zinc-800 hover:text-white transition-all duration-300";

  const activeNav =
    "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg";

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">


      <aside className="w-72 bg-zinc-900 border-r border-zinc-800 flex flex-col">


        <div className="h-20 flex items-center px-8 border-b border-zinc-800">
          <div>
            <h1 className="text-3xl font-bold tracking-wide">
              Edu<span className="text-blue-500">Hub</span>
            </h1>

            <p className="text-zinc-500 text-sm mt-1">
              Student Productivity
            </p>
          </div>
        </div>


        <nav className="flex-1 px-4 py-6 space-y-2">

          <NavLink
            to="/home"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeNav : ""}`
            }
          >
            <IconHome size={22} />
            Home
          </NavLink>

          <NavLink
            to="/calander"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeNav : ""}`
            }
          >
            <IconCalendarEventFilled size={22} />
            Calendar
          </NavLink>

          <NavLink
            to="/sgpa_calculator"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeNav : ""}`
            }
          >
            <IconCalculator size={22} />
            SGPA Calculator
          </NavLink>

          <NavLink
            to="/notes"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeNav : ""}`
            }
          >
            <IconNotes size={22} />
            Notes
          </NavLink>

          <NavLink
            to="/todos"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeNav : ""}`
            }
          >
            <IconCheckbox size={22} />
            Todos
          </NavLink>

          <NavLink
            to="/profile"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeNav : ""}`
            }
          >
            <IconUser size={22} />
            Profile
          </NavLink>

          <NavLink
            to="/settings"
            className={({ isActive }) =>
              `${navItem} ${isActive ? activeNav : ""}`
            }
          >
            <IconSettings size={22} />
            Settings
          </NavLink>

        </nav>


      </aside>


      <main className="flex-1 bg-zinc-950 overflow-y-auto">

        <div className="min-h-screen p-8">
          <Outlet />
        </div>

      </main>

    </div>
  );
};

export default Layout;