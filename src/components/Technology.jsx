import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * 技术标签组件
 */
function TechTag({ label }) {
  return (
    <span className="inline-block px-3 py-1 text-xs font-medium rounded-full bg-harmony-blue/10 border border-harmony-blue/20 text-harmony-cyan mr-2 mb-2">
      {label}
    </span>
  );
}

/**
 * 技术详情卡片
 */
function TechDetailCard({ item, isActive, onClick }) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      className={`relative p-5 md:p-6 rounded-xl cursor-pointer transition-all duration-500 border ${
        isActive
          ? 'bg-gradient-to-br from-harmony-blue/20 to-harmony-cyan/5 border-harmony-blue/50 shadow-lg shadow-harmony-blue/10'
          : 'bg-gray-900/50 border-gray-700/30 hover:border-gray-600/50'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className={`text-2xl md:text-3xl flex-shrink-0 ${isActive ? 'scale-110' : ''} transition-transform duration-300`}>
          {item.icon}
        </div>
        <div className="flex-1 min-w-0">
          <h4 className={`text-base md:text-lg font-bold mb-1 ${isActive ? 'text-white' : 'text-gray-300'}`}>
            {item.title}
          </h4>
          <p className={`text-sm leading-relaxed ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
            {item.brief}
          </p>
        </div>
      </div>
      {/* 活跃指示条 */}
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute left-0 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-harmony-blue to-harmony-cyan"
        />
      )}
    </motion.div>
  );
}

/**
 * Technology 技术实力组件
 * - 鸿蒙技术栈展示
 * - 动态切换效果
 * - 能力矩阵可视化
 */
function Technology() {
  const [activeIndex, setActiveIndex] = useState(0);

  const techItems = [
    {
      icon: '⚡',
      title: 'ArkTS 开发语言',
      brief: '鸿蒙生态首选开发语言，基于TypeScript扩展',
      detail: 'ArkTS是鸿蒙生态的应用开发语言，在TypeScript基础上扩展了声明式UI、状态管理等能力。支持更简洁高效的开发范式，让开发者可以更专注于业务逻辑的实现。配合ArkCompiler方舟编译器，实现更高的运行效率。',
      tags: ['TypeScript', '声明式UI', 'ArkCompiler'],
    },
    {
      icon: '🎨',
      title: 'ArkUI 声明式框架',
      brief: '高性能声明式UI开发框架，一套代码多端部署',
      detail: 'ArkUI是鸿蒙的声明式UI开发框架，提供了丰富的组件库和动画能力。支持一次开发多端部署，自适应不同屏幕尺寸和交互方式。内置高效渲染引擎，确保应用在各种设备上都有流畅的表现。',
      tags: ['声明式范式', '多端适配', '组件化开发'],
    },
    {
      icon: '🔗',
      title: '分布式软总线',
      brief: '实现设备间的无缝发现与连接，构建超级终端',
      detail: '分布式软总线是鸿蒙的核心技术之一，通过统一的分布式通信框架，实现多设备间的自发现、自组网、自连接。开发者可以像使用本地设备一样调用远端能力，构建跨设备的超级终端体验。',
      tags: ['设备发现', '自组网', '超级终端'],
    },
    {
      icon: '🧩',
      title: '元服务',
      brief: '轻量化服务形态，即用即走免安装体验',
      detail: '元服务是鸿蒙生态的新型服务形态，基于服务卡片呈现，无需安装即可使用。支持免安装、一键直达、服务流转等特性，重新定义了用户与服务的交互方式，为开发者提供全新的流量入口。',
      tags: ['服务卡片', '免安装', '即用即走'],
    },
    {
      icon: '☁️',
      title: '云端协同',
      brief: '端云一体化开发，数据与计算无缝协同',
      detail: '鸿蒙提供端云一体化开发能力，支持云端函数、云数据库、云存储等服务。开发者可以在同一个项目中同时开发端侧和云侧代码，实现数据的实时同步与计算的灵活分布，大幅降低全栈开发门槛。',
      tags: ['Serverless', '端云一体', '实时同步'],
    },
  ];

  const activeItem = techItems[activeIndex];

  return (
    <section id="technology" className="relative py-20 md:py-32 glow-bg">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 标题 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-harmony-cyan text-sm font-medium tracking-widest uppercase mb-4 block">
            Technology
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            技术<span className="gradient-text">实力</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            深度掌握鸿蒙核心技术栈，提供全场景技术支撑
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-harmony-blue to-harmony-cyan mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 md:gap-8">
          {/* 左侧技术列表 */}
          <div className="lg:col-span-2 space-y-3 md:space-y-4">
            {techItems.map((item, index) => (
              <TechDetailCard
                key={item.title}
                item={item}
                isActive={activeIndex === index}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>

          {/* 右侧技术详情 */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/40 border border-gray-700/30 rounded-2xl p-6 md:p-10 h-full min-h-[300px] flex flex-col justify-center"
              >
                {/* 图标与标题 */}
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-4xl md:text-5xl">{activeItem.icon}</span>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-white">
                    {activeItem.title}
                  </h3>
                </div>

                {/* 详细描述 */}
                <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-8">
                  {activeItem.detail}
                </p>

                {/* 技术标签 */}
                <div className="flex flex-wrap">
                  {activeItem.tags.map((tag) => (
                    <TechTag key={tag} label={tag} />
                  ))}
                </div>

                {/* 装饰角标 */}
                <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-harmony-blue/20 rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-harmony-cyan/20 rounded-bl-2xl" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 底部技术矩阵 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4"
        >
          {['HarmonyOS NEXT', 'ArkCompiler', 'DevEco Studio', 'HMS Core', 'OpenHarmony', 'HiLink'].map(
            (tech, idx) => (
              <motion.div
                key={tech}
                whileHover={{ scale: 1.05, borderColor: 'rgba(10, 89, 247, 0.5)' }}
                className="flex items-center justify-center p-4 rounded-xl bg-gray-900/50 border border-gray-700/30 text-gray-400 text-xs md:text-sm font-medium text-center hover:text-harmony-cyan transition-colors duration-300"
              >
                {tech}
              </motion.div>
            )
          )}
        </motion.div>
      </div>
    </section>
  );
}

export default Technology;
