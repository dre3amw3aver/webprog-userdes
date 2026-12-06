import { useState } from "react";
import { Plus, Palette, Sparkles, Check } from "lucide-react";
import Navbar from "./components/Navbar";
import AestheticCard from "./components/AestheticCard";
import SubmitWorkModal from "./components/SubmitWorkModal";
import RemindersDrawer from "./components/RemindersDrawer";
import { CURATED_WORKS, SUGGESTED_CURATORS, SITE_SKINS } from "./data/curatorData";

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [works, setWorks] = useState(CURATED_WORKS);
  const [likedIds, setLikedIds] = useState([]);
  const [bookmarkedIds, setBookmarkedIds] = useState([]);
  const [followedCurators, setFollowedCurators] = useState([]);
  const [activeSkin, setActiveSkin] = useState(SITE_SKINS[0]);
  const [showBanner, setShowBanner] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isRemindersOpen, setIsRemindersOpen] = useState(false);
  const [aboutSubTab, setAboutSubTab] = useState("ABOUT");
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

  const categories = ["All", "Dark Academia", "Minimalist", "Maximalist", "Retro"];