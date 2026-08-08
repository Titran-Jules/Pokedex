import { useState } from "react";
import { Disc, Briefcase, Map, Menu, X } from "lucide-react";

export default function Sidebar() {
  const [activeTab, setActiveTab] = useState("pokemon");
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  const navItems = [
    {
      id: "pokemon",
      label: "Liste Pokémon",
      icon: Disc,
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
        className={`fixed lg:sticky top-0 left-0 z-30 h-screen w-64 bg-bg-elevated border-r border-border flex flex-col justify-between p-4 transition-transform duration-300 ease-in-out ${
          isOpenMobile ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="space-y-6">
          <div className="flex items-center gap-3 px-2 pt-2">
            <div className="w-8 h-8 rounded-full bg-brand/20 border border-brand flex items-center justify-center">
              <span className="w-3 h-3 rounded-full bg-brand animate-pulse" />
            </div>
            <div>
              <h1 className="font-display font-bold text-sm text-text-primary tracking-wide">
                POKEDEX
              </h1>
              <span className="font-pixel text-[8px] text-text-muted">v2.0.0</span>
            </div>
          </div>

          <div className="h-px bg-border w-full" />

          <nav className="space-y-1.5">
            <span className="px-3 font-pixel text-[8px] text-text-muted uppercase tracking-wider block mb-2">
              Navigation
            </span>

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
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-3 bg-surface rounded-md border border-border flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="font-pixel text-[8px] text-text-muted">
            SYSTÈME EN LIGNE
          </span>
        </div>
      </aside>
    </>
  );
}