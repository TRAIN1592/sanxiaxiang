import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface ModuleCardProps {
  title: string;
  description: string;
  image: string;
  path: string;
  index: number;
}

export default function ModuleCard({ title, description, image, path, index }: ModuleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <Link to={path} className="block h-full">
        <motion.div
          whileHover={{ y: -8, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group relative overflow-hidden rounded-xl bg-paper-cream border border-china-gold/30 hover:border-china-gold/60 transition-all shadow-lg hover:shadow-2xl h-full"
        >
          {/* 图片区域 */}
          <div className="aspect-[4/3] overflow-hidden">
            <motion.img
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
              src={image}
              alt={title}
              className="w-full h-full object-cover"
            />
            {/* 遮罩层 */}
            <div className="absolute inset-0 bg-gradient-to-t from-ink-black/80 via-ink-black/20 to-transparent" />
          </div>

          {/* 装饰边框 */}
          <div className="absolute inset-0 border-2 border-china-gold/0 group-hover:border-china-gold/40 transition-all rounded-xl pointer-events-none" />

          {/* 内容区域 */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h3 className="text-xl font-display text-paper-white mb-1.5 group-hover:text-china-gold transition-colors">
                  {title}
                </h3>
                <p className="text-paper-white/80 text-sm line-clamp-2">
                  {description}
                </p>
              </div>
              <motion.div
                initial={{ x: 0, opacity: 0 }}
                whileHover={{ x: 5, opacity: 1 }}
                className="flex-shrink-0 w-9 h-9 rounded-full bg-china-red flex items-center justify-center group-hover:bg-china-gold transition-colors"
              >
                <ArrowRight className="w-4 h-4 text-paper-white" />
              </motion.div>
            </div>
          </div>

          {/* 角标装饰 */}
          <div className="absolute top-3 right-3 w-6 h-6 rotate-45 border border-china-gold/30 group-hover:border-china-gold/60 transition-colors" />
        </motion.div>
      </Link>
    </motion.div>
  );
}
