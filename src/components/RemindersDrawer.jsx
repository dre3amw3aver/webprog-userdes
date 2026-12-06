import { Bell, X, Check } from "lucide-react";

export default function RemindersDrawer({ isOpen, onClose, reminders, onCompleteReminder }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-end">
      <div className="bg-[#fbf6e9] border-l border-stone-900 w-full max-w-sm h-full p-6 flex flex-col justify-between shadow-2xl">
        <div>
          <div className="flex items-center justify-between border-b border-stone-900 pb-3 mb-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Bell size={20} /> Reminders & Notifications
            </h3>
            <button onClick={onClose} className="cursor-pointer">
              <X size={22} />
            </button>
          </div>

          {reminders.length === 0 ? (
            <p className="text-stone-600 italic">All reminders completed!</p>
          ) : (
            <div className="space-y-3">
              {reminders.map((rem) => (
                <div
                  key={rem.id}
                  className="bg-white border border-stone-900 rounded-xl p-4 shadow-sm"
                >
                  <span className="inline-block bg-amber-300 text-stone-900 text-xs font-bold px-2.5 py-0.5 rounded-full mb-1">
                    {rem.due}
                  </span>
                  <h4 className="font-bold text-lg">{rem.title}</h4>
                  <p className="text-sm text-stone-600 mb-3">{rem.note}</p>
                  <button
                    onClick={() => onCompleteReminder(rem.id)}
                    className="inline-flex items-center gap-1 text-xs font-bold bg-stone-900 text-white px-3 py-1 rounded-full hover:bg-stone-700 cursor-pointer"
                  >
                    <Check size={14} /> Mark Done
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          onClick={onClose}
          className="w-full bg-stone-900 text-white rounded-full py-2 font-semibold cursor-pointer"
        >
          Close Drawer
        </button>
      </div>
    </div>
  );
}