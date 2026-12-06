import { Heart, Bookmark } from "lucide-react";

export default function AestheticCard({
  item,
  isLiked,
  isBookmarked,
  onToggleLike,
  onToggleBookmark
}) {
  const { id, category, title, author, image, likes } = item;

  return (
    <div className="border border-stone-900 rounded-2xl overflow-hidden bg-white shadow-sm flex flex-col h-full transition hover:-translate-y-1">
      {/* Card Header */}
      <div className="bg-stone-900 text-white text-center font-bold py-2 px-3 text-lg tracking-wide">
        {category}
      </div>

      {/* Artwork Image */}
      <div className="h-72 overflow-hidden bg-stone-100">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>