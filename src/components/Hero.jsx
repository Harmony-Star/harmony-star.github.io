import { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Hero 首屏组件
 * - 全屏深色渐变背景
 * - 动态粒子/光效
 * - 大标题 + 副标题
 * - 向下滚动指示
 */
function Hero() {
  // 生成随机粒子
  const particles = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      size: Math.random() * 4 + 1,
      duration: Math.random() * 10 + 8,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.5 + 0.2,
    }));
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0A0E27 0%, #0F172A 40%, #0A1A3A 70%, #0A0E27 100%)',
      }}
    >
      {/* 动态粒子层 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <div
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              bottom: '-10px',
              width: `${p.size}px`,
              height: `${p.size}px`,
              background: p.id % 3 === 0 ? '#0A59F7' : p.id % 3 === 1 ? '#00D4FF' : '#1A6DFF',
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              opacity: p.opacity,
            }}
          />
        ))}
      </div>

      {/* 光晕装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-harmony-blue/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-harmony-cyan/8 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-harmony-blue/5 rounded-full blur-3xl" />
      </div>

      {/* 网格装饰 */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* 主内容 */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        {/* 标签 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-6"
        >
          <span className="inline-flex items-center px-4 py-1.5 rounded-full border border-harmony-blue/30 bg-harmony-blue/10 text-harmony-cyan text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-harmony-cyan mr-2 animate-pulse" />
            HarmonyOS 生态服务
          </span>
        </motion.div>

        {/* 大标题 */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
        >
          <span className="text-white">鸿蒙技术</span>
          <br />
          <span className="gradient-text">服务中心</span>
        </motion.h1>

        {/* 副标题 */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-lg sm:text-xl md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto leading-relaxed"
        >
          鸿蒙生态技术赋能 · 全链路服务伙伴
        </motion.p>

        {/* 副描述 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-sm md:text-base text-gray-500 mb-12 max-w-2xl mx-auto"
        >
          专注鸿蒙生态技术服务，提供应用开发、系统适配、技术培训、生态认证等一站式解决方案
        </motion.p>

        {/* CTA 按钮组 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#services"
            className="px-8 py-3.5 bg-gradient-to-r from-harmony-blue to-harmony-blue-light rounded-lg text-white font-medium text-base hover:shadow-lg hover:shadow-harmony-blue/30 transform hover:-translate-y-0.5 transition-all duration-300"
          >
            探索服务
          </a>
          <a
            href="#about"
            className="px-8 py-3.5 border border-gray-600 rounded-lg text-gray-300 font-medium text-base hover:border-harmony-cyan hover:text-harmony-cyan transform hover:-translate-y-0.5 transition-all duration-300"
          >
            了解更多
          </a>
        </motion.div>
      </div>

      {/* 向下滚动指示 */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
      >
        <span className="text-gray-500 text-xs mb-2 tracking-widest">SCROLL</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-5 h-8 border-2 border-gray-500 rounded-full flex justify-center pt-1"
        >
          <div className="w-1 h-2 bg-harmony-cyan rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}

export default Hero;
