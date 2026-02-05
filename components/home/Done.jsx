"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiPlay, FiExternalLink } from "react-icons/fi";

const API_KEY = "AIzaSyD3XIE_ma3OxA8T9eOLzYwWGt5Kxyu7KVo";
const CHANNEL_ID = "UCy4T6HGV6M0AN1fQfAcp0DA";

export default function VideoLibrary() {
  const [videos, setVideos] = useState([]);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchVideos() {
      try {
        const response = await fetch(
          `https://www.googleapis.com/youtube/v3/search?key=${API_KEY}&channelId=${CHANNEL_ID}&part=snippet,id&order=date&maxResults=10`
        );
        const data = await response.json();
        const videoItems = data.items?.map((item) => ({
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails.medium.url,
        })) || [];
        setVideos(videoItems);
        if (videoItems.length > 0) {
          setSelectedVideo(videoItems[0].id);
        }
      } catch (error) {
        console.error("Error fetching YouTube videos:", error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchVideos();
  }, []);

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-red-500/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-purple-500/5 rounded-full blur-[80px]" />
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Vidéo<span className="bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">thèque</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Découvrez nos activités, événements et expertises à travers notre chaîne YouTube
          </p>
        </motion.div>

        {/* Main Video Player */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="relative mb-8"
        >
          {/* Glass container */}
          <div className="relative p-3 rounded-3xl bg-white/[0.03] backdrop-blur-sm border border-white/10">
            {selectedVideo ? (
              <div
                className="relative overflow-hidden rounded-2xl shadow-2xl"
                style={{ paddingBottom: "56.25%", height: 0 }}
              >
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo}?rel=0`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute top-0 left-0 w-full h-full"
                  title="YouTube video player"
                />
              </div>
            ) : (
              <div
                className="relative rounded-2xl bg-gray-900/50"
                style={{ paddingBottom: "56.25%", height: 0 }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  {isLoading ? (
                    <div className="w-12 h-12 border-4 border-red-500/30 border-t-red-500 rounded-full animate-spin" />
                  ) : (
                    <p className="text-gray-500">Aucune vidéo disponible</p>
                  )}
                </div>
              </div>
            )}

            {/* Decorative glow */}
            <div className="absolute -inset-1 bg-gradient-to-r from-red-500/20 via-transparent to-red-500/20 rounded-3xl blur-xl -z-10" />
          </div>
        </motion.div>

        {/* Video Thumbnails Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-10"
        >
          {videos?.map((video, index) => (
            <motion.div
              key={video.id || index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03, y: -4 }}
              className={`relative cursor-pointer rounded-2xl overflow-hidden group ${selectedVideo === video.id
                  ? "ring-2 ring-red-500 ring-offset-2 ring-offset-black"
                  : ""
                }`}
              onClick={() => setSelectedVideo(video.id)}
            >
              {/* Thumbnail */}
              <div className="relative aspect-video">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-300 ${selectedVideo === video.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`} />

                {/* Play Icon */}
                <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${selectedVideo === video.id ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}>
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${selectedVideo === video.id
                      ? 'bg-red-500'
                      : 'bg-white/20 backdrop-blur-sm group-hover:bg-red-500/80'
                    }`}>
                    <FiPlay className="w-5 h-5 text-white ml-0.5" />
                  </div>
                </div>

                {/* Selected indicator */}
                {selectedVideo === video.id && (
                  <div className="absolute top-2 right-2 px-2 py-1 bg-red-500 text-white text-xs font-semibold rounded-md">
                    En cours
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href={`https://www.youtube.com/channel/${CHANNEL_ID}`} target="_blank">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-2xl shadow-xl shadow-red-500/25 hover:shadow-red-500/40 transition-all duration-300"
            >
              <FiExternalLink className="w-5 h-5" />
              <span>Voir plus de vidéos sur YouTube</span>
            </motion.button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
