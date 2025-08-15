import React from "react";
import { useNavigate } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { User } from "lucide-react";

const VideoCard = ({ video }) => {
  const navigate = useNavigate();

  const handleVideoClick = () => {
    navigate(`/watch/${video.id}`);
  };

  const handleChannelClick = (e) => {
    e.stopPropagation();
    navigate(`/channel/${video.channelName.toLowerCase().replace(/\s+/g, '')}`);
  };

  return (
    <div 
      className="cursor-pointer group hover:scale-[1.02] transition-transform duration-200"
      onClick={handleVideoClick}
    >
      <div className="relative mb-3">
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
      
      <div className="flex space-x-3">
        <Avatar 
          className="h-9 w-9 cursor-pointer hover:scale-110 transition-transform"
          onClick={handleChannelClick}
        >
          <AvatarImage src={video.channelAvatar} />
          <AvatarFallback className="bg-gray-700 text-white">
            <User className="h-4 w-4" />
          </AvatarFallback>
        </Avatar>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white text-sm leading-5 mb-1 line-clamp-2 group-hover:text-gray-300 transition-colors">
            {video.title}
          </h3>
          <p 
            className="text-gray-400 text-xs hover:text-gray-300 cursor-pointer transition-colors"
            onClick={handleChannelClick}
          >
            {video.channelName}
          </p>
          <p className="text-gray-400 text-xs">
            {video.views} views • {video.uploadedAt}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;