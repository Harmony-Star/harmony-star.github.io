import { motion } from 'framer-motion';

/**
 * 服务卡片组件
 * @param {string} icon - SVG图标
 * @param {string} title - 服务标题
 * @param {string} description - 服务描述
 * @param {number} index - 卡片索引，用于延迟动画
 */
function ServiceCard({ icon, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className="card-glow group relative bg-gradient-to-br from-gray-900/80 to-gray-800/50 border border-gray-700/50 rounded-2xl p-6 md:p-8 hover:border-harmony-blue/50 hover:shadow-xl hover:shadow-harmony-blue/10 transition-all duration-500 cursor-default"
    >
      {/* 图标 */}
      <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-harmony-blue/20 to-harmony-cyan/10 flex items-center justify-center mb-5 group-hover:from-harmony-blue/30 group-hover:to-harmony-cyan/20 transition-all duration-500">
        <span className="text-2xl md:text-3xl">{icon}</span>
      </div>

      {/* 标题 */}
      <h3 className="text-lg md:text-xl font-bold text-white mb-3 group-hover:text-harmony-cyan transition-all duration-300">
        {title}
      </h3>

      {/* 描述 */}
      <p className="text-gray-400 text-sm md:text-base leading-relaxed">
        {description}
      </p>

      {/* 右上角装饰 */}
      <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-harmony-blue/20 rounded-tr-lg group-hover:border-harmony-cyan/40 transition-colors duration-500" />
    </motion.div>
  );
}

/**
 * Services 服务能力组件
 * 展示核心服务板块，卡片布局 + hover动效 + 渐入动画
 */
function Services() {
  const services = [
    {
      icon: '📱',
      title: '鸿蒙应用开发',
      description: '基于ArkTS与ArkUI框架，为企业打造高性能、跨设备的鸿蒙原生应用，实现一次开发多端部署的全场景体验。',
    },
    {
      icon: '🔧',
      title: '系统适配服务',
      description: '提供从Android到鸿蒙的系统迁移与适配服务，确保应用在鸿蒙生态中流畅运行，无缝对接鸿蒙系统能力。',
    },
    {
      icon: '📚',
      title: '技术培训赋能',
      description: '面向企业和开发者提供系统化的鸿蒙技术培训课程，涵盖ArkTS开发、分布式技术、元服务等核心领域。',
    },
    {
      icon: '✅',
      title: '生态认证咨询',
      description: '协助企业完成鸿蒙生态认证流程，提供从准备到通过的全程咨询指导，加速应用上架与生态合规。',
    },
    {
      icon: '🎯',
      title: '解决方案定制',
      description: '针对不同行业场景，定制鸿蒙专属解决方案，覆盖智能家居、智慧办公、车机互联等全场景业务需求。',
    },
    {
      icon: '🛡️',
      title: '运维保障支持',
      description: '提供7×24小时技术运维支持，包含性能监控、故障排查、版本迭代等全生命周期保障服务。',
    },
  ];

  return (
    <section id="services" className="relative py-20 md:py-32 overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-harmony-blue/30 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-harmony-blue/30 to-transparent" />
      </div>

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
            Services
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            服务<span className="gradient-text">能力</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            全方位鸿蒙技术服务，覆盖从开发到运维的完整链路
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-harmony-blue to-harmony-cyan mx-auto rounded-full mt-6" />
        </motion.div>

        {/* 服务卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <ServiceCard
              key={service.title}
              icon={service.icon}
              title={service.title}
              description={service.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
