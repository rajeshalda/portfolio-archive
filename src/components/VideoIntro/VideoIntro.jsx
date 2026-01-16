import { motion } from 'framer-motion';
import { useState } from 'react';

const VideoIntro = () => {
  const [isPlaying, setIsPlaying] = useState(false);

  const videos = [
    {
      id: 1,
      title: 'Welcome & Introduction',
      description: 'Get to know me and my journey in IT',
      thumbnail: '/images/video-thumb-1.jpg',
      videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID_1',
      duration: '2:30',
      icon: '👋'
    },
    {
      id: 2,
      title: 'Azure Cloud Projects',
      description: 'Walkthrough of my cloud infrastructure work',
      thumbnail: '/images/video-thumb-2.jpg',
      videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID_2',
      duration: '5:15',
      icon: '☁️'
    },
    {
      id: 3,
      title: 'Networking Deep Dive',
      description: 'CCNA projects and network configurations',
      thumbnail: '/images/video-thumb-3.jpg',
      videoUrl: 'https://www.youtube.com/embed/YOUR_VIDEO_ID_3',
      duration: '4:45',
      icon: '🌐'
    }
  ];

  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-white/5 to-transparent">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Video Introduction</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Watch my project walkthroughs and technical demonstrations
          </p>
        </motion.div>

        {/* Main Featured Video */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="glass-effect rounded-2xl overflow-hidden">
            {activeVideo ? (
              <div className="relative" style={{ paddingBottom: '56.25%' }}>
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src={activeVideo.videoUrl}
                  title={activeVideo.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="relative aspect-video bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
                <div className="text-center p-12">
                  <div className="text-8xl mb-6">🎥</div>
                  <h3 className="text-2xl font-bold text-white mb-4">Video Placeholder</h3>
                  <p className="text-gray-400 mb-6">
                    Upload your introduction videos to YouTube or Vimeo,<br />
                    then update the video URLs in <code className="text-innovative-purple">VideoIntro.jsx</code>
                  </p>
                  <p className="text-sm text-gray-500">
                    Click any video card below to load it here
                  </p>
                </div>
              </div>
            )}

            {/* Video Info */}
            {activeVideo && (
              <div className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">{activeVideo.title}</h3>
                    <p className="text-gray-400">{activeVideo.description}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setActiveVideo(null)}
                    className="px-4 py-2 glass-effect rounded-lg text-white text-sm"
                  >
                    Close
                  </motion.button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Video Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              onClick={() => setActiveVideo(video)}
              className="glass-effect rounded-xl overflow-hidden cursor-pointer group"
            >
              {/* Thumbnail */}
              <div className="relative aspect-video bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center overflow-hidden">
                <div className="text-6xl">{video.icon}</div>

                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <motion.div
                    whileHover={{ scale: 1.2 }}
                    className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z" />
                    </svg>
                  </motion.div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/70 rounded text-xs text-white font-semibold">
                  {video.duration}
                </div>
              </div>

              {/* Video Info */}
              <div className="p-4">
                <h4 className="font-bold text-white mb-2 group-hover:text-innovative-purple transition-colors">
                  {video.title}
                </h4>
                <p className="text-sm text-gray-400 line-clamp-2">{video.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <p className="text-sm text-gray-500 mb-4">
            Want to see more? Check out my YouTube channel
          </p>
          <motion.a
            href="https://youtube.com/@your-channel"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-full text-white font-semibold transition-colors"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Subscribe on YouTube
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoIntro;
