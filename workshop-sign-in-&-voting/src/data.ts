import { VoteOption } from './types';

export const VOTE_OPTIONS: VoteOption[] = [
  {
    id: 'A',
    label: '情绪日记看板',
    description: '追踪情绪脉络，生成可视化治愈图表',
    color: 'from-[#8B5CF6] to-[#EC4899]', // Purple to Pink
  },
  {
    id: 'B',
    label: 'AI 故事生成器',
    description: '创意灵感碰撞，AI 续写个性化奇幻故事',
    color: 'from-[#3B82F6] to-[#8B5CF6]', // Blue to Purple
  },
  {
    id: 'C',
    label: '待办清单',
    description: '极简设计下的生产力引擎，陪伴任务推进',
    color: 'from-[#06B6D4] to-[#3B82F6]', // Cyan to Blue
  },
  {
    id: 'D',
    label: '播客摘要工具',
    description: '速读长音频，Gemini 智能提炼核心观点',
    color: 'from-[#10B981] to-[#06B6D4]', // Emerald to Cyan
  },
  {
    id: 'E',
    label: '自由创意',
    description: '打破一切框架，现场头脑风暴构筑无限可能',
    color: 'from-[#F59E0B] to-[#EF4444]', // Yellow to Red
  },
];

// List of realistic names to use for simulations
export const SIM_FIRST_NAMES = [
  '子轩', '浩然', '欣怡', '梓涵', '伟捷', '嘉瑞', '敏佳', '思源', '晓峰', '丽华',
  '一鸣', '雨婷', '建国', '明杰', '静香', '宇航', '佳倩', '瑞祥', '梦云', '志远',
  '克柔', '思语', '雪婷', '逸飞', '佳琪', '天昊', '舒雅', '宏志', '乐瑶', '明哲'
];

export const SIM_LAST_NAMES = ['张', '王', '李', '刘', '赵', '陈', '杨', '黄', '周', '吴', '徐', '高', '孙', '祝', '秦'];
