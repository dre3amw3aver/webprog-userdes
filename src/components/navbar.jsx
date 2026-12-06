import { useState } from "react";
import { Search, ClipboardCheck, MessageCircle, User, Menu, X } from "lucide-react";

export default function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onOpenReminders,
  reminderCount
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = ["Home", "Curate", "Community", "Skins", "About"];

  return (
    <nav className="py-4 px-6 border-b border-stone-900/15">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Curator */}
        <button
          onClick={() => setActiveTab("Home")}
          className="text-3xl italic font-normal text-stone-900 tracking-tight cursor-pointer"
        >
          Curator
        </button>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="lg:hidden p-2 rounded-lg border border-stone-900 text-stone-900"
          aria-label="Toggle Menu"
        >
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Nav Pill Links + Search + Action Icons */}
        <div
          className={`${
            isMobileOpen ? "flex" : "hidden"
          } lg:flex flex-col lg:flex-row w-full lg:w-auto lg:flex-1 items-start lg:items-center justify-between gap-4 mt-2 lg:mt-0`}
        >
          {/* Dark Pill Navigation */}
          <ul className="flex flex-wrap items-center bg-stone-900 rounded-full px-5 py-1.5 gap-4 lg:ml-6">
            {navItems.map((item) => (
              <li key={item}>
                <button
                  onClick={() => {
                    setActiveTab(item);
                    setIsMobileOpen(false);
                  }}
                  className={`text-base text-white transition cursor-pointer ${
                    activeTab === item ? "underline underline-offset-4 font-semibold" : "opacity-85 hover:opacity-100"
                  }`}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>

          {/* Live Search Bar */}
          <div className="flex items-center gap-4 w-full lg:w-auto">
            <div className="flex items-center bg-stone-900 rounded-full px-4 py-1.5 flex-1 lg:w-64">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== "Curate" && activeTab !== "Home") {
                    setActiveTab("Curate");
                  }
                }}
                placeholder="Search aesthetics or creators..."
                className="bg-transparent border-0 text-white placeholder-stone-400 text-sm focus:outline-none w-full"
              />
              <Search size={16} className="text-white ml-2 shrink-0" />
            </div>

            {/* Right Utility Icons */}
            <button
              onClick={onOpenReminders}
              className="relative text-stone-900 hover:opacity-75 cursor-pointer"
              aria-label="Open Reminders"
            >
              <ClipboardCheck size={24} />
              {reminderCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border border-white" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("About")}
              className="text-stone-900 hover:opacity-75 cursor-pointer"
              aria-label="Messages"
            >
              <MessageCircle size={24} />
            </button>
            <button
              onClick={() => setActiveTab("Skins")}
              className="text-stone-900 hover:opacity-75 cursor-pointer"
              aria-label="Account & Skins"
            >
              <User size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}