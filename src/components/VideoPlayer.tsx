import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  title: string;
  poster?: string;
}

export default function VideoPlayer({ src, title, poster }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="relative rounded-xl overflow-hidden bg-ink-black shadow-2xl">
      {/* 视频标题 */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-ink-black/80 to-transparent p-4">
        <h3 className="text-paper-white font-serif text-lg">{title}</h3>
      </div>

      {/* 视频元素 */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="w-full aspect-video object-cover"
        onClick={togglePlay}
        onEnded={() => setIsPlaying(false)}
      />

      {/* 播放按钮覆盖层 */}
      {!isPlaying && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 flex items-center justify-center bg-ink-black/30 cursor-pointer"
          onClick={togglePlay}
        >
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-20 h-20 rounded-full bg-china-red/90 flex items-center justify-center shadow-lg"
          >
            <Play className="w-10 h-10 text-paper-white ml-1" />
          </motion.div>
        </motion.div>
      )}

      {/* 控制栏 */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-ink-black/80 to-transparent p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={togglePlay}
              className="w-10 h-10 rounded-full bg-paper-white/20 hover:bg-paper-white/30 flex items-center justify-center transition-colors"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 text-paper-white" />
              ) : (
                <Play className="w-5 h-5 text-paper-white ml-0.5" />
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleMute}
              className="w-10 h-10 rounded-full bg-paper-white/20 hover:bg-paper-white/30 flex items-center justify-center transition-colors"
            >
              {isMuted ? (
                <VolumeX className="w-5 h-5 text-paper-white" />
              ) : (
                <Volume2 className="w-5 h-5 text-paper-white" />
              )}
            </motion.button>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={toggleFullscreen}
            className="w-10 h-10 rounded-full bg-paper-white/20 hover:bg-paper-white/30 flex items-center justify-center transition-colors"
          >
            <Maximize className="w-5 h-5 text-paper-white" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
