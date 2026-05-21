/**
 * Footer 页脚组件
 * - 版权信息
 * - 备案号占位
 * - 社交媒体图标
 * - 快捷链接
 */
function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: '关于我们', href: '#about' },
    { label: '服务能力', href: '#services' },
    { label: '技术实力', href: '#technology' },
    { label: '合作伙伴', href: '#partners' },
    { label: '联系我们', href: '#contact' },
  ];

  const serviceLinks = [
    '鸿蒙应用开发',
    '系统适配服务',
    '技术培训赋能',
    '生态认证咨询',
    '解决方案定制',
  ];

  return (
    <footer className="relative border-t border-gray-800/50">
      {/* 顶部渐变线 */}
      <div className="h-px bg-gradient-to-r from-transparent via-harmony-blue/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {/* 品牌信息 */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-harmony-blue to-harmony-cyan flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <span className="text-lg font-bold text-white">
                鸿蒙技术<span className="gradient-text">服务中心</span>
              </span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed mb-6">
              专注鸿蒙生态技术服务，为企业提供全方位的鸿蒙技术解决方案，助力数字化转型与智能化升级。
            </p>
            {/* 社交媒体图标 */}
            <div className="flex items-center gap-3">
              {[
                { label: '微信', icon: 'W' },
                { label: '微博', icon: 'W' },
                { label: '知乎', icon: 'Z' },
                { label: 'B站', icon: 'B' },
              ].map((social) => (
                <a
                  key={social.label}
                  href="#"
                  aria-label={social.label}
                  className="w-9 h-9 rounded-lg bg-gray-800/50 border border-gray-700/30 flex items-center justify-center text-gray-500 text-xs font-bold hover:text-harmony-cyan hover:border-harmony-blue/30 hover:bg-harmony-blue/10 transition-all duration-300"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* 快捷导航 */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">快捷导航</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-gray-500 text-sm hover:text-harmony-cyan transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 核心服务 */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">核心服务</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <span className="text-gray-500 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* 联系信息 */}
          <div>
            <h4 className="text-white font-bold text-sm mb-4">联系方式</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <span>📞</span>
                <span>400-888-9999</span>
              </li>
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <span>📧</span>
                <span>contact@harmony-service.cn</span>
              </li>
              <li className="flex items-center gap-2 text-gray-500 text-sm">
                <span>📍</span>
                <span>深圳市南山区科技园</span>
              </li>
            </ul>
          </div>
        </div>

        {/* 分割线 */}
        <div className="mt-12 pt-8 border-t border-gray-800/50">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-xs md:text-sm text-center md:text-left">
              © {currentYear} 鸿蒙技术服务中心 版权所有
            </p>
            <div className="flex items-center gap-4 text-gray-600 text-xs md:text-sm">
              <span>粤ICP备XXXXXXXX号-1</span>
              <span>|</span>
              <span>粤公网安备XXXXXXXXXXXXXX号</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
