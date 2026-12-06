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