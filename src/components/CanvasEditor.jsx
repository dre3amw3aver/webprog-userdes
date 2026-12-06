import { useState } from "react";
import {
  LayoutGrid,
  Shapes,
  Type,
  Images,
  Wrench,
  Package,
  PlusSquare,
  Maximize2,
  ArrowLeft,
  CheckCircle2
} from "lucide-react";

export default function CanvasEditor({ initialMode = "Portfolio", onBack, onPublishWork }) {
  const [templateType, setTemplateType] = useState(initialMode);
  const [pageTitle, setPageTitle] = useState("Untitled Page");
  const [zoom, setZoom] = useState(100);
  const [canvasItems, setCanvasItems] = useState([]);
  const [savedNotice, setSavedNotice] = useState(false);

  const addCanvasElement = (type) => {
    const labels = {
      Text: "Editorial Heading — Double-click or edit your bio",
      Elements: "★ Aesthetic Stamp Frame",
      Gallery: "🖼 Curated Artwork Placeholder"
    };
    setCanvasItems((prev) => [
      ...prev,
      { id: Date.now(), type, content: labels[type] || `${type} Block` }
    ]);
  };

  const handleSave = () => {
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handlePublishToGallery = () => {
    onPublishWork({
      id: Date.now(),
      category: templateType === "Resume" ? "Minimalist" : "Dark Academia",
      title: pageTitle || `My ${templateType} Showcase`,
      author: "Darna",
      image: "https://i.pinimg.com/736x/a9/35/64/a93564b15f6ec0e796ae36d9c61e9225.jpg",
      likes: 1
    });
  };

  return (
    <div className="min-h-screen bg-[#fbf6e9] text-stone-900 flex flex-col">
      {/* Top Dark Editor Bar */}
      <header className="bg-[#2c1d18] text-white py-2.5 px-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-2xl italic hover:opacity-80 cursor-pointer"
          >
            <ArrowLeft size={18} /> C
          </button>
          <div className="hidden sm:flex items-center gap-3 text-sm opacity-90">
            <span>File</span>
            <span>Edit</span>
            <span>View</span>
            <span>Arrange</span>
            <span>Extras</span>
            <span>Help</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={pageTitle}
            onChange={(e) => setPageTitle(e.target.value)}
            className="bg-transparent border-b border-stone-500 text-white font-bold text-center focus:outline-none w-40"
          />
          <span>—</span>
          <select
            value={templateType}
            onChange={(e) => setTemplateType(e.target.value)}
            className="bg-stone-700 text-white text-sm rounded px-2.5 py-1 focus:outline-none"
          >
            <option value="Portfolio">Portfolio</option>
            <option value="Resume">Resume</option>
            <option value="Pen">Pen</option>
            <option value="Image">Image</option>
            <option value="Video">Video</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          {savedNotice && (
            <span className="text-xs text-amber-300 flex items-center gap-1 mr-2">
              <CheckCircle2 size={14} /> Saved!
            </span>
          )}
          <button
            onClick={handleSave}
            className="border border-white text-white text-sm rounded-full px-4 py-1 hover:bg-white hover:text-stone-900 transition cursor-pointer"
          >
            Save
          </button>
          <button
            onClick={handlePublishToGallery}
            className="bg-amber-300 text-stone-900 text-sm font-bold rounded-full px-4 py-1 hover:bg-amber-200 transition cursor-pointer"
          >
            Share & Publish
          </button>
        </div>
      </header>