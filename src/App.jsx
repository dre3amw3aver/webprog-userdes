import { useState } from "react";
import { Plus, Palette, Sparkles, Check } from "lucide-react";
import Navbar from "./components/Navbar";
import AestheticCard from "./components/AestheticCard";
import SubmitWorkModal from "./components/SubmitWorkModal";
import RemindersDrawer from "./components/RemindersDrawer";
import { CURATED_WORKS, SUGGESTED_CURATORS, SITE_SKINS } from "./data/curatorData";

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [works, setWorks] = useState(CURATED_WORKS);
  const [likedIds, setLikedIds] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [followedCurators, setFollowedCurators] = useState([]);
  const [activeSkin, setActiveSkin] = useState(SITE_SKINS[0]);
  const [showBanner, setShowBanner] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRemindersOpen, setIsRemindersOpen] = useState(false);
  const [aboutSubTab, setAboutSubTab] = useState("ABOUT");
  const [reminders, setReminders] = useState([
    {
      id: 1,
      due: "Due Sept 5, 2026",
      title: "Change the icon",
      note: "Change the icon on Page 4 on the WeSpend web-app."
    },
    {
      id: 2,
      due: "Due Jan 10, 2027",
      title: "Create new Website",
      note: "Draft initial layout in Curator Editor."
    }
  ]);

  const categories = ["All", "Dark Academia", "Minimalist", "Maximalist", "Retro"];

  // Filtered works based on category tab + search bar
  const filteredWorks = works.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleToggleLike = (id) => {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleBookmark = (id) => {
    setBookmarkedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleFollow = (id) => {
    setFollowedCurators((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const handleAddWork = (newWork) => {
    setWorks([newWork, ...works]);
    setActiveTab("Curate");
  };

  const handleCompleteReminder = (id) => {
    setReminders((prev) => prev.filter((r) => r.id !== id));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${activeSkin.bgClass}`}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenReminders={() => setIsRemindersOpen(true)}
        reminderCount={reminders.length}
      />

      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Dismissible Active Site Skin Alert Banner */}
        {showBanner && (
          <div className="bg-amber-200/70 border border-stone-900 rounded-full px-5 py-2 mb-6 flex items-center justify-between text-sm md:text-base shadow-sm">
            <div className="flex items-center gap-2">
              <Palette size={18} />
              <span>
                <strong>Active Site Skin:</strong> {activeSkin.name} — Want to
                customize your workspace theme?{" "}
                <button
                  onClick={() => setActiveTab("Skins")}
                  className="underline font-bold cursor-pointer"
                >
                  Browse Skins
                </button>
              </span>
            </div>
            <button
              onClick={() => setShowBanner(false)}
              className="font-bold px-2 hover:opacity-70 cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {/* HOME VIEW */}
        {activeTab === "Home" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column (Curators & Quick Create) */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl font-normal mb-3">Follow More Curators!</h2>
                <div className="flex flex-wrap gap-4 items-start text-center">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="group cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-full bg-stone-200 border border-stone-900 flex items-center justify-center mx-auto mb-1 group-hover:bg-stone-900 group-hover:text-white transition">
                      <Plus size={22} />
                    </div>
                    <span className="text-xs font-semibold">Publish</span>
                  </button>

                  {SUGGESTED_CURATORS.map((curator) => {
                    const isFollowing = followedCurators.includes(curator.id);
                    return (
                      <div key={curator.id} className="text-center">
                        <img
                          src={curator.avatar}
                          alt={curator.handle}
                          className="w-16 h-16 rounded-full border border-stone-900 object-cover mx-auto mb-1"
                        />
                        <p className="text-xs font-semibold">{curator.handle}</p>
                        <button
                          onClick={() => handleToggleFollow(curator.id)}
                          className={`mt-1 text-[11px] px-2.5 py-0.5 rounded-full border border-stone-900 cursor-pointer ${
                            isFollowing
                              ? "bg-stone-900 text-white"
                              : "bg-transparent text-stone-900 hover:bg-stone-900 hover:text-white"
                          }`}
                        >
                          {isFollowing ? "Following" : "Follow"}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <hr className="border-stone-900/30" />