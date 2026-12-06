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

              {/* Featured Preview Box */}
              <div className="bg-stone-900 text-white p-5 rounded-2xl border-2 border-stone-600 shadow-md">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-xl font-normal">See Others Work</h3>
                  <button
                    onClick={() => setActiveTab("Curate")}
                    className="text-xs border border-white rounded-full px-3 py-1 hover:bg-white hover:text-stone-900 transition cursor-pointer"
                  >
                    View Gallery
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <img
                    src="https://i.pinimg.com/1200x/ad/d8/4f/add84fffe6bcb052a8cce87b46419a3b.jpg"
                    alt="Art 1"
                    className="rounded-lg border border-stone-400 h-36 w-full object-cover"
                  />
                  <img
                    src="https://i.pinimg.com/1200x/ad/60/77/ad6077e705e47d41c3d5b7c941f3b422.jpg"
                    alt="Art 2"
                    className="rounded-lg border border-stone-400 h-36 w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column (Hero Showcase Card) */}
            <div className="lg:col-span-7">
              <div className="bg-stone-900 text-white rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 h-full">
                <div className="md:col-span-7">
                  <img
                    src="https://i.pinimg.com/736x/55/8f/91/558f91c04fc6da07d1307b48008a604d.jpg"
                    alt="Featured Art"
                    className="w-full h-full max-h-[460px] object-cover"
                  />
                </div>
                <div className="md:col-span-5 p-6 flex flex-col justify-between">
                  <div>
                    <h1 className="text-4xl font-normal leading-tight mb-4">
                      Creativity Through Art and Society
                    </h1>
                    <p className="text-sm text-stone-300 leading-relaxed">
                      From captivating visuals to unforgettable ideas, creativity
                      thrives where artistic disciplines intersect. Discover curated
                      works, connect with fellow creators, and explore a world
                      where design and art inspire new perspectives.
                    </p>
                  </div>

                  <div className="border-t border-stone-700 pt-4 mt-6 flex items-center justify-between">
                    <span className="bg-amber-300 text-stone-900 text-xs font-bold px-3 py-1 rounded-full">
                      Featured Showcase
                    </span>
                    <button
                      onClick={() => setActiveTab("Curate")}
                      className="border border-white text-white text-sm rounded-full px-4 py-1 hover:bg-white hover:text-stone-900 transition cursor-pointer"
                    >
                      Explore
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CURATE GALLERY VIEW (with Category Filter Tabs + .map()) */}
        {activeTab === "Curate" && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-5xl font-normal mb-2">Create. Curate. Connect.</h1>
              <p className="text-lg text-stone-600">
                Explore curated aesthetics from creators around the globe
              </p>
            </div>

            {/* Filter Pills & Add Button */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full border border-stone-900 text-base transition cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-stone-900 text-white font-semibold"
                        : "bg-transparent text-stone-900 hover:bg-stone-900/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 bg-stone-900 text-white px-5 py-2 rounded-full font-semibold hover:bg-stone-800 cursor-pointer"
              >
                <Plus size={18} /> Add Curated Work
              </button>
            </div>

            {/* Dynamic Grid */}
            {filteredWorks.length === 0 ? (
              <div className="text-center py-12 border border-dashed border-stone-900 rounded-2xl">
                <p className="text-xl text-stone-600">
                  No aesthetics match your filter or search query.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredWorks.map((item) => (
                  <AestheticCard
                    key={item.id}
                    item={item}
                    isLiked={likedIds.includes(item.id)}
                    isBookmarked={bookmarkedIds.includes(item.id)}
                    onToggleLike={handleToggleLike}
                    onToggleBookmark={handleToggleBookmark}
                  />
                ))}
              </div>
            )}
          </div>
        )}