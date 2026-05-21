import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

/**
 * 联系信息卡片组件
 */
function ContactCard({ icon, title, content }) {
  return (
    <motion.div
      whileHover={{ y: -4, borderColor: 'rgba(10, 89, 247, 0.4)' }}
      className="flex items-start gap-4 p-5 md:p-6 rounded-xl bg-gray-900/50 border border-gray-700/30 hover:shadow-lg hover:shadow-harmony-blue/5 transition-all duration-300"
    >
      <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg bg-gradient-to-br from-harmony-blue/20 to-harmony-cyan/10 flex items-center justify-center flex-shrink-0">
        <span className="text-xl md:text-2xl">{icon}</span>
      </div>
      <div>
        <h4 className="text-gray-400 text-sm mb-1">{title}</h4>
        <p className="text-white text-base md:text-lg font-medium">{content}</p>
      </div>
    </motion.div>
  );
}

/**
 * 地图组件 - Leaflet + 高德瓦片
 * 无需注册、无需登录，直接显示地图和标注
 *
 * 【修改坐标方法】
 * 修改下方 lat/lng 的值即可更换地图中心点和标注位置
 */
function MapComponent() {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);

  // ============================================================
  // 【坐标配置区】修改此处即可更换地图位置
  // 格式：[纬度, 经度]
  // ============================================================
  const lat = 28.213273;
  const lng = 112.850166;
  const zoom = 15;
  const locationName = '湘牛产业园';
  const companyName = '鸿蒙技术服务中心';

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // 初始化地图
    const map = L.map(mapContainerRef.current, {
      zoomControl: true,
      attributionControl: false,
    }).setView([lat, lng], zoom);

    mapInstanceRef.current = map;

    // 添加高德地图瓦片（公开接口，无需 key）
    L.tileLayer(
      'https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}',
      {
        subdomains: ['1', '2', '3', '4'],
        maxZoom: 18,
      }
    ).addTo(map);

    // 自定义红色标注图标（类似百度地图的效果）
    const redMarkerIcon = L.divIcon({
      html: `
        <div style="position:relative;width:32px;height:40px;filter:drop-shadow(0 2px 6px rgba(0,0,0,0.3));">
          <svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 0C7.16 0 0 7.16 0 16c0 12 16 24 16 24s16-12 16-24C32 7.16 24.84 0 16 0z" fill="#FF4444"/>
            <circle cx="16" cy="16" r="6" fill="white"/>
          </svg>
        </div>
      `,
      className: '',
      iconSize: [32, 40],
      iconAnchor: [16, 40],
      popupAnchor: [0, -42],
    });

    // 添加标注
    const marker = L.marker([lat, lng], { icon: redMarkerIcon }).addTo(map);

    // 信息弹窗
    const popupContent = `
      <div style="min-width:200px;font-family:sans-serif;">
        <div style="font-size:15px;font-weight:bold;color:#333;margin-bottom:4px;">${companyName}</div>
        <div style="font-size:13px;color:#666;line-height:1.5;">
          <div>📍 ${locationName}</div>
          <div>📞 400-888-9999</div>
        </div>
        <div style="margin-top:8px;padding-top:8px;border-top:1px solid #eee;">
          <a href="https://uri.amap.com/marker?position=${lng},${lat}&name=${encodeURIComponent(locationName)}"
             target="_blank"
             style="font-size:12px;color:#0A59F7;text-decoration:none;"
          >
            🧭 导航到此 →
          </a>
        </div>
      </div>
    `;

    marker
      .bindPopup(popupContent, {
        maxWidth: 260,
        className: 'custom-popup',
        closeButton: true,
      })
      .openPopup();

    // 自定义弹窗样式
    const style = document.createElement('style');
    style.textContent = `
      .custom-popup .leaflet-popup-content-wrapper {
        border-radius: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
        padding: 0;
      }
      .custom-popup .leaflet-popup-content {
        margin: 12px 16px;
        line-height: 1.6;
      }
      .custom-popup .leaflet-popup-tip {
        box-shadow: 0 4px 20px rgba(0,0,0,0.15);
      }
      .custom-popup .leaflet-popup-close-button {
        color: #999;
        font-size: 18px;
        top: 6px;
        right: 6px;
      }
      .custom-popup .leaflet-popup-close-button:hover {
        color: #333;
      }
    `;
    document.head.appendChild(style);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      document.head.removeChild(style);
    };
  }, [lat, lng, zoom, locationName, companyName]);

  return (
    <div
      ref={mapContainerRef}
      style={{ width: '100%', height: '100%', minHeight: '360px', borderRadius: '16px' }}
    />
  );
}

/**
 * Contact 联系我们组件
 * - 纯文字展示联系方式
 * - Leaflet + 高德瓦片地图（无需登录）
 * - 红色标注点 + 信息弹窗
 * - 无表单
 */
function Contact() {
  const contactInfo = [
    { icon: '📞', title: '联系电话', content: '400-888-9999' },
    { icon: '📧', title: '电子邮箱', content: 'contact@harmony-service.cn' },
    { icon: '📍', title: '公司地址', content: '湖南省长沙市岳麓区谷苑路湘牛产业园' },
    { icon: '🕐', title: '工作时间', content: '周一至周五 9:00 - 18:00' },
  ];

  return (
    <section id="contact" className="relative py-20 md:py-32 glow-bg">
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
            Contact Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            联系<span className="gradient-text">我们</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            期待与您合作，共同探索鸿蒙生态的无限可能
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-harmony-blue to-harmony-cyan mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {/* 左侧联系信息 */}
          <div className="space-y-4 md:space-y-5">
            {contactInfo.map((info, index) => (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ContactCard
                  icon={info.icon}
                  title={info.title}
                  content={info.content}
                />
              </motion.div>
            ))}

            {/* 社交媒体 */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center gap-4 pt-4"
            >
              <span className="text-gray-500 text-sm">关注我们：</span>
              {['微信', '微博', '知乎', 'B站'].map((platform) => (
                <motion.div
                  key={platform}
                  whileHover={{ scale: 1.1, backgroundColor: 'rgba(10, 89, 247, 0.2)' }}
                  className="w-10 h-10 rounded-lg bg-gray-800/50 border border-gray-700/30 flex items-center justify-center text-gray-400 text-xs font-medium hover:text-harmony-cyan hover:border-harmony-blue/30 cursor-pointer transition-colors duration-300"
                >
                  {platform.charAt(0)}
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* 右侧地图 */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full h-[360px] md:h-[400px] rounded-2xl overflow-hidden border border-gray-700/30 shadow-lg shadow-harmony-blue/5">
              <MapComponent />
            </div>
            {/* 地图下方地址 */}
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <span>📍</span>
                <span>湖南省长沙市岳麓区谷苑路湘牛产业园</span>
              </div>
              <a
                href="https://uri.amap.com/marker?position=112.850166,28.213273&name=湘牛产业园"
                target="_blank"
                rel="noopener noreferrer"
                className="text-harmony-cyan text-sm hover:underline flex items-center gap-1"
              >
                高德地图导航
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
