import { Mood, Meal } from '../types';

export const moods: Mood[] = [
  { emoji: '😋', label: '馋嘴', color: '#FF6B6B' },
  { emoji: '🥱', label: '困倦', color: '#4ECDC4' },
  { emoji: '💪', label: '元气', color: '#FFE66D' },
  { emoji: '😢', label: '低落', color: '#95E1D3' },
  { emoji: '🔥', label: '暴躁', color: '#FF8C42' },
  { emoji: '😌', label: '佛系', color: '#A8E6CF' },
  { emoji: '🥳', label: '庆祝', color: '#FF85B3' },
  { emoji: '🤢', label: '没胃口', color: '#B8B5FF' },
];

export const meals: Meal[] = [
  { id: '1', name: '日式拉面', emoji: '🍜', moods: ['😋'], tagline: '热乎乎的汤底配上面条，碳水化合物正在向你招手！' },
  { id: '2', name: '炸鸡配啤酒', emoji: '🍗', moods: ['😋'], tagline: '外酥里嫩，一口下去快乐素直接拉满！' },
  { id: '3', name: '芝士披萨', emoji: '🍕', moods: ['😋'], tagline: '拉丝的芝士就是正义，cheese is always the answer!' },
  { id: '4', name: '奶茶配甜点', emoji: '🧋', moods: ['😋'], tagline: '糖分是最好的解药，今天就让多巴胺当家作主！' },
  { id: '5', name: '麻辣小龙虾', emoji: '🦞', moods: ['😋'], tagline: '辣到飞起也要继续剥，这就是吃货的执念！' },
  { id: '6', name: '日式拉面', emoji: '🍜', moods: ['🥱'], tagline: '困了就吃热乎乎的，让碳水化合物把你温柔地放倒～' },
  { id: '7', name: '番茄牛腩饭', emoji: '🍛', moods: ['🥱'], tagline: '酸酸甜甜暖暖的，吃完眼皮就开始打架了...' },
  { id: '8', name: '皮蛋瘦肉粥', emoji: '🥣', moods: ['🥱'], tagline: '温润如玉的一碗粥，治愈每一个困倦的清晨' },
  { id: '9', name: '火锅', emoji: '🍲', moods: ['🥱'], tagline: '没有什么是一顿火锅解决不了的，困意也不行！' },
  { id: '10', name: '日式定食', emoji: '🍱', moods: ['🥱'], tagline: '精致的一人食套餐，小碟小碗都是治愈' },
  { id: '11', name: '牛排大餐', emoji: '🥩', moods: ['💪'], tagline: '蛋白质爆炸！今天就是要做最精神的崽！' },
  { id: '12', name: '寿司拼盘', emoji: '🍣', moods: ['💪'], tagline: '精致的艺术品，每一口都是对生活的热爱！' },
  { id: '13', name: '沙拉轻食', emoji: '🥗', moods: ['💪'], tagline: '清爽无负担，元气满满从轻食开始！' },
  { id: '14', name: '粤式早茶', emoji: '🥟', moods: ['💪'], tagline: '一盅两件慢慢叹，这才是对生活的基本尊重！' },
  { id: '15', name: '烤肉', emoji: '🥓', moods: ['💪'], tagline: '滋滋作响的烤肉，就是燃烧卡路里最好的理由！' },
  { id: '16', name: '炸鸡配啤酒', emoji: '🍗', moods: ['😢'], tagline: '酥脆的外皮是外壳，柔软的内心需要被安慰...' },
  { id: '17', name: '热巧克力', emoji: '☕', moods: ['😢'], tagline: '丝滑温暖，甜度刚刚好治愈你的小确丧' },
  { id: '18', name: '奶油蘑菇汤', emoji: '🍄', moods: ['😢'], tagline: '浓郁的奶香，就像一个温暖的拥抱' },
  { id: '19', name: '红豆汤圆', emoji: '🍡', moods: ['😢'], tagline: '软糯甜蜜，每一口都是小时候的温暖记忆' },
  { id: '20', name: '芝士焗饭', emoji: '🍚', moods: ['😢'], tagline: '拉丝的治愈感，让不开心都融化掉吧～' },
  { id: '21', name: '麻辣香锅', emoji: '🌶️', moods: ['🔥'], tagline: '辣到说不出话，正好发泄一下你的小情绪！' },
  { id: '22', name: '芥末章鱼', emoji: '🐙', moods: ['🔥'], tagline: '芥末直冲天灵盖，暴躁直接变清醒！' },
  { id: '23', name: '泰国冬阴功', emoji: '🥘', moods: ['🔥'], tagline: '酸辣开胃，让你的暴躁在舌尖燃烧殆尽！' },
  { id: '24', name: '重庆小面', emoji: '🍜', moods: ['🔥'], tagline: '辣味层层递进，没有什么是一碗小面解决不了的！' },
  { id: '25', name: '川菜水煮鱼', emoji: '🐟', moods: ['🔥'], tagline: '花椒麻椒齐上阵，麻到忘记为什么生气！' },
  { id: '26', name: '日式定食', emoji: '🍱', moods: ['😌'], tagline: '不多不少刚刚好，一切皆是缘～' },
  { id: '27', name: '素食料理', emoji: '🥬', moods: ['😌'], tagline: '清新淡雅，吃出禅意人生' },
  { id: '28', name: '茶泡饭', emoji: '🍵', moods: ['😌'], tagline: '简约到极致，反而是最深的治愈' },
  { id: '29', name: '清汤火锅', emoji: '🍲', moods: ['😌'], tagline: '清清淡淡，才是生活的本真味道' },
  { id: '30', name: '日式甜品', emoji: '🍡', moods: ['😌'], tagline: '一份甜点，一杯茶，一个安静的午后' },
  { id: '31', name: '米其林大餐', emoji: '⭐', moods: ['🥳'], tagline: '今天值得被特别对待！对自己说一声：你辛苦了！🎉' },
  { id: '32', name: '生日蛋糕', emoji: '🎂', moods: ['🥳'], tagline: '甜蜜的奶油，是对美好时刻的最好注解！' },
  { id: '33', name: '寿司刺身', emoji: '🍣', moods: ['🥳'], tagline: '新鲜的海味，今天就是要对自己好一点！' },
  { id: '34', name: '香槟配海鲜', emoji: '🥂', moods: ['🥳'], tagline: '叮～这一刻，只属于你和大海的约会' },
  { id: '35', name: '自助餐', emoji: '🍽️', moods: ['🥳'], tagline: '今天没有约束，想吃就吃！快乐无极限！' },
  { id: '36', name: '酸梅汤', emoji: '🧃', moods: ['🤢'], tagline: '酸酸甜甜开开胃，胃口小天使马上到！' },
  { id: '37', name: '清粥小菜', emoji: '🥣', moods: ['🤢'], tagline: '清淡温和，不给胃增加任何负担' },
  { id: '38', name: '水果拼盘', emoji: '🍓', moods: ['🤢'], tagline: '新鲜水果的清甜，或许能唤醒沉睡的味蕾' },
  { id: '39', name: '柠檬蜂蜜水', emoji: '🍋', moods: ['🤢'], tagline: '清新的酸甜，让肠胃做个SPA' },
  { id: '40', name: '蔬菜粥', emoji: '🥬', moods: ['🤢'], tagline: '绿油油的蔬菜粥，看着就很清爽～' },
];

export function getRandomMeal(moodEmoji: string): Meal {
  const filteredMeals = meals.filter(meal => meal.moods.includes(moodEmoji));
  const randomIndex = Math.floor(Math.random() * filteredMeals.length);
  return filteredMeals[randomIndex];
}