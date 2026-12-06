import { Compass, BookOpen } from "lucide-react";
import { FOLLOWING_USERS, FOLLOWER_USERS, SUGGESTED_CURATORS } from "../data/curatorData";

export default function CommunitySidebar({
  activeSubPage,
  onSelectSubPage,
  followedCurators,
  onToggleFollow
}) {
  return (
    <aside className="lg:col-span-3 lg:border-r lg:border-stone-900 lg:pr-5 space-y-6">
      {/* Browse & Read Articles Pills */}
      <div className="space-y-2">
        <button
          onClick={() => onSelectSubPage("feed")}
          className={`w-full flex items-center gap-2.5 px-4 py-2 rounded-full text-left transition cursor-pointer ${
            activeSubPage === "feed"
              ? "bg-[#2c1d18] text-white font-semibold"
              : "text-stone-900 hover:bg-stone-900/10"
          }`}
        >
          <Compass size={18} />
          <span>Browse</span>
        </button>

        <button
          onClick={() => onSelectSubPage("articles")}
          className={`w-full flex items-center gap-2.5 px-4 py-2 rounded-full text-left transition cursor-pointer ${
            activeSubPage === "articles"
              ? "bg-[#2c1d18] text-white font-semibold"
              : "text-stone-900 hover:bg-stone-900/10"
          }`}
        >
          <BookOpen size={18} />
          <span>Read Articles</span>
        </button>
      </div>  

      {/* Following */}
      <div>
        <h4 className="font-bold text-lg mb-2">Following</h4>
        <div className="flex items-center gap-3">
          {FOLLOWING_USERS.map((u) => (
            <div key={u.id} className="text-center">
              <img
                src={u.avatar}
                alt={u.handle}
                className="w-11 h-11 rounded-full border border-stone-900 object-cover mx-auto"
              />
              <span className="text-xs block mt-1">{u.handle}</span>
            </div>
          ))}
        </div>
      </div>
            