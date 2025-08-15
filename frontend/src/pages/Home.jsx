import React from "react";
import VideoCard from "../components/VideoCard";
import { mockVideos } from "../data/mockData";

const Home = () => {
  return (
    <div className="p-6 pt-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {mockVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
};

export default Home;