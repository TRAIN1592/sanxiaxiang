import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, BookOpen, Presentation } from 'lucide-react';
import { getModuleById } from '@/data/modules';
import VideoPlayer from '@/components/VideoPlayer';
import { useState } from 'react';

export default function ModulePage() {
  const location = useLocation();
  // 从路径中提取模块ID，例如 /qinqiang -> qinqiang
  const moduleId = location.pathname.slice(1);
  const module = getModuleById(moduleId);
  const [activeTab, setActiveTab] = useState<'intro' | 'video' | 'ppt'>('intro');

  if (!module) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-paper-cream">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-ink-black mb-4">模块未找到</h1>
          <Link to="/" className="btn-primary">返回首页</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper-cream">
      {/* 模块头部 */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden bg-ink-black">
        <img
          src={module.coverImage}
          alt={module.name}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-black via-ink-black/50 to-transparent" />
        
        <div className="absolute inset-0 container mx-auto px-4 flex flex-col justify-end pb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-paper-white/70 hover:text-paper-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>返回首页</span>
            </Link>
            <h1 className="font-display text-4xl md:text-6xl font-bold text-paper-white mb-4">
              {module.name}
            </h1>
            <p className="text-paper-white/70 max-w-2xl text-lg">
              {module.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Tab 导航 */}
      <section className="sticky top-0 z-40 bg-paper-white border-b border-china-gold/20 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            {[
              { key: 'intro' as const, icon: BookOpen, label: '文字介绍' },
              { key: 'video' as const, icon: Play, label: '视频展示' },
              { key: 'ppt' as const, icon: Presentation, label: 'PPT演示' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex items-center gap-2 px-6 py-4 font-medium transition-all border-b-2 ${
                  activeTab === tab.key
                    ? 'text-china-red border-china-red'
                    : 'text-ink-black/60 border-transparent hover:text-ink-black hover:border-china-gold/30'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 内容区域 */}
      <section className="py-12 px-4">
        <div className="container mx-auto max-w-5xl">
          {/* 文字介绍 */}
          {activeTab === 'intro' && (
            <div className="space-y-12">
              {module.sections.map((section, index) => (
                <motion.div
                  key={section.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <h2 className="section-title mb-6">{section.title}</h2>
                  <div className="grid md:grid-cols-[2fr_1fr] gap-8">
                    <div className="space-y-4">
                      <p className="text-ink-black/80 leading-relaxed text-lg">
                        {section.content}
                      </p>
                    </div>
                    {section.image && (
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="rounded-xl overflow-hidden shadow-lg"
                      >
                        <img
                          src={section.image}
                          alt={section.title}
                          className="w-full h-full object-cover aspect-square"
                        />
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* 视频展示 */}
          {activeTab === 'video' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <h2 className="section-title mb-8">调研视频</h2>
              <div className="grid gap-8">
                {module.videos.map((video, index) => (
                  <div key={index}>
                    <VideoPlayer
                      src={video.src}
                      title={video.title}
                      poster={video.poster}
                    />
                    <p className="mt-3 text-ink-black/60 text-sm">{video.title}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* PPT演示 */}
          {activeTab === 'ppt' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <h2 className="section-title mb-8">调研PPT</h2>
              
              {/* PPT 幻灯片列表 */}
              <div className="grid md:grid-cols-3 gap-6">
                {module.ppt.map((slide, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                    className="bg-paper-white rounded-xl overflow-hidden shadow-lg border border-china-gold/20 card-hover"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-ink-black/10">
                      {slide.image && (
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="p-4">
                      <h3 className="font-display font-bold text-ink-black mb-2">{slide.title}</h3>
                      <p className="text-ink-black/60 text-sm line-clamp-2">{slide.content}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-xs text-ink-black/40">幻灯片 {index + 1} / {module.ppt.length}</span>
                        <button className="text-china-red text-sm font-medium hover:underline">
                          查看详情
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-ink-black text-paper-white/60 text-center mt-12">
        <div className="container mx-auto">
          <p className="text-sm">
            © 2024 三下乡·非遗文化行实践团队 | 用心记录，传承文化
          </p>
        </div>
      </footer>
    </div>
  );
}
