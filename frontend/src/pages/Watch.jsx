import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { ThumbsUp, ThumbsDown, Share, Download, MoreHorizontal, Bell } from "lucide-react";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Separator } from "../components/ui/separator";
import VideoCard from "../components/VideoCard";
import Comments from "../components/Comments";
import { mockVideos } from "../data/mockData";

const Watch = () => {
  const { videoId } = useParams();
  const [video, setVideo] = useState(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  useEffect(() => {
    const foundVideo = mockVideos.find(v => v.id === videoId);
    setVideo(foundVideo);
  }, [videoId]);

  if (!video) {
    return (
      <div className="p-6 pt-20 text-white">
        <div className="animate-pulse">
          <div className="bg-gray-800 aspect-video rounded-lg mb-4"></div>
          <div className="h-6 bg-gray-800 rounded mb-2"></div>
          <div className="h-4 bg-gray-800 rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  const relatedVideos = mockVideos.filter(v => v.id !== videoId).slice(0, 12);

  return (
    <div className="flex pt-20 min-h-screen">
      {/* Main Content */}
      <div className="flex-1 p-6">
        {/* Video Player */}
        <div className="mb-4">
          <div className="aspect-video bg-black rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=0&rel=0`}
              title={video.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>

        {/* Video Info */}
        <div className="mb-6">
          <h1 className="text-xl font-bold text-white mb-2 leading-6">
            {video.title}
          </h1>
          
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <span>{video.views} views</span>
              <span>•</span>
              <span>{video.uploadedAt}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="flex items-center bg-gray-800 rounded-full">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-white hover:bg-gray-700 rounded-l-full px-4"
                >
                  <ThumbsUp className="h-4 w-4 mr-2" />
                  {video.likes}
                </Button>
                <Separator orientation="vertical" className="h-6 bg-gray-600" />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-white hover:bg-gray-700 rounded-r-full px-4"
                >
                  <ThumbsDown className="h-4 w-4" />
                </Button>
              </div>
              
              <Button variant="secondary" size="sm" className="bg-gray-800 text-white hover:bg-gray-700">
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
              
              <Button variant="secondary" size="sm" className="bg-gray-800 text-white hover:bg-gray-700">
                <Download className="h-4 w-4 mr-2" />
                Download
              </Button>
              
              <Button variant="ghost" size="sm" className="text-white hover:bg-gray-800">
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Channel Info */}
          <div className="flex items-center justify-between bg-gray-900 p-4 rounded-lg">
            <div className="flex items-center space-x-3">
              <Avatar className="h-12 w-12">
                <AvatarImage src={video.channelAvatar} />
                <AvatarFallback className="bg-gray-700 text-white">
                  {video.channelName[0]}
                </AvatarFallback>
              </Avatar>
              <div>
                <h3 className="font-medium text-white">{video.channelName}</h3>
                <p className="text-gray-400 text-sm">2.5M subscribers</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant={isSubscribed ? "secondary" : "default"}
                size="sm"
                className={`${
                  isSubscribed 
                    ? "bg-gray-700 text-white hover:bg-gray-600" 
                    : "bg-red-600 text-white hover:bg-red-700"
                } font-medium px-6`}
                onClick={() => setIsSubscribed(!isSubscribed)}
              >
                <Bell className="h-4 w-4 mr-2" />
                {isSubscribed ? "Subscribed" : "Subscribe"}
              </Button>
            </div>
          </div>

          {/* Description */}
          <div className="mt-4 bg-gray-900 p-4 rounded-lg">
            <div className={`text-gray-300 text-sm ${showDescription ? '' : 'line-clamp-3'}`}>
              {video.description}
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white mt-2 p-0 h-auto"
              onClick={() => setShowDescription(!showDescription)}
            >
              {showDescription ? 'Show less' : 'Show more'}
            </Button>
          </div>
        </div>

        {/* Comments */}
        <Comments />
      </div>

      {/* Sidebar - Related Videos */}
      <div className="w-96 p-4 space-y-2">
        <h3 className="text-white font-medium mb-4">Up next</h3>
        {relatedVideos.map((relatedVideo) => (
          <div key={relatedVideo.id} className="flex space-x-2 p-2 hover:bg-gray-900 rounded-lg cursor-pointer">
            <div className="relative w-40">
              <img
                src={relatedVideo.thumbnail}
                alt={relatedVideo.title}
                className="w-full aspect-video object-cover rounded"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/160x90/1f2937/9ca3af?text=No+Image';
                }}
              />
              <span className="absolute bottom-1 right-1 bg-black bg-opacity-80 text-white text-xs px-1 py-0.5 rounded">
                {relatedVideo.duration}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white text-sm font-medium leading-4 mb-1 line-clamp-2">
                {relatedVideo.title}
              </h4>
              <p className="text-gray-400 text-xs">{relatedVideo.channelName}</p>
              <p className="text-gray-400 text-xs">
                {relatedVideo.views} views • {relatedVideo.uploadedAt}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Watch;