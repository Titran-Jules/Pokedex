import { useState } from "react";
import { Disc, Briefcase, Map, Menu, X } from "lucide-react";

import Pokeball from "../ui/Pokedex";

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState("pokemon");
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  const navItems = [
    {
      id: "pokemon",
      label: "Liste Pokémon",
      icon: Pokeball,
    },
    {
      id: "items",
      label: "Liste Objets",
      icon: Briefcase,
    },
    {
      id: "regions",
      label: "Liste Régions",
      icon: Map, 
    },
  ];

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpenMobile(!isOpenMobile)}
        className="lg:hidden fixed top-4 left-4 z-40 p-2.5 bg-surface border border-border rounded-lg text-text-primary shadow-lg"
      >
        {isOpenMobile ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>
      {isOpenMobile && (
        <div
          onClick={() => setIsOpenMobile(false)}
          className="lg:hidden fixed inset-0 bg-black/60 z-30 backdrop-blur-xs"
        />
      )}

      <aside
        className={`fixed lg:sticky top-0 left-0 z-30 h-screen w-20 bg-bg-elevated border-r border-border flex flex-col justify-between p-4 transition-transform duration-300 ease-in-out ${
          isOpenMobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="space-y-6">

          <div className="h-px bg-border w-full" />

          <nav className="space-y-1.5">

            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-md font-medium text-xs transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-brand/10 text-brand border border-brand/30 font-semibold shadow-xs"
                      : "text-text-secondary hover:bg-surface-hover hover:text-text-primary border border-transparent"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 transition-transform ${
                      isActive ? "scale-110 text-brand" : "text-text-muted"
                    }`}
                  />
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}