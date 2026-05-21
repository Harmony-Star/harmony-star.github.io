import { useState, useEffect, useCallback } from 'react';

/**
 * 数字滚动计数动画 Hook
 * @param {number} end - 目标数字
 * @param {number} duration - 动画持续时间（毫秒）
 * @param {boolean} startOnView - 是否在进入视口时启动
 * @returns {number} 当前显示的数字
 */
function useCountUp(end, duration = 2000, startOnView = true) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (!startOnView || hasStarted) {
      // 直接开始动画
      let startTime = null;
      let animationId = null;

      const animate = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        // 使用 easeOutExpo 缓动函数
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
        setCount(Math.floor(eased * end));

        if (progress < 1) {
          animationId = requestAnimationFrame(animate);
        }
      };

      animationId = requestAnimationFrame(animate);
      return () => {
        if (animationId) cancelAnimationFrame(animationId);
      };
    }
  }, [end, duration, hasStarted, startOnView]);

  /**
   * 触发动画开始
   */
  const start = useCallback(() => {
    if (!hasStarted) {
      setHasStarted(true);
    }
  }, [hasStarted]);

  return { count, start };
}

export default useCountUp;
