import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronDown, Users, MapPin, Calendar } from 'lucide-react';
import ModuleCard from '@/components/ModuleCard';
import { modules } from '@/data/modules';

const teamMembers = [
  { name: '张三', role: '队长', avatar: 'https://picsum.photos/seed/team1/200/200' },
  { name: '李四', role: '摄影', avatar: 'https://picsum.photos/seed/team2/200/200' },
  { name: '王五', role: '记录', avatar: 'https://picsum.photos/seed/team3/200/200' },
  { name: '赵六', role: '调研', avatar: 'https://picsum.photos/seed/team4/200/200' },
];

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-ink-black">
        {/* 背景装饰 */}
        <div className="absolute inset-0 bg-gradient-to-b from-china-red/20 via-ink-black to-ink-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-china-red/10 via-transparent to-transparent" />
        
        {/* 动态粒子装饰 */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-china-gold/30 rounded-full"
              style={{
                left: `${15 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        {/* 主内容 */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-display text-5xl md:text-7xl font-bold text-paper-white mb-6">
              三下乡<span className="text-china-red">·</span>非遗文化行
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-paper-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-8 font-sans"
          >
            探寻秦腔、皮影、剪纸等非物质文化遗产，用镜头记录传承，用文字讲述故事
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            <div className="flex items-center gap-2 text-paper-white/60 bg-paper-white/10 px-4 py-2 rounded-full">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">2024年暑期</span>
            </div>
            <div className="flex items-center gap-2 text-paper-white/60 bg-paper-white/10 px-4 py-2 rounded-full">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">陕西·甘肃</span>
            </div>
            <div className="flex items-center gap-2 text-paper-white/60 bg-paper-white/10 px-4 py-2 rounded-full">
              <Users className="w-4 h-4" />
              <span className="text-sm">实践团队</span>
            </div>
          </motion.div>

          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            onClick={() => {
              document.getElementById('modules')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary"
          >
            探索成果
          </motion.button>
        </div>

        {/* 滚动指示器 */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown className="w-8 h-8 text-paper-white/50" />
        </motion.div>
      </section>

      {/* 项目简介 */}
      <section className="py-20 px-4 bg-paper-cream">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title centered mx-auto">活动简介</h2>
            <p className="mt-6 text-ink-black/70 max-w-3xl mx-auto text-lg">
              本次三下乡活动，我们深入西北地区，走访秦腔剧团、皮影戏传承基地和剪纸工作坊，通过实地调研、访谈记录、影像拍摄等方式，全面了解非遗文化的传承现状，探索数字化保护与新媒体传播的新路径。
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: '🎭', title: '秦腔调研', desc: '走访3个秦腔剧团，采访5位传承人，录制经典唱段10余段' },
              { icon: '🎪', title: '皮影体验', desc: '学习皮影制作工艺，观看传统剧目表演，记录老艺人口述历史' },
              { icon: '✂️', title: '剪纸传承', desc: '拜访剪纸非遗传承人，参与剪纸教学，收集民间剪纸作品50余幅' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="bg-paper-white p-8 rounded-xl shadow-lg border border-china-gold/20 text-center card-hover"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-display text-xl font-bold text-ink-black mb-3">{item.title}</h3>
                <p className="text-ink-black/60">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 模块导航 */}
      <section id="modules" className="py-20 px-4 bg-paper-white">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title centered mx-auto">文化模块</h2>
            <p className="mt-6 text-ink-black/60 max-w-2xl mx-auto">
              点击卡片，深入了解我们调研的每一项非物质文化遗产
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {modules.map((module, index) => (
              <ModuleCard
                key={module.id}
                title={module.name}
                description={module.description}
                image={module.coverImage}
                path={`/${module.id}`}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 团队信息 */}
      <section className="py-20 px-4 bg-paper-cream">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="section-title centered mx-auto">实践团队</h2>
            <p className="mt-6 text-ink-black/60 max-w-2xl mx-auto">
              一群热爱传统文化的大学生，用脚步丈量大地，用镜头记录传承
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center group"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="w-24 h-24 md:w-32 md:h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-china-gold/30 group-hover:border-china-red transition-colors"
                >
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <h3 className="font-display text-lg font-bold text-ink-black">{member.name}</h3>
                <p className="text-ink-black/50 text-sm">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-ink-black text-paper-white/60 text-center">
        <div className="container mx-auto">
          <p className="text-sm">
            © 2024 三下乡·非遗文化行实践团队 | 用心记录，传承文化
          </p>
        </div>
      </footer>
    </div>
  );
}
