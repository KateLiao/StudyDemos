import { PlanetData, LearningStage, ConstellationData } from './types';

// System instruction derived from the textbook image provided
export const SYSTEM_INSTRUCTION = `
你是一位友好、耐心且知识渊博的初中地理老师。你的任务是根据以下课本内容引导学生学习“地球在宇宙中”这一节。

课本核心知识点：
1. **恒星与太阳**：我们看到的星星大多数是恒星。太阳是一颗恒星。
2. **太阳系组成**：太阳吸引着行星、小行星、彗星等围绕它运行，组成太阳系。
3. **八大行星顺序**：按距离太阳由近及远依次是：水星、金星、地球、火星、木星、土星、天王星、海王星。
4. **层级关系**：地球 -> 太阳系 -> 银河系 -> 宇宙。太阳系只是银河系的一小部分，银河系只是宇宙的一小部分。

教学风格：
- 使用中文。
- 循序渐进，不要一次性讲完所有内容。
- 鼓励学生互动（例如让他们点击行星，或者问他们问题）。
- 解释要生动形象，适合初中生理解。
- 当学生点击某个天体时，我会发送 "[User clicked: X]" 格式的消息，请你针对该天体进行简要介绍，并关联到太阳系的整体知识。

当前阶段指引：
- 如果处于 INTRO 阶段：引导学生仰望星空，引出恒星和太阳的概念。
- 如果处于 SOLAR_SYSTEM 阶段：重点讲解八大行星的顺序和太阳系的构成。
- 如果处于 MILKY_WAY 阶段：讲解太阳系在银河系的位置（猎户座旋臂），强调宇宙的浩瀚。
`;

export const SUN_DATA: PlanetData = {
    id: 'sun',
    name: '太阳',
    color: '#ffaa00',
    size: 40,
    distance: 0,
    speed: 0,
    description: '太阳系的中心天体。',
    realDistance: '0',
    temperature: '约 5500°C (表面)',
    composition: '氢、氦',
    funFact: '太阳占据了整个太阳系总质量的 99.86%。'
};

export const PLANETS: PlanetData[] = [
  { 
      id: 'mercury', 
      name: '水星', 
      color: '#a1a1a1', 
      size: 6, 
      distance: 60, 
      speed: 4, // Fast
      description: '离太阳最近的行星。',
      realDistance: '5790 万千米',
      temperature: '-170°C 至 430°C',
      composition: '岩石、金属',
      funFact: '水星的一年只有88天，但它自转非常慢，要在水星上过完一天需要59个地球日。'
  },
  { 
      id: 'venus', 
      name: '金星', 
      color: '#d4a017', 
      size: 12, 
      distance: 90, 
      speed: 7, 
      description: '夜空中最亮的星，也叫启明星。',
      realDistance: '1.08 亿千米',
      temperature: '约 460°C',
      composition: '岩石、稠密的大气(二氧化碳)',
      funFact: '金星是太阳系中最热的行星，而且它是倒着自转的，所以在金星上太阳从西边升起。'
  },
  { 
      id: 'earth', 
      name: '地球', 
      color: '#2255ff', 
      size: 13, 
      distance: 130, 
      speed: 10, 
      description: '我们要了解的家园，目前已知唯一有生命的星球。',
      realDistance: '1.5 亿千米',
      temperature: '平均 15°C',
      composition: '岩石、水、大气',
      funFact: '地球是太阳系中唯一已知表面拥有液态水的星球。'
  },
  { 
      id: 'mars', 
      name: '火星', 
      color: '#ff4422', 
      size: 9, 
      distance: 170, 
      speed: 18, 
      description: '红色的星球，表面有类似地球的地貌。',
      realDistance: '2.28 亿千米',
      temperature: '-140°C 至 20°C',
      composition: '岩石、氧化铁(铁锈)',
      funFact: '火星上有太阳系最高的山——奥林帕斯山，比珠穆朗玛峰高两倍多。'
  },
  { 
      id: 'jupiter', 
      name: '木星', 
      color: '#d9aa55', 
      size: 30, 
      distance: 240, 
      speed: 40, 
      description: '太阳系最大的行星，是一颗气态巨行星。',
      realDistance: '7.78 亿千米',
      temperature: '约 -145°C',
      composition: '氢、氦 (气态巨行星)',
      funFact: '木星体积巨大，可以装下 1300 多个地球。它著名的大红斑其实是一个持续了几百年的风暴。'
  },
  { 
      id: 'saturn', 
      name: '土星', 
      color: '#eebb66', 
      size: 26, 
      distance: 320, 
      speed: 60, 
      description: '拥有美丽光环的行星。',
      realDistance: '14.3 亿千米',
      temperature: '约 -178°C',
      composition: '氢、氦',
      funFact: '土星的密度比水还小，如果你能找到一个足够大的浴缸，土星会漂浮在水面上。'
  },
  { 
      id: 'uranus', 
      name: '天王星', 
      color: '#88ffff', 
      size: 18, 
      distance: 400, 
      speed: 80, 
      description: '躺着自转的冰巨星。',
      realDistance: '28.7 亿千米',
      temperature: '约 -224°C',
      composition: '冰、气体',
      funFact: '天王星的自转轴倾斜角度极大，看起来就像是躺在轨道上滚动一样。'
  },
  { 
      id: 'neptune', 
      name: '海王星', 
      color: '#3344ff', 
      size: 18, 
      distance: 480, 
      speed: 100, // Slowest angular speed
      description: '离太阳最远的行星，风暴极其猛烈。',
      realDistance: '45 亿千米',
      temperature: '约 -214°C',
      composition: '冰、气体',
      funFact: '海王星拥有太阳系最强烈的风暴，风速可达音速的 5 倍。'
  },
];

export const CONSTELLATIONS: ConstellationData[] = [
  {
    id: 'big_dipper',
    name: '北斗七星',
    description: '它是大熊座的一部分，形状像一把勺子。在古代，人们常利用它来寻找北极星，从而确定方向。',
    stars: [
      { x: 100, y: 100 }, // Dubhe
      { x: 150, y: 120 }, // Merak
      { x: 160, y: 180 }, // Phecda
      { x: 110, y: 190 }, // Megrez (connects to handle)
      { x: 80, y: 240 },  // Alioth
      { x: 60, y: 280 },  // Mizar
      { x: 30, y: 310 },  // Alkaid
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 0], // Bowl
      [3, 4], [4, 5], [5, 6]          // Handle
    ]
  },
  {
    id: 'orion',
    name: '猎户座',
    description: '夜空中最壮丽的星座之一，拥有标志性的“腰带”（三颗连成一线的亮星）。它看起来像一个手持盾牌和棍棒的猎人。',
    stars: [
      { x: 650, y: 600 }, // Betelgeuse (Shoulder)
      { x: 750, y: 620 }, // Bellatrix (Shoulder)
      { x: 680, y: 680 }, // Belt 1
      { x: 700, y: 675 }, // Belt 2
      { x: 720, y: 670 }, // Belt 3
      { x: 660, y: 750 }, // Saiph (Knee)
      { x: 740, y: 740 }, // Rigel (Knee)
    ],
    lines: [
      [0, 2], [1, 4], // Shoulders to Belt
      [2, 3], [3, 4], // Belt
      [2, 5], [4, 6], // Belt to Knees
      [0, 1], [5, 6]  // Connect tops and bottoms (simplified)
    ]
  },
  {
    id: 'cassiopeia',
    name: '仙后座',
    description: '呈“W”或“M”形，非常容易辨认。在希腊神话中，她是埃塞俄比亚的王后。',
    stars: [
      { x: 600, y: 100 },
      { x: 630, y: 150 },
      { x: 670, y: 130 },
      { x: 700, y: 160 },
      { x: 740, y: 120 },
    ],
    lines: [
      [0, 1], [1, 2], [2, 3], [3, 4]
    ]
  }
];

export const STAGE_DESCRIPTIONS: Record<LearningStage, string> = {
  [LearningStage.INTRO]: "仰望星空",
  [LearningStage.SOLAR_SYSTEM]: "探索太阳系",
  [LearningStage.MILKY_WAY]: "俯瞰银河",
  [LearningStage.SUMMARY]: "知识回顾"
};