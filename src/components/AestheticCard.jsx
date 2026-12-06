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

      {/* Card Body */}
      <div className="p-4 flex flex-col justify-between flex-1">
        <div>
          <h3 className="text-xl font-semibold text-stone-900 leading-snug">
            {title}
          </h3>
          <p className="text-sm text-stone-600 mt-0.5">By {author}</p>
        </div>

        {/* Interactive Like & Save Actions */}
        <div className="flex items-center justify-between pt-3 mt-3 border-t border-stone-200">
          <button
            onClick={() => onToggleLike(id)}
            className="flex items-center gap-1.5 text-sm font-semibold text-stone-800 hover:text-red-600 transition cursor-pointer"
          >
            <Heart
              size={18}
              className={isLiked ? "fill-red-600 text-red-600" : "text-stone-700"}
            />
            <span>{likes + (isLiked ? 1 : 0)}</span>
          </button>

          <button
            onClick={() => onToggleBookmark(id)}
            className="text-stone-700 hover:text-stone-900 transition cursor-pointer"
            aria-label="Save aesthetic"
          >
            <Bookmark
              size={18}
              className={isBookmarked ? "fill-stone-900 text-stone-900" : ""}
            />
          </button>
        </div>
      </div>
    </div>
  );
}