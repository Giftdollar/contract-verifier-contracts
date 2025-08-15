import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Menu, VideoIcon, Bell, User } from "lucide-react";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

const Header = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/results?search_query=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="bg-black border-b border-gray-800 px-4 py-2 flex items-center justify-between fixed top-0 w-full z-50">
      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
          <Menu className="h-6 w-6" />
        </Button>
        <div 
          className="flex items-center space-x-1 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <div className="bg-red-600 p-2 rounded">
            <VideoIcon className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold text-white">YouTube</span>
        </div>
      </div>

      <div className="flex-1 max-w-2xl mx-8">
        <form onSubmit={handleSearch} className="flex">
          <Input
            type="text"
            placeholder="Search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-gray-900 border-gray-700 text-white placeholder-gray-400 rounded-l-full border-r-0 focus:border-blue-500"
          />
          <Button 
            type="submit"
            className="bg-gray-800 hover:bg-gray-700 border border-gray-700 border-l-0 rounded-r-full px-6"
          >
            <Search className="h-5 w-5" />
          </Button>
        </form>
      </div>

      <div className="flex items-center space-x-4">
        <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
          <VideoIcon className="h-6 w-6" />
        </Button>
        <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
          <Bell className="h-6 w-6" />
        </Button>
        <Avatar className="h-8 w-8">
          <AvatarImage src="/placeholder-avatar.jpg" />
          <AvatarFallback className="bg-red-600 text-white">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};

export default Header;