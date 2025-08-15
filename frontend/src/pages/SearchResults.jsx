import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter } from "lucide-react";
import { Button } from "../components/ui/button";
import VideoCard from "../components/VideoCard";
import { mockVideos } from "../data/mockData";

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get("search_query") || "";
  const [filteredVideos, setFilteredVideos] = useState([]);

  useEffect(() => {
    if (searchQuery) {
      const filtered = mockVideos.filter(video =>
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.channelName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredVideos(filtered);
    } else {
      setFilteredVideos(mockVideos);
    }
  }, [searchQuery]);

  const filterButtons = [
    "All", "Videos", "Channels", "Playlists", "Live", "Recently uploaded", "Watched", "Upload date", "Type", "Duration", "Features", "Sort by"
  ];

  return (
    <div className="p-6 pt-20">
      {/* Filter Bar */}
      <div className="flex items-center space-x-3 mb-6 pb-4 border-b border-gray-800">
        <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
          <Filter className="h-4 w-4 mr-2" />
          Filters
        </Button>
        <div className="flex items-center space-x-2 overflow-x-auto">
          {filterButtons.map((filter, index) => (
            <Button
              key={filter}
              variant={index === 0 ? "secondary" : "ghost"}
              size="sm"
              className={`whitespace-nowrap ${
                index === 0 
                  ? "bg-white text-black hover:bg-gray-200" 
                  : "text-white hover:bg-gray-800"
              }`}
            >
              {filter}
            </Button>
          ))}
        </div>
      </div>

      {/* Search Results Header */}
      <div className="mb-6">
        <p className="text-gray-400 text-sm">
          About {filteredVideos.length} results for "{searchQuery}"
        </p>
      </div>

      {/* Results */}
      {filteredVideos.length > 0 ? (
        <div className="space-y-4">
          {filteredVideos.map((video) => (
            <div key={video.id} className="flex space-x-4 hover:bg-gray-900 p-2 rounded-lg cursor-pointer">
              <div className="relative w-80 flex-shrink-0">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full aspect-video object-cover rounded-lg bg-gray-800"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/320x180/1f2937/9ca3af?text=No+Image';
                  }}
                />
                <span className="absolute bottom-2 right-2 bg-black bg-opacity-80 text-white text-xs px-2 py-1 rounded">
                  {video.duration}
                </span>
              </div>
              
              <div className="flex-1 space-y-2">
                <h3 className="text-white text-lg font-medium leading-6 line-clamp-2 hover:text-gray-300">
                  {video.title}
                </h3>
                
                <div className="flex items-center space-x-2 text-gray-400 text-sm">
                  <span>{video.views} views</span>
                  <span>•</span>
                  <span>{video.uploadedAt}</span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <img
                    src={video.channelAvatar}
                    alt={video.channelName}
                    className="w-6 h-6 rounded-full"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/24x24/374151/9ca3af?text=' + video.channelName[0];
                    }}
                  />
                  <span className="text-gray-400 text-sm hover:text-gray-300">
                    {video.channelName}
                  </span>
                </div>
                
                <p className="text-gray-400 text-sm line-clamp-2 leading-5">
                  {video.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-gray-400 text-lg mb-2">No results found</p>
          <p className="text-gray-500 text-sm">
            Try different keywords or remove search filters
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;