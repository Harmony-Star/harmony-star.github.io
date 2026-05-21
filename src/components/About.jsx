import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import useCountUp from '../hooks/useCountUp';

/**
 * 数据统计卡片组件
 * 使用 useCountUp 实现数字滚动动画
 */
function StatCard({ icon, value, suffix, label, delay }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { count, start } = useCountUp(value, 2000);

  useEffect(() => {
    if (isInView) {
      start();
    }
  }, [isInView, start]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay }}
      className="text-center p-6 md:p-8"
    >
      <div className="text-3xl md:text-4xl mb-4">{icon}</div>
      <div className="text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-2">
        {count}
        <span className="text-harmony-gold">{suffix}</span>
      </div>
      <div className="text-gray-400 text-sm md:text-base">{label}</div>
    </motion.div>
  );
}

/**
 * 图片展示卡片组件
 * 用于展示公司场景、宿舍环境、师资力量等
 * 图片路径统一配置，方便替换
 *
 * 【替换图片方法】
 * 将新图片放入 public/images/ 目录，然后修改下方 showcase 数组中的 src 路径即可
 * 推荐图片尺寸：800x600，格式 JPG/PNG/WebP
 */
function ShowcaseCard({ src, title, description, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-2xl border border-gray-700/30 hover:border-harmony-blue/40 transition-all duration-500"
    >
      {/* 图片区域 */}
      <div className="relative w-full aspect-[4/3] bg-gray-800 overflow-hidden">
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />
        {/* 图片底部渐变遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        {/* 文字叠加 */}
        <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
          <h4 className="text-white font-bold text-base md:text-lg mb-1">{title}</h4>
          <p className="text-gray-300 text-xs md:text-sm leading-relaxed">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * About 关于我们组件
 * - 机构介绍
 * - 核心数据展示（数字滚动动画）
 * - 图片展示区（公司场景、宿舍环境、师资力量）
 */
function About() {
  const stats = [
    { icon: '🏢', value: 500, suffix: '+', label: '服务企业' },
    { icon: '👨‍💻', value: 120, suffix: '+', label: '技术专家' },
    { icon: '💡', value: 80, suffix: '+', label: '解决方案' },
    { icon: '🏆', value: 50, suffix: '+', label: '成功案例' },
  ];

  // ============================================================
  // 【图片替换区】修改此处即可更换展示图片
  // 将新图片放入 public/images/ 目录，修改下方 src 为新路径
  // 推荐尺寸 800x600，格式 JPG/PNG/WebP
  // ============================================================
  const showcase = [
    {
      src: './images/company-scene.jpg',
      title: '公司场景',
      description: '现代化办公环境，配备专业开发设备与鸿蒙实验室',
    },
    {
      src: './images/dormitory.jpg',
      title: '宿舍环境',
      description: '舒适整洁的学员宿舍，拎包入住，专注学习',
    },
    {
      src: './images/teachers.jpg',
      title: '师资力量',
      description: '鸿蒙认证技术专家，多年一线开发与教学经验',
    },
  ];

  return (
    <section id="about" className="relative py-20 md:py-32 glow-bg">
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
            About Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            关于<span className="gradient-text">我们</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-harmony-blue to-harmony-cyan mx-auto rounded-full" />
        </motion.div>

        {/* 介绍文字 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto text-center mb-20"
        >
          <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6">
            鸿蒙技术服务中心是国内领先的鸿蒙生态技术服务机构，致力于为企业和开发者提供全方位的鸿蒙技术解决方案。
            我们拥有一支由资深鸿蒙技术专家组成的核心团队，在鸿蒙应用开发、系统适配、技术培训、生态认证等领域积累了丰富的实战经验。
          </p>
          <p className="text-gray-400 text-base md:text-lg leading-relaxed">
            作为鸿蒙生态的深度参与者，我们始终坚持技术驱动、服务至上的理念，
            帮助企业快速融入鸿蒙生态，实现业务的智能化升级与全场景协同。
          </p>
        </motion.div>

        {/* 核心数据 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-24">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
              delay={index * 0.15}
            />
          ))}
        </div>

        {/* 图片展示区 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
              实力<span className="gradient-text">展示</span>
            </h3>
            <p className="text-gray-400 text-sm md:text-base">专业环境 · 优秀团队 · 值得信赖</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {showcase.map((item, index) => (
              <ShowcaseCard
                key={item.title}
                src={item.src}
                title={item.title}
                description={item.description}
                index={index}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
