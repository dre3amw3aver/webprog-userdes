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
        ></button>