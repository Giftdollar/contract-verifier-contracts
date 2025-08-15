import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Bell, CheckCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import VideoCard from "../components/VideoCard";
import { mockVideos, mockChannels } from "../data/mockData";

const Channel = () => {
  const { channelId } = useParams();
  const [channel, setChannel] = useState(null);
  const [channelVideos, setChannelVideos] = useState([]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    // Find channel data
    const foundChannel = mockChannels.find(c => 
      c.id.toLowerCase() === channelId?.toLowerCase() ||
      c.name.toLowerCase().replace(/\s+/g, '') === channelId?.toLowerCase()
    );
    
    if (foundChannel) {
      setChannel(foundChannel);
      // Get videos from this channel
      const videos = mockVideos.filter(v => 
        v.channelName.toLowerCase().replace(/\s+/g, '') === channelId?.toLowerCase()
      );
      setChannelVideos(videos);
    } else {
      // Fallback: create channel from first video match
      const video = mockVideos.find(v => 
        v.channelName.toLowerCase().replace(/\s+/g, '') === channelId?.toLowerCase()
      );
      if (video) {
        setChannel({
          id: channelId,
          name: video.channelName,
          avatar: video.channelAvatar,
          subscribers: "2.5M",
          verified: true,
          banner: "https://picsum.photos/1280/360?random=3"
        });
        setChannelVideos([video]);
      }
    }
  }, [channelId]);

  if (!channel) {
    return (
      <div className="p-6 pt-20 text-white">
        <div className="animate-pulse">
          <div className="bg-gray-800 h-48 rounded-lg mb-4"></div>
          <div className="h-6 bg-gray-800 rounded mb-2"></div>
          <div className="h-4 bg-gray-800 rounded w-1/3"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16">
      {/* Channel Banner */}
      <div className="relative h-48 lg:h-64">
        <img
          src={channel.banner}
          alt={`${channel.name} banner`}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/1280x360/1f2937/9ca3af?text=Channel+Banner';
          }}
        />
      </div>

      {/* Channel Info */}
      <div className="px-6 py-6">
        <div className="flex items-start space-x-6">
          <img
            src={channel.avatar}
            alt={channel.name}
            className="w-20 h-20 lg:w-32 lg:h-32 rounded-full border-4 border-gray-800"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/128x128/374151/9ca3af?text=' + channel.name[0];
            }}
          />
          
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <h1 className="text-2xl lg:text-4xl font-bold text-white">
                {channel.name}
              </h1>
              {channel.verified && (
                <CheckCircle className="h-6 w-6 text-gray-400" />
              )}
            </div>
            
            <div className="flex items-center space-x-4 text-gray-400 text-sm mb-4">
              <span>@{channel.id}</span>
              <span>•</span>
              <span>{channel.subscribers} subscribers</span>
              <span>•</span>
              <span>{channelVideos.length} videos</span>
            </div>
            
            <p className="text-gray-300 text-sm mb-4 max-w-2xl">
              Welcome to the official {channel.name} channel! Here you'll find all the latest videos, music, and exclusive content.
            </p>
            
            <div className="flex items-center space-x-3">
              <Button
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
              
              <Button variant="secondary" className="bg-gray-800 text-white hover:bg-gray-700">
                Join
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Channel Content Tabs */}
      <div className="px-6">
        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="bg-transparent border-b border-gray-800 rounded-none h-auto p-0 mb-6">
            <TabsTrigger 
              value="videos" 
              className="bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              Videos
            </TabsTrigger>
            <TabsTrigger 
              value="shorts" 
              className="bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              Shorts
            </TabsTrigger>
            <TabsTrigger 
              value="live" 
              className="bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              Live
            </TabsTrigger>
            <TabsTrigger 
              value="playlists" 
              className="bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              Playlists
            </TabsTrigger>
            <TabsTrigger 
              value="community" 
              className="bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              Community
            </TabsTrigger>
            <TabsTrigger 
              value="about" 
              className="bg-transparent text-gray-400 data-[state=active]:text-white data-[state=active]:border-b-2 data-[state=active]:border-white rounded-none pb-3"
            >
              About
            </TabsTrigger>
          </TabsList>

          <TabsContent value="videos" className="mt-0">
            {channelVideos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {channelVideos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-gray-400 text-lg">No videos available</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="shorts" className="mt-0">
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No shorts available</p>
            </div>
          </TabsContent>

          <TabsContent value="live" className="mt-0">
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No live streams</p>
            </div>
          </TabsContent>

          <TabsContent value="playlists" className="mt-0">
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No playlists available</p>
            </div>
          </TabsContent>

          <TabsContent value="community" className="mt-0">
            <div className="text-center py-12">
              <p className="text-gray-400 text-lg">No community posts</p>
            </div>
          </TabsContent>

          <TabsContent value="about" className="mt-0">
            <div className="max-w-4xl space-y-6">
              <div>
                <h3 className="text-white font-medium mb-2">Description</h3>
                <p className="text-gray-300 text-sm leading-6">
                  Welcome to the official {channel.name} channel! Here you'll find all the latest videos, 
                  music, and exclusive content. Subscribe for regular updates and never miss a new release.
                </p>
              </div>
              
              <div>
                <h3 className="text-white font-medium mb-2">Details</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <p><span className="text-gray-400">Location:</span> Worldwide</p>
                  <p><span className="text-gray-400">Joined:</span> Jan 1, 2005</p>
                  <p><span className="text-gray-400">Views:</span> 10B+ total views</p>
                </div>
              </div>

              <div>
                <h3 className="text-white font-medium mb-2">Stats</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-gray-900 p-4 rounded-lg">
                    <p className="text-2xl font-bold text-white">{channel.subscribers}</p>
                    <p className="text-gray-400">subscribers</p>
                  </div>
                  <div className="bg-gray-900 p-4 rounded-lg">
                    <p className="text-2xl font-bold text-white">{channelVideos.length}</p>
                    <p className="text-gray-400">videos</p>
                  </div>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Channel;