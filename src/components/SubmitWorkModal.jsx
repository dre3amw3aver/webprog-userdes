import { useState } from "react";
import { X } from "lucide-react";

export default function SubmitWorkModal({ isOpen, onClose, onAddWork }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [category, setCategory] = useState("Dark Academia");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !author.trim()) {
      setError("Please fill in both the artwork title and creator name.");
      return;
    }

    onAddWork({
      id: Date.now(),
      category,
      title: title.trim(),
      author: author.trim(),
      image:
        image.trim() ||
        "https://i.pinimg.com/736x/55/8f/91/558f91c04fc6da07d1307b48008a604d.jpg",
      likes: 1
    });

    setTitle("");
    setAuthor("");
    setImage("");
    setError("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-[#fbf6e9] border-2 border-stone-900 rounded-2xl max-w-md w-full p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-stone-900 pb-3 mb-4">
          <h3 className="text-2xl font-bold text-stone-900">
            Publish Curated Work
          </h3>
          <button
            onClick={onClose}
            className="text-stone-700 hover:text-stone-900 cursor-pointer"
          >
            <X size={22} />
          </button>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-700 text-red-900 text-sm px-3 py-2 rounded-lg mb-3">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-base font-semibold mb-1">
              Artwork Title *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Velvet Library Study"
              className="w-full border-b-2 border-stone-900 bg-transparent py-1.5 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-base font-semibold mb-1">
              Creator Name *
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g., @julianne"
              className="w-full border-b-2 border-stone-900 bg-transparent py-1.5 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-base font-semibold mb-1">
              Aesthetic Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-stone-900 rounded-full px-3 py-1.5 bg-white"
            >
              <option value="Dark Academia">Dark Academia</option>
              <option value="Minimalist">Minimalist</option>
              <option value="Maximalist">Maximalist</option>
              <option value="Retro">Retro</option>
            </select>
          </div>

          <div>
            <label className="block text-base font-semibold mb-1">
              Cover Image URL (optional)
            </label>
            <input
              type="url"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="https://..."
              className="w-full border-b-2 border-stone-900 bg-transparent py-1.5 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="border border-stone-900 rounded-full px-5 py-1.5 text-stone-900 hover:bg-stone-200 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-stone-900 text-white rounded-full px-6 py-1.5 font-semibold hover:bg-stone-800 cursor-pointer"
            >
              Publish
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}