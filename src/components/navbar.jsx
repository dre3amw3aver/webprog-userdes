import { useState } from "react";
import { Search, ClipboardCheck, MessageCircle, User, Menu, X, LogOut } from "lucide-react";

export default function Navbar({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  onOpenReminders,
  reminderCount,
  onLogout
}) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = ["Curate", "Community", "Partnerships", "Resources", "Skins", "About"];

  return (
    <nav className="py-4 px-6 border-b border-stone-900/15">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
        {/* Brand Logo -> Home */}
        <button
          onClick={() => setActiveTab("Home")}
          className="text-4xl italic font-normal text-stone-900 tracking-tight cursor-pointer"
        >
          Curator
        </button>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="lg:hidden p-2 rounded-lg border border-stone-900 text-stone-900"
          aria-label="Toggle Menu"
        >
          {isMobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Pill Links + Search + Action Icons */}
        <div
          className={`${
            isMobileOpen ? "flex" : "hidden"
          } lg:flex flex-col lg:flex-row w-full lg:w-auto lg:flex-1 items-start lg:items-center justify-between gap-4 mt-2 lg:mt-0`}
        >
          {/* Dark Pill Navigation */}
          <ul className="flex flex-wrap items-center bg-[#2c1d18] rounded-full px-5 py-1.5 gap-4 lg:ml-4 shadow-sm">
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

          {/* Search Bar & Right Icons */}
          <div className="flex items-center gap-3.5 w-full lg:w-auto">
            <div className="flex items-center bg-[#2c1d18] rounded-full px-4 py-1.5 flex-1 lg:w-60 shadow-sm">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== "Curate") setActiveTab("Curate");
                }}
                placeholder="Search"
                className="bg-transparent border-0 text-white placeholder-stone-300 text-sm focus:outline-none w-full"
              />
              <Search size={16} className="text-white ml-2 shrink-0" />
            </div>

            {/* Reminders Drawer Trigger */}
            <button
              onClick={onOpenReminders}
              title="Reminders"
              className="relative text-stone-900 hover:opacity-70 cursor-pointer"
            >
              <ClipboardCheck size={23} />
              {reminderCount > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-600 rounded-full border border-white" />
              )}
            </button>

            {/* Messages / Inbox Trigger */}
            <button
              onClick={() => setActiveTab("Inbox")}
              title="Messages"
              className={`hover:opacity-70 cursor-pointer ${
                activeTab === "Inbox" ? "text-amber-800 scale-110" : "text-stone-900"
              }`}
            >
              <MessageCircle size={23} />
            </button>

            {/* Profile / Account Trigger */}
            <button
              onClick={() => setActiveTab("Account")}
              title="Profile & Account"
              className={`hover:opacity-70 cursor-pointer ${
                activeTab === "Account" ? "text-amber-800 scale-110" : "text-stone-900"
              }`}
            >
              <User size={23} />
            </button>

            {/* Log Out */}
            <button
              onClick={onLogout}
              title="Log Out"
              className="text-stone-600 hover:text-red-700 cursor-pointer"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}