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

      {/* Main Editor Body */}
      <div className="flex-1 flex">
        {/* Left Vertical Tool Sidebar */}
        <aside className="bg-[#2c1d18] text-white w-20 sm:w-24 py-6 flex flex-col items-center gap-6 shrink-0">
          <button
            onClick={onBack}
            className="flex flex-col items-center gap-1 text-xs hover:text-amber-300 cursor-pointer"
          >
            <LayoutGrid size={22} />
            <span>Templates</span>
          </button>
          <button
            onClick={() => addCanvasElement("Elements")}
            className="flex flex-col items-center gap-1 text-xs hover:text-amber-300 cursor-pointer"
          >
            <Shapes size={22} />
            <span>Elements</span>
          </button>
          <button
            onClick={() => addCanvasElement("Text")}
            className="flex flex-col items-center gap-1 text-xs hover:text-amber-300 cursor-pointer"
          >
            <Type size={22} />
            <span>Text</span>
          </button>
          <button
            onClick={() => addCanvasElement("Gallery")}
            className="flex flex-col items-center gap-1 text-xs hover:text-amber-300 cursor-pointer"
          >
            <Images size={22} />
            <span>Gallery</span>
          </button>
          <button
            onClick={() => addCanvasElement("Tools")}
            className="flex flex-col items-center gap-1 text-xs hover:text-amber-300 cursor-pointer"
          >
            <Wrench size={22} />
            <span>Tools</span>
          </button>
          <button
            onClick={onBack}
            className="flex flex-col items-center gap-1 text-xs hover:text-amber-300 cursor-pointer"
          >
            <Package size={22} />
            <span>Resources</span>
          </button>
        </aside>

        {/* Center Artboard Canvas */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 overflow-auto">
          <div
            style={{ transform: `scale(${zoom / 100})` }}
            className="bg-white border-2 border-stone-900 shadow-xl w-full max-w-3xl min-h-[460px] p-8 flex flex-col items-center justify-center transition-transform"
          >
            {canvasItems.length === 0 ? (
              <button
                onClick={() => addCanvasElement("Text")}
                className="text-center text-stone-400 hover:text-stone-700 transition cursor-pointer"
              >
                <PlusSquare size={48} className="mx-auto mb-2 stroke-1" />
                <span className="text-2xl">Edit Here ({templateType} Canvas)</span>
                <p className="text-sm mt-1">Click here or use the left tools to add elements</p>
              </button>
            ) : (
              <div className="w-full space-y-4">
                <div className="border-b border-stone-300 pb-2 flex justify-between items-center">
                  <span className="text-xs uppercase tracking-widest text-stone-500">
                    {templateType} Layout
                  </span>
                  <button
                    onClick={() => setCanvasItems([])}
                    className="text-xs text-red-600 underline cursor-pointer"
                  >
                    Clear Canvas
                  </button>
                </div>
                {canvasItems.map((el) => (
                  <div
                    key={el.id}
                    contentEditable
                    suppressContentEditableWarning
                    className="border border-dashed border-stone-900 rounded-xl p-4 text-xl bg-amber-50/40 focus:outline-none"
                  >
                    {el.content}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Bottom Page & Zoom Controls */}
          <div className="flex items-center gap-4 mt-5">
            <span className="bg-[#2c1d18] text-white text-sm px-4 py-1 rounded-full">
              Page 1
            </span>
            <input
              type="range"
              min="70"
              max="120"
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="w-36 accent-stone-900"
            />
            <span className="text-sm font-semibold">{zoom}%</span>
            <button
              onClick={() => setZoom(100)}
              className="border border-stone-900 p-1.5 rounded hover:bg-stone-200 cursor-pointer"
              title="Reset Zoom"
            >
              <Maximize2 size={15} />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}