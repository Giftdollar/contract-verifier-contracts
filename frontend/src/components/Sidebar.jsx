import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { 
  Home, 
  TrendingUp, 
  Users, 
  Library, 
  History, 
  PlaySquare, 
  Clock, 
  ThumbsUp,
  Music,
  Gamepad2,
  Trophy,
  Lightbulb
} from "lucide-react";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const mainItems = [
    { icon: Home, label: "Home", path: "/" },
    { icon: TrendingUp, label: "Trending", path: "/trending" },
    { icon: Users, label: "Subscriptions", path: "/subscriptions" },
  ];

  const libraryItems = [
    { icon: Library, label: "Library", path: "/library" },
    { icon: History, label: "History", path: "/history" },
    { icon: PlaySquare, label: "Your videos", path: "/your-videos" },
    { icon: Clock, label: "Watch later", path: "/watch-later" },
    { icon: ThumbsUp, label: "Liked videos", path: "/liked" },
  ];

  const exploreItems = [
    { icon: Music, label: "Music", path: "/music" },
    { icon: Gamepad2, label: "Gaming", path: "/gaming" },
    { icon: Trophy, label: "Sports", path: "/sports" },
    { icon: Lightbulb, label: "Learning", path: "/learning" },
  ];

  const SidebarSection = ({ items, title }) => (
    <div className="space-y-1">
      {title && <h3 className="text-sm font-medium text-gray-400 px-3 py-2">{title}</h3>}
      {items.map((item) => (
        <Button
          key={item.path}
          variant="ghost"
          className={`w-full justify-start px-3 py-2 text-white hover:bg-gray-800 ${
            location.pathname === item.path ? "bg-gray-800" : ""
          }`}
          onClick={() => navigate(item.path)}
        >
          <item.icon className="h-5 w-5 mr-6" />
          {item.label}
        </Button>
      ))}
    </div>
  );

  return (
    <aside className="bg-black w-60 h-screen fixed left-0 top-16 overflow-y-auto border-r border-gray-800">
      <div className="p-3 space-y-4">
        <SidebarSection items={mainItems} />
        <Separator className="bg-gray-800" />
        <SidebarSection items={libraryItems} title="Library" />
        <Separator className="bg-gray-800" />
        <SidebarSection items={exploreItems} title="Explore" />
      </div>
    </aside>
  );
};

export default Sidebar;