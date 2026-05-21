import { useMemo } from 'react';
import { motion } from 'framer-motion';

/**
 * Partners 合作伙伴组件
 * - Logo墙展示
 * - 滚动/轮播效果（CSS无限滚动动画）
 */
function Partners() {
  const partners = useMemo(() => [
    { name: '华为终端', abbr: 'HW' },
    { name: '润和软件', abbr: 'RH' },
    { name: '软通动力', abbr: 'IS' },
    { name: '中软国际', abbr: 'CS' },
    { name: '拓维信息', abbr: 'TW' },
    { name: '诚迈科技', abbr: 'CM' },
    { name: '中科创达', abbr: 'KD' },
    { name: '东方通', abbr: 'DT' },
    { name: '金山办公', abbr: 'WPS' },
    { name: '科大讯飞', abbr: 'XF' },
    { name: '用友网络', abbr: 'YY' },
    { name: '紫光展锐', abbr: 'ZG' },
  ], []);

  // 复制一份用于无缝滚动
  const doubledPartners = [...partners, ...partners];

  return (
    <section id="partners" className="relative py-20 md:py-32 overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-harmony-blue/30 to-transparent" />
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
            Partners
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            合作<span className="gradient-text">伙伴</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            携手行业领军企业，共建鸿蒙生态繁荣
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-harmony-blue to-harmony-cyan mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Logo 墙 - 无限滚动 */}
        <div className="relative">
          {/* 左右渐隐遮罩 */}
          <div className="absolute left-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-r from-harmony-dark to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-20 md:w-32 bg-gradient-to-l from-harmony-dark to-transparent z-10 pointer-events-none" />

          {/* 滚动容器 */}
          <div className="overflow-hidden">
            <motion.div
              animate={{ x: [0, -50 * partners.length] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 25,
                  ease: 'linear',
                },
              }}
              className="flex gap-4 md:gap-6 w-max"
            >
              {doubledPartners.map((partner, index) => (
                <motion.div
                  key={`${partner.abbr}-${index}`}
                  whileHover={{ scale: 1.05, borderColor: 'rgba(10, 89, 247, 0.5)' }}
                  className="flex-shrink-0 w-36 md:w-44 h-20 md:h-24 rounded-xl bg-gray-900/60 border border-gray-700/30 flex items-center justify-center gap-2 hover:border-harmony-blue/40 transition-colors duration-300 group cursor-default"
                >
                  {/* 缩写作为Logo占位 */}
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-gradient-to-br from-harmony-blue/20 to-harmony-cyan/10 flex items-center justify-center text-harmony-cyan font-bold text-xs md:text-sm group-hover:from-harmony-blue/30 group-hover:to-harmony-cyan/20 transition-all duration-300">
                    {partner.abbr}
                  </div>
                  <span className="text-gray-400 text-xs md:text-sm font-medium group-hover:text-gray-300 transition-colors duration-300">
                    {partner.name}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* 客户案例统计 */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { title: '金融行业', desc: '为多家银行及金融机构提供鸿蒙应用适配方案' },
            { title: '智能制造', desc: '助力制造企业实现鸿蒙系统设备互联与数据协同' },
            { title: '智慧教育', desc: '打造基于鸿蒙的智慧课堂与在线教育解决方案' },
          ].map((case_item, idx) => (
            <div
              key={case_item.title}
              className="p-6 rounded-xl bg-gray-900/40 border border-gray-700/20 hover:border-harmony-blue/30 transition-colors duration-300"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-harmony-gold" />
                <h4 className="text-white font-bold text-base">{case_item.title}</h4>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">{case_item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default Partners;
