import { useState } from "react";
import {
  Plus,
  FolderOpen,
  FileUser,
  PenTool,
  Image as ImageIcon,
  Video,
  MoreHorizontal,
  LayoutGrid,
  Palette,
  Heart,
  MessageSquare,
  Bookmark,
  Send,
  ShieldCheck,
  Bell,
  Globe,
  Info,
  HelpCircle,
  Flag,
  Check,
  Sparkles
} from "lucide-react";
import Navbar from "./components/Navbar";
import AuthView from "./components/AuthView";
import CanvasEditor from "./components/CanvasEditor";
import CommunitySidebar from "./components/CommunitySidebar";
import AestheticCard from "./components/AestheticCard";
import SubmitWorkModal from "./components/SubmitWorkModal";
import RemindersDrawer from "./components/RemindersDrawer";
import {
  INITIAL_WORKS,
  SUGGESTED_CURATORS,
  SITE_SKINS,
  TEMPLATES_LIST,
  RESOURCES_LIST,
  ARTICLES_LIST
} from "./data/curatorData";

export default function App() {
  const [user, setUser] = useState(null); // Starts on Sign-up / Log-in screen
  const [activeTab, setActiveTab] = useState("Home");
  const [canvasMode, setCanvasMode] = useState(null); // null or "Portfolio" | "Resume" | "Pen" | "Image" | "Video"
  const [communitySubPage, setCommunitySubPage] = useState("feed"); // "feed" | "articles"
  const [expandedArticleId, setExpandedArticleId] = useState(null);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [works, setWorks] = useState(INITIAL_WORKS);
  const [likedIds, setLikedIds] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [followedCurators, setFollowedCurators] = useState([]);
  const [activeSkin, setActiveSkin] = useState(SITE_SKINS[0]);
  const [showBanner, setShowBanner] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRemindersOpen, setIsRemindersOpen] = useState(false);
  const [aboutSubTab, setAboutSubTab] = useState("ABOUT");

  // Community post comments state
  const [postComments, setPostComments] = useState([
    { id: 1, author: "jamal.antartica", text: "wilkam bak sis" },
    { id: 2, author: "martinsmilkshakenor", text: "thenks bhie" }
  ]);
  const [newComment, setNewComment] = useState("");

  // Inbox chat state
  const [chatMessages, setChatMessages] = useState([
    {
      id: 1,
      sender: "Sarah Geronimo",
      text: "Hello! May I ask what type of color palette did you use for your design?",
      time: "30min",
      isMe: false
    },
    {
      id: 2,
      sender: "Me",
      text: "Secret po.",
      time: "Seen 20min",
      isMe: true
    }
  ]);
  const [chatInput, setChatInput] = useState("");

  // Profile editing state
  const [isEditingProfile, setIsEditingProfile] = useState(false);

  // Reminders state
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

  // 1. Show Sign-Up / Log-In screen first
  if (!user) {
    return <AuthView onLoginSuccess={(loggedInUser) => setUser(loggedInUser)} />;
  }

  // 2. Show Full-Screen Curator Canvas when creating a Portfolio or work
  if (canvasMode) {
    return (
      <CanvasEditor
        initialMode={canvasMode}
        onBack={() => setCanvasMode(null)}
        onPublishWork={(newWork) => {
          setWorks([newWork, ...works]);
          setCanvasMode(null);
          setActiveTab("Curate");
        }}
      />
    );
  }

  const categories = ["All", "Dark Academia", "Minimalist", "Maximalist", "Retro"];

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

  const handleSendChat = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    setChatMessages([
      ...chatMessages,
      { id: Date.now(), sender: "Me", text: chatInput.trim(), time: "Just now", isMe: true }
    ]);
    setChatInput("");
  };

  const handleAddComment = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    setPostComments([
      ...postComments,
      { id: Date.now(), author: user.username.replace("@", ""), text: newComment.trim() }
    ]);
    setNewComment("");
  };

  const createTools = [
    { label: "Portfolio", icon: FolderOpen, action: () => setCanvasMode("Portfolio") },
    { label: "Resume", icon: FileUser, action: () => setCanvasMode("Resume") },
    { label: "Pen", icon: PenTool, action: () => setCanvasMode("Pen") },
    { label: "Image", icon: ImageIcon, action: () => setCanvasMode("Image") },
    { label: "Video", icon: Video, action: () => setCanvasMode("Video") },
    { label: "More", icon: MoreHorizontal, action: () => setActiveTab("Templates") }
  ];

  const partners = ["NASA", "jobstreet", "ZARA", "A24", "Canon", "Canva", "PIXAR", "MARVEL", "DREAMWORKS"];

  return (
    <div className={`min-h-screen transition-colors duration-300 ${activeSkin.bgClass}`}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onOpenReminders={() => setIsRemindersOpen(true)}
        reminderCount={reminders.length}
        onLogout={() => setUser(null)}
      />

      <main className="max-w-7xl mx-auto px-6 py-6">
        {/* Dismissible Active Site Skin Alert */}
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

        {/* ==================== 1. HOME PAGE ==================== */}
        {activeTab === "Home" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-6">
              {/* Follow More Curators */}
              <div>
                <h2 className="text-2xl font-normal mb-3">Follow More Curators!</h2>
                <div className="flex flex-wrap gap-4 items-start text-center">
                  <button
                    onClick={() => setActiveTab("Community")}
                    className="group cursor-pointer"
                  >
                    <div className="w-15 h-15 rounded-full bg-stone-200 border border-stone-900 flex items-center justify-center mx-auto mb-1 group-hover:bg-[#2c1d18] group-hover:text-white transition">
                      <Plus size={22} />
                    </div>
                    <span className="text-xs font-semibold">Find</span>
                  </button>

                  {SUGGESTED_CURATORS.map((curator) => {
                    const isFollowing = followedCurators.includes(curator.id);
                    return (
                      <div key={curator.id} className="text-center">
                        <img
                          src={curator.avatar}
                          alt={curator.handle}
                          className="w-15 h-15 rounded-full border border-stone-900 object-cover mx-auto mb-1"
                        />
                        <p className="text-xs font-semibold">{curator.handle}</p>
                        <button
                          onClick={() => handleToggleFollow(curator.id)}
                          className={`mt-1 text-[11px] px-2.5 py-0.5 rounded-full border border-stone-900 cursor-pointer ${
                            isFollowing
                              ? "bg-[#2c1d18] text-white"
                              : "bg-transparent text-stone-900 hover:bg-[#2c1d18] hover:text-white"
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

              {/* SEPARATE "CREATE YOUR WORK" SECTION WITH PUBLISH & TEMPLATES */}
              <div>
                <h2 className="text-2xl font-normal mb-3">Create Your Work</h2>
                <div className="grid grid-cols-4 gap-4 text-center">
                  {/* Publish Button inside Create Your Work */}
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="group cursor-pointer"
                  >
                    <div className="w-14 h-14 rounded-full bg-amber-300 border border-stone-900 text-stone-900 flex items-center justify-center mx-auto mb-1 shadow-sm group-hover:scale-105 transition">
                      <Plus size={22} />
                    </div>
                    <span className="text-xs font-bold">Publish</span>
                  </button>

                  {/* Templates Button */}
                  <button
                    onClick={() => setActiveTab("Templates")}
                    className="group cursor-pointer"
                  >
                    <div className="w-14 h-14 rounded-full bg-[#2c1d18] text-white flex items-center justify-center mx-auto mb-1 shadow-sm group-hover:scale-105 transition">
                      <LayoutGrid size={22} />
                    </div>
                    <span className="text-xs font-semibold">Templates</span>
                  </button>

                  {/* Portfolio, Resume, Pen, Image, Video, More -> Opens Canvas */}
                  {createTools.map((tool) => {
                    const IconComp = tool.icon;
                    return (
                      <button
                        key={tool.label}
                        onClick={tool.action}
                        className="group cursor-pointer"
                      >
                        <div className="w-14 h-14 rounded-full bg-[#2c1d18] text-white flex items-center justify-center mx-auto mb-1 shadow-sm group-hover:scale-105 transition">
                          <IconComp size={22} />
                        </div>
                        <span className="text-xs font-semibold">{tool.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <hr className="border-stone-900/30" />

              {/* See Others Work */}
              <div className="bg-[#2c1d18] text-white p-5 rounded-2xl border-2 border-stone-600 shadow-md">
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
                    className="rounded-lg border border-stone-400 h-32 w-full object-cover"
                  />
                  <img
                    src="https://i.pinimg.com/1200x/ad/60/77/ad6077e705e47d41c3d5b7c941f3b422.jpg"
                    alt="Art 2"
                    className="rounded-lg border border-stone-400 h-32 w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Right Column: Featured Showcase */}
            <div className="lg:col-span-7">
              <div className="bg-[#2c1d18] text-white rounded-2xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 h-full">
                <div className="md:col-span-7">
                  <img
                    src="https://i.pinimg.com/736x/55/8f/91/558f91c04fc6da07d1307b48008a604d.jpg"
                    alt="Featured Art"
                    className="w-full h-full max-h-[480px] object-cover"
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
                      where music, design, and art inspire new perspectives and
                      meaningful experiences.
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

        {/* ==================== 2. CURATE GALLERY ==================== */}
        {activeTab === "Curate" && (
          <div>
            <div className="text-center mb-8">
              <h1 className="text-5xl font-normal mb-2">Create. Curate. Connect.</h1>
              <p className="text-lg text-stone-600">
                Explore curated aesthetics from creators around the globe
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full border border-stone-900 text-base transition cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-[#2c1d18] text-white font-semibold"
                        : "bg-transparent text-stone-900 hover:bg-stone-900/10"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCanvasMode("Portfolio")}
                className="inline-flex items-center gap-2 bg-[#2c1d18] text-white px-5 py-2 rounded-full font-semibold hover:opacity-90 cursor-pointer"
              >
                <Plus size={18} /> Open Canvas Editor
              </button>
            </div>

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
          </div>
        )}

        {/* ==================== 3. TEMPLATES PAGE ==================== */}
        {activeTab === "Templates" && (
          <div>
            <h2 className="text-4xl font-normal mb-6">Curator's Templates</h2>
            <div className="flex flex-wrap gap-5 mb-8 text-center">
              {createTools.slice(0, 5).map((tool) => {
                const IconComp = tool.icon;
                return (
                  <button
                    key={tool.label}
                    onClick={tool.action}
                    className="group cursor-pointer"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#2c1d18] text-white flex items-center justify-center mb-1.5 shadow group-hover:scale-105 transition">
                      <IconComp size={24} />
                    </div>
                    <span className="font-semibold text-sm">{tool.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {TEMPLATES_LIST.map((tpl) => (
                <button
                  key={tpl.name}
                  onClick={() => setCanvasMode("Portfolio")}
                  className="border border-stone-900 rounded-xl overflow-hidden bg-white text-center hover:-translate-y-1 transition shadow-sm cursor-pointer"
                >
                  <div className={`${tpl.color} text-white h-40 flex items-center justify-center font-bold text-lg`}>
                    {tpl.name}
                  </div>
                  <div className="py-2 font-bold text-sm">{tpl.name}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 4. COMMUNITY & ARTICLES ==================== */}
        {activeTab === "Community" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <CommunitySidebar
              activeSubPage={communitySubPage}
              onSelectSubPage={setCommunitySubPage}
              followedCurators={followedCurators}
              onToggleFollow={handleToggleFollow}
            />

            <div className="lg:col-span-9">
              {communitySubPage === "feed" ? (
                <div className="max-w-2xl border border-stone-900 rounded-2xl overflow-hidden bg-white shadow-sm">
                  <div className="p-4 border-b border-stone-200 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#2c1d18] text-white flex items-center justify-center font-bold">
                        M
                      </div>
                      <strong>martinsmilkshakenor</strong>
                    </div>
                    <span className="text-sm text-stone-500">July 27, 2025</span>
                  </div>
                  <img
                    src="https://i.pinimg.com/736x/f6/f5/63/f6f56379330aee0965bc69ace57f0474.jpg"
                    alt="Post Image"
                    className="w-full max-h-[450px] object-cover"
                  />
                  <div className="p-5">
                    <p className="text-lg mb-3">
                      <strong>martinsmilkshakenor</strong> hiiii guyzzzz, guess who's
                      back from da street??? it's m333333333!!!
                    </p>
                    <div className="border-t border-stone-200 pt-3 space-y-1.5 text-base">
                      {postComments.map((c) => (
                        <p key={c.id}>
                          <strong>{c.author}</strong> {c.text}
                        </p>
                      ))}
                    </div>
                    <form onSubmit={handleAddComment} className="flex gap-2 mt-4">
                      <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="Add a comment..."
                        className="flex-1 border border-stone-900 rounded-full px-4 py-1.5 text-sm focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="bg-[#2c1d18] text-white rounded-full px-4 py-1.5 text-sm cursor-pointer"
                      >
                        Post
                      </button>
                    </form>
                  </div>
                </div>
              ) : (
                /* ARTICLES SUB-PAGE */
                <div className="space-y-6">
                  <h2 className="text-3xl font-normal">Articles</h2>
                  {ARTICLES_LIST.map((art) => {
                    const isExpanded = expandedArticleId === art.id;
                    return (
                      <div
                        key={art.id}
                        className="border border-stone-900 rounded-2xl p-6 bg-white/80 shadow-sm"
                      >
                        <div className="flex justify-between items-center mb-2">
                          <div>
                            <strong>{art.author}</strong>{" "}
                            <span className="text-sm text-stone-500">• {art.time}</span>
                          </div>
                          <span className="bg-[#2c1d18] text-white text-xs px-3 py-1 rounded-full">
                            Following
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {art.tags.map((tag) => (
                            <span
                              key={tag}
                              className="bg-stone-600 text-white text-xs px-2.5 py-0.5 rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-2xl font-bold mb-2">{art.title}</h3>
                        <p className="text-base leading-relaxed">{art.excerpt}</p>

                        {isExpanded && (
                          <div className="mt-4 pt-4 border-t border-stone-300 text-base text-stone-800">
                            {art.fullText}
                          </div>
                        )}

                        <div className="flex items-center justify-between mt-4 pt-3 border-t border-stone-200">
                          <div className="flex items-center gap-4 text-sm text-stone-600">
                            <span className="flex items-center gap-1">
                              <Heart size={15} className="text-red-600 fill-red-600" /> {art.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageSquare size={15} /> {art.comments}
                            </span>
                            <span className="flex items-center gap-1">
                              <Bookmark size={15} /> {art.bookmarks}
                            </span>
                          </div>

                          <button
                            onClick={() =>
                              setExpandedArticleId(isExpanded ? null : art.id)
                            }
                            className="bg-[#2c1d18] text-white rounded-full px-5 py-1.5 text-sm cursor-pointer"
                          >
                            {isExpanded ? "Show Less" : "Read More"}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 5. PARTNERSHIPS PAGE ==================== */}
        {activeTab === "Partnerships" && (
          <div className="max-w-3xl mx-auto text-center py-8 space-y-6">
            <h1 className="text-5xl font-normal">
              Trusted by Partners and the Industry
            </h1>
            <p className="text-xl text-stone-700 leading-relaxed">
              Curator works alongside leading creative platforms, technology
              companies, and industry innovators to help designers, content
              creators, and creative teams bring their ideas to life.
            </p>
            <p className="text-lg text-stone-600 leading-relaxed">
              Through strategic partnerships, we provide access to powerful
              workflows, collaborative opportunities, and resources that inspire
              creativity at every stage.
            </p>

            <div className="grid grid-cols-3 gap-4 pt-6">
              {partners.map((partner) => (
                <div
                  key={partner}
                  className="border border-stone-900 rounded-xl py-5 px-4 bg-white/80 font-bold text-xl tracking-wider shadow-sm"
                >
                  {partner}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== 6. RESOURCES PAGE ==================== */}
        {activeTab === "Resources" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <CommunitySidebar
              activeSubPage="feed"
              onSelectSubPage={(sub) => {
                setCommunitySubPage(sub);
                setActiveTab("Community");
              }}
              followedCurators={followedCurators}
              onToggleFollow={handleToggleFollow}
            />

            <div className="lg:col-span-9">
              <h2 className="text-4xl font-normal mb-6">Resources</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {RESOURCES_LIST.map((res) => (
                  <div
                    key={res.id}
                    className="border border-stone-900 rounded-2xl overflow-hidden bg-white shadow-sm flex flex-col"
                  >
                    <img
                      src={res.image}
                      alt={res.handle}
                      className="h-72 w-full object-cover"
                    />
                    <div className="p-4 border-t border-stone-900">
                      <p className="font-bold text-base">{res.handle}</p>
                      <p className="text-sm text-stone-600">{res.title}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ==================== 7. SKINS PAGE ==================== */}
        {activeTab === "Skins" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 md:border-r md:border-stone-900 md:pr-6">
              <h2 className="text-3xl font-normal mb-3 flex items-center gap-2">
                <Sparkles size={24} /> Skins
              </h2>
              <div className="flex gap-2 mb-3">
                <span className="bg-[#2c1d18] text-white text-xs px-3 py-1 rounded-full">
                  System Skins
                </span>
                <span className="border border-stone-900 text-xs px-3 py-1 rounded-full">
                  Community Skins
                </span>
              </div>
              <p className="text-base text-stone-700 mb-4">
                A site skin lets you change the way Curator is presented when you
                are logged in to your account. You can use work skins to customize
                the way your own works are shown to others.
              </p>
              <button
                onClick={() => setCanvasMode("Portfolio")}
                className="bg-[#2c1d18] text-white rounded-full px-5 py-2 text-sm font-semibold mb-4 cursor-pointer"
              >
                Create Your Skin
              </button>
              <div className="border border-stone-900 rounded-xl p-4 bg-white/80">
                <p>
                  <strong>Skin In-Use:</strong> {activeSkin.name}
                </p>
                <p className="text-stone-600 text-sm mt-1">
                  <strong>My Skins:</strong> None
                </p>
              </div>
            </div>

            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-4">
              {SITE_SKINS.map((skin, idx) => {
                const isSelected = activeSkin.id === skin.id;
                return (
                  <button
                    key={skin.id}
                    onClick={() => setActiveSkin(skin)}
                    className={`border-2 border-stone-900 rounded-xl p-6 text-center transition cursor-pointer flex flex-col items-center justify-center ${
                      skin.cardClass
                    } ${isSelected ? "ring-4 ring-stone-900/30 scale-[1.02]" : ""}`}
                  >
                    <span className="text-2xl font-bold block">{idx + 1}</span>
                    <span className="text-sm mt-1">{skin.name}</span>
                    {isSelected && (
                      <span className="mt-2 inline-flex items-center gap-1 text-xs underline">
                        <Check size={14} /> Active
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================== 8. ABOUT PAGE ==================== */}
        {activeTab === "About" && (
          <div className="max-w-3xl mx-auto">
            <div className="grid grid-cols-3 border border-stone-900 rounded-t-2xl overflow-hidden">
              {["ABOUT", "ON SOCIALS", "OFFICIALS"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setAboutSubTab(tab)}
                  className={`py-3 font-bold text-lg border-r last:border-r-0 border-stone-900 cursor-pointer ${
                    aboutSubTab === tab
                      ? "bg-[#2c1d18] text-white"
                      : "bg-white/60 text-stone-900 hover:bg-white"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div className="bg-white border border-t-0 border-stone-900 rounded-b-2xl p-8 shadow-md">
              {aboutSubTab === "ABOUT" && (
                <div>
                  <h2 className="text-3xl mb-4">What is Curator All About?</h2>
                  <p className="text-lg mb-4 leading-relaxed">
                    Curator is a portfolio and creative showcase platform designed
                    for individuals who want to display their work, express their
                    creativity, and build their personal brand in a unique and
                    customizable digital space.
                  </p>
                  <p className="text-lg leading-relaxed">
                    Unlike traditional portfolio websites that offer limited
                    customization, Curator gives users the freedom to personalize
                    their profile or portfolio page through HTML coding or by
                    selecting from a collection of ready-made skins and themes.
                  </p>
                </div>
              )}

              {aboutSubTab === "ON SOCIALS" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:border-r md:border-stone-900 md:pr-6">
                    <h4 className="text-2xl mb-3">contact us at</h4>
                    <ul className="space-y-2 text-lg">
                      <li>• Instagram</li>
                      <li>• YouTube</li>
                      <li>• TikTok</li>
                      <li>• Pinterest</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-bold">Contact No.</p>
                    <p className="text-lg mb-3">+63 912 345 6780</p>
                    <p className="font-bold">Gmail:</p>
                    <p className="text-lg">curator@gmail.com</p>
                  </div>
                </div>
              )}

              {aboutSubTab === "OFFICIALS" && (
                <div className="text-center">
                  <h2 className="text-3xl font-bold mb-4">officials</h2>
                  <ul className="space-y-2 text-xl">
                    <li>Privacy</li>
                    <li>Terms</li>
                    <li>Accessibility Statement</li>
                    <li>FAQ</li>
                    <li>Events</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 9. PROFILE / ACCOUNT PAGE ==================== */}
        {activeTab === "Account" && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 text-center md:border-r md:border-stone-900 md:pr-6">
              <img
                src="https://i.pinimg.com/736x/a2/48/df/a248df94fab70460d5dc5ae73f698fef.jpg"
                alt="User Avatar"
                className="w-44 h-44 rounded-full border-4 border-stone-900 shadow-lg object-cover mx-auto mb-4"
              />
              {isEditingProfile ? (
                <div className="space-y-2 mb-4">
                  <input
                    type="text"
                    value={user.name}
                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                    className="border border-stone-900 rounded-full px-3 py-1 text-center w-full bg-white"
                  />
                  <button
                    onClick={() => setIsEditingProfile(false)}
                    className="bg-[#2c1d18] text-white rounded-full px-5 py-1 text-sm cursor-pointer"
                  >
                    Save Name
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="text-3xl font-normal">{user.name}</h3>
                  <p className="text-stone-600 mb-4">{user.username}</p>
                  <button
                    onClick={() => setIsEditingProfile(true)}
                    className="bg-[#2c1d18] text-white rounded-full px-6 py-2 text-sm font-semibold mb-6 cursor-pointer"
                  >
                    Edit Profile
                  </button>
                </>
              )}

              <div className="border-t border-stone-900 pt-4">
                <p className="font-bold mb-3">Link an Account:</p>
                <div className="flex justify-center gap-4 text-lg font-bold">
                  <span className="border border-stone-900 rounded-full px-3 py-1 bg-white">
                    LinkedIn
                  </span>
                  <span className="border border-stone-900 rounded-full px-3 py-1 bg-white">
                    Canva
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <h2 className="text-3xl font-normal mb-4">Account</h2>
              <div className="divide-y divide-stone-900 border-y border-stone-900 text-lg">
                <button
                  onClick={() => setActiveTab("Curate")}
                  className="w-full py-3.5 flex items-center gap-3 text-left hover:bg-stone-900/5 cursor-pointer"
                >
                  <Heart size={20} /> Favorites ({likedIds.length} Liked Works)
                </button>
                <div className="py-3.5 flex items-center gap-3">
                  <ShieldCheck size={20} /> Password & Security
                </div>
                <button
                  onClick={() => setIsRemindersOpen(true)}
                  className="w-full py-3.5 flex items-center gap-3 text-left hover:bg-stone-900/5 cursor-pointer"
                >
                  <Bell size={20} /> Notification
                </button>
                <div className="py-3.5 flex items-center gap-3">
                  <Globe size={20} /> Language (English)
                </div>
              </div>

              <h4 className="font-bold text-stone-600 mt-6 mb-2">Support</h4>
              <div className="divide-y divide-stone-900 border-y border-stone-900 text-lg">
                <button
                  onClick={() => setActiveTab("About")}
                  className="w-full py-3.5 flex items-center gap-3 text-left hover:bg-stone-900/5 cursor-pointer"
                >
                  <Info size={20} /> About Us
                </button>
                <button
                  onClick={() => setActiveTab("About")}
                  className="w-full py-3.5 flex items-center gap-3 text-left hover:bg-stone-900/5 cursor-pointer"
                >
                  <HelpCircle size={20} /> Help / FAQ
                </button>
                <div className="py-3.5 flex items-center gap-3 text-red-700">
                  <Flag size={20} /> Report
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== 10. MESSAGES / INBOX PAGE ==================== */}
        {activeTab === "Inbox" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Thread List */}
            <div className="lg:col-span-3 lg:border-r lg:border-stone-900 lg:pr-4 space-y-2">
              <h2 className="text-3xl font-normal mb-3">Inbox</h2>
              <div className="bg-[#2c1d18] text-white rounded-xl p-3">
                <div className="flex justify-between">
                  <strong>Sarah Geronimo</strong>
                  <span className="text-xs opacity-75">30min</span>
                </div>
                <p className="text-xs truncate opacity-90 mt-1">
                  Hello! May I ask what type of color palette...
                </p>
              </div>
              <div className="border border-stone-900 rounded-xl p-3 bg-white/60">
                <strong>LinkedIn</strong>
                <p className="text-xs text-stone-600">nothing to see here</p>
              </div>
            </div>

            {/* Center Active Chat */}
            <div className="lg:col-span-6 lg:border-r lg:border-stone-900 lg:pr-4 flex flex-col justify-between min-h-[480px]">
              <div className="border-b border-stone-900 pb-2 mb-4">
                <h3 className="text-xl font-bold">Sarah Geronimo</h3>
                <span className="text-xs text-stone-600">@martinsmilkshakenor</span>
              </div>

              <div className="flex-1 space-y-3 overflow-y-auto mb-4">
                {chatMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`rounded-2xl p-3.5 max-w-xs ${
                      msg.isMe
                        ? "bg-[#2c1d18] text-white ml-auto text-right"
                        : "bg-white border border-stone-900"
                    }`}
                  >
                    <p className="text-base">{msg.text}</p>
                    <span className="text-[11px] opacity-70 block mt-1">{msg.time}</span>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChat} className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Reply..."
                  className="flex-1 border border-stone-900 rounded-full px-4 py-2 bg-white focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-[#2c1d18] text-white rounded-full px-5 py-2 cursor-pointer"
                >
                  <Send size={18} />
                </button>
              </form>
            </div>

            {/* Right Chat Info */}
            <div className="lg:col-span-3 text-center">
              <h4 className="text-xl font-bold mb-3">Chat Info</h4>
              <img
                src="https://i.pinimg.com/736x/16/d0/8c/16d08c42a9885328f087050c6bbfeb24.jpg"
                alt="Sarah Geronimo"
                className="w-36 h-36 rounded-full border border-stone-900 object-cover mx-auto mb-2"
              />
              <h5 className="font-bold text-lg">Sarah Geronimo</h5>
              <p className="text-xs text-stone-600 mb-4">@martinsmilkshakenor</p>

              <div className="border border-stone-900 rounded-xl divide-y divide-stone-900 text-left text-sm bg-white/60">
                <div className="p-2.5">Search Conversation</div>
                <div className="p-2.5">View all media, files, & links</div>
                <div className="p-2.5">Pinned Messages</div>
                <div className="p-2.5">Create group chat with Sarah</div>
                <div className="p-2.5 text-red-700 font-semibold">Delete Chat</div>
              </div>
            </div>
          </div>
        )}
      </main>

      <SubmitWorkModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddWork={(newWork) => {
          setWorks([newWork, ...works]);
          setActiveTab("Curate");
        }}
      />

      <RemindersDrawer
        isOpen={isRemindersOpen}
        onClose={() => setIsRemindersOpen(false)}
        reminders={reminders}
        onCompleteReminder={(id) =>
          setReminders((prev) => prev.filter((r) => r.id !== id))
        }
      />
    </div>
  );
}