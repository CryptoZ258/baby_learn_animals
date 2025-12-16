import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, Star, Heart, Music, Sparkles, CloudSun, Leaf, Snowflake, Bug, Home } from 'lucide-react';

// ----------------------------------------------------------------------
// 动物数据配置 (8大类，约100种动物)
// 图片来源使用 loremflickr 或 pollinations (AI生成真实感图) 以确保稳定性
// ----------------------------------------------------------------------

const CATEGORIES = {
  mammals: {
    id: 'mammals',
    name: '猛兽乐园',
    nameEn: 'Wild Mammals',
    icon: '🦁',
    color: 'bg-orange-100',
    borderColor: 'border-orange-300',
    textColor: 'text-orange-600',
    animals: [
      { id: 'lion', name: '狮子', nameEn: 'Lion', soundText: 'Roar!' },
      { id: 'tiger', name: '老虎', nameEn: 'Tiger', soundText: 'Grrr!' },
      { id: 'elephant', name: '大象', nameEn: 'Elephant', soundText: 'Pawoo!' },
      { id: 'giraffe', name: '长颈鹿', nameEn: 'Giraffe', soundText: 'Hum...' },
      { id: 'zebra', name: '斑马', nameEn: 'Zebra', soundText: 'Neigh!' },
      { id: 'rhino', name: '犀牛', nameEn: 'Rhino', soundText: 'Grunt!' },
      { id: 'hippo', name: '河马', nameEn: 'Hippo', soundText: 'Groan!' },
      { id: 'kangaroo', name: '袋鼠', nameEn: 'Kangaroo', soundText: 'Chortle!' },
      { id: 'panda', name: '熊猫', nameEn: 'Panda', soundText: 'Squeak!' },
      { id: 'koala', name: '考拉', nameEn: 'Koala', soundText: 'Squeak!' },
      { id: 'bear', name: '棕熊', nameEn: 'Bear', soundText: 'Growl!' },
      { id: 'wolf', name: '狼', nameEn: 'Wolf', soundText: 'Howl!' },
      { id: 'fox', name: '狐狸', nameEn: 'Fox', soundText: 'Yip yip!' },
    ]
  },
  farm: {
    id: 'farm',
    name: '农场萌宠',
    nameEn: 'Farm & Pets',
    icon: '🐮',
    color: 'bg-yellow-100',
    borderColor: 'border-yellow-300',
    textColor: 'text-yellow-700',
    animals: [
      { id: 'dog', name: '小狗', nameEn: 'Dog', soundText: 'Woof!' },
      { id: 'cat', name: '小猫', nameEn: 'Cat', soundText: 'Meow!' },
      { id: 'cow', name: '奶牛', nameEn: 'Cow', soundText: 'Moo!' },
      { id: 'sheep', name: '绵羊', nameEn: 'Sheep', soundText: 'Baa!' },
      { id: 'pig', name: '小猪', nameEn: 'Pig', soundText: 'Oink!' },
      { id: 'horse', name: '马', nameEn: 'Horse', soundText: 'Neigh!' },
      { id: 'goat', name: '山羊', nameEn: 'Goat', soundText: 'Bleat!' },
      { id: 'rabbit', name: '兔子', nameEn: 'Rabbit', soundText: 'Sniff!' },
      { id: 'chicken', name: '公鸡', nameEn: 'Rooster', soundText: 'Crow!' },
      { id: 'duck', name: '鸭子', nameEn: 'Duck', soundText: 'Quack!' },
      { id: 'goose', name: '大鹅', nameEn: 'Goose', soundText: 'Honk!' },
      { id: 'donkey', name: '毛驴', nameEn: 'Donkey', soundText: 'Hee-haw!' },
    ]
  },
  birds: {
    id: 'birds',
    name: '天空之城',
    nameEn: 'Birds',
    icon: '🦅',
    color: 'bg-sky-100',
    borderColor: 'border-sky-300',
    textColor: 'text-sky-600',
    animals: [
      { id: 'eagle', name: '老鹰', nameEn: 'Eagle', soundText: 'Screech!' },
      { id: 'owl', name: '猫头鹰', nameEn: 'Owl', soundText: 'Hoot!' },
      { id: 'parrot', name: '鹦鹉', nameEn: 'Parrot', soundText: 'Squawk!' },
      { id: 'peacock', name: '孔雀', nameEn: 'Peacock', soundText: 'Scream!' },
      { id: 'flamingo', name: '火烈鸟', nameEn: 'Flamingo', soundText: 'Honk!' },
      { id: 'swan', name: '天鹅', nameEn: 'Swan', soundText: 'Hiss!' },
      { id: 'hummingbird', name: '蜂鸟', nameEn: 'Hummingbird', soundText: 'Hum...' },
      { id: 'pigeon', name: '鸽子', nameEn: 'Pigeon', soundText: 'Coo!' },
      { id: 'woodpecker', name: '啄木鸟', nameEn: 'Woodpecker', soundText: 'Tap tap!' },
      { id: 'ostrich', name: '鸵鸟', nameEn: 'Ostrich', soundText: 'Boom!' },
      { id: 'toucan', name: '巨嘴鸟', nameEn: 'Toucan', soundText: 'Croak!' },
      { id: 'magpie', name: '喜鹊', nameEn: 'Magpie', soundText: 'Chatter!' },
    ]
  },
  ocean: {
    id: 'ocean',
    name: '海底世界',
    nameEn: 'Ocean Life',
    icon: '🐳',
    color: 'bg-blue-100',
    borderColor: 'border-blue-300',
    textColor: 'text-blue-600',
    animals: [
      { id: 'whale', name: '鲸鱼', nameEn: 'Whale', soundText: 'Splash!' },
      { id: 'dolphin', name: '海豚', nameEn: 'Dolphin', soundText: 'Click!' },
      { id: 'shark', name: '鲨鱼', nameEn: 'Shark', soundText: 'Chomp!' },
      { id: 'octopus', name: '章鱼', nameEn: 'Octopus', soundText: 'Bloop!' },
      { id: 'jellyfish', name: '水母', nameEn: 'Jellyfish', soundText: 'Zap!' },
      { id: 'seahorse', name: '海马', nameEn: 'Seahorse', soundText: 'Bubble' },
      { id: 'crab', name: '螃蟹', nameEn: 'Crab', soundText: 'Snap!' },
      { id: 'starfish', name: '海星', nameEn: 'Starfish', soundText: '...' },
      { id: 'turtle', name: '海龟', nameEn: 'Sea Turtle', soundText: 'Hiss!' },
      { id: 'clownfish', name: '小丑鱼', nameEn: 'Clownfish', soundText: 'Glub!' },
      { id: 'seal', name: '海豹', nameEn: 'Seal', soundText: 'Bark!' },
      { id: 'lobster', name: '龙虾', nameEn: 'Lobster', soundText: 'Click!' },
    ]
  },
  forest: {
    id: 'forest',
    name: '森林探秘',
    nameEn: 'Forest Animals',
    icon: '🌲',
    color: 'bg-emerald-100',
    borderColor: 'border-emerald-300',
    textColor: 'text-emerald-700',
    animals: [
      { id: 'deer', name: '小鹿', nameEn: 'Deer', soundText: 'Bleat!' },
      { id: 'squirrel', name: '松鼠', nameEn: 'Squirrel', soundText: 'Squeak!' },
      { id: 'raccoon', name: '浣熊', nameEn: 'Raccoon', soundText: 'Chitter!' },
      { id: 'hedgehog', name: '刺猬', nameEn: 'Hedgehog', soundText: 'Snuffle!' },
      { id: 'monkey', name: '猴子', nameEn: 'Monkey', soundText: 'Ooh ooh!' },
      { id: 'beaver', name: '海狸', nameEn: 'Beaver', soundText: 'Slap!' },
      { id: 'bat', name: '蝙蝠', nameEn: 'Bat', soundText: 'Screech!' },
      { id: 'badger', name: '獾', nameEn: 'Badger', soundText: 'Growl!' },
      { id: 'chipmunk', name: '花栗鼠', nameEn: 'Chipmunk', soundText: 'Chip!' },
      { id: 'sloth', name: '树懒', nameEn: 'Sloth', soundText: 'Yawn...' },
      { id: 'otter', name: '水獭', nameEn: 'Otter', soundText: 'Squeak!' },
      { id: 'moose', name: '驼鹿', nameEn: 'Moose', soundText: 'Bellow!' },
    ]
  },
  reptiles: {
    id: 'reptiles',
    name: '爬行两栖',
    nameEn: 'Reptiles',
    icon: '🦎',
    color: 'bg-lime-100',
    borderColor: 'border-lime-300',
    textColor: 'text-lime-700',
    animals: [
      { id: 'snake', name: '蛇', nameEn: 'Snake', soundText: 'Hiss!' },
      { id: 'crocodile', name: '鳄鱼', nameEn: 'Crocodile', soundText: 'Snap!' },
      { id: 'turtle', name: '乌龟', nameEn: 'Tortoise', soundText: 'Hiss!' },
      { id: 'frog', name: '青蛙', nameEn: 'Frog', soundText: 'Ribbit!' },
      { id: 'lizard', name: '蜥蜴', nameEn: 'Lizard', soundText: 'Tsk tsk!' },
      { id: 'chameleon', name: '变色龙', nameEn: 'Chameleon', soundText: '...' },
      { id: 'gecko', name: '壁虎', nameEn: 'Gecko', soundText: 'Chirp!' },
      { id: 'toad', name: '癞蛤蟆', nameEn: 'Toad', soundText: 'Croak!' },
      { id: 'iguana', name: '鬣蜥', nameEn: 'Iguana', soundText: 'Hiss!' },
      { id: 'cobra', name: '眼镜蛇', nameEn: 'Cobra', soundText: 'Hiss!' },
      { id: 'salamander', name: '蝾螈', nameEn: 'Salamander', soundText: '...' },
      { id: 'dino', name: '恐龙', nameEn: 'T-Rex', soundText: 'ROAR!' },
    ]
  },
  insects: {
    id: 'insects',
    name: '昆虫世界',
    nameEn: 'Insects',
    icon: '🐞',
    color: 'bg-rose-100',
    borderColor: 'border-rose-300',
    textColor: 'text-rose-700',
    animals: [
      { id: 'butterfly', name: '蝴蝶', nameEn: 'Butterfly', soundText: 'Flutter' },
      { id: 'bee', name: '蜜蜂', nameEn: 'Bee', soundText: 'Buzz!' },
      { id: 'ant', name: '蚂蚁', nameEn: 'Ant', soundText: '...' },
      { id: 'ladybug', name: '瓢虫', nameEn: 'Ladybug', soundText: '...' },
      { id: 'dragonfly', name: '蜻蜓', nameEn: 'Dragonfly', soundText: 'Buzz' },
      { id: 'grasshopper', name: '蚂蚱', nameEn: 'Grasshopper', soundText: 'Chirp!' },
      { id: 'spider', name: '蜘蛛', nameEn: 'Spider', soundText: '...' },
      { id: 'snail', name: '蜗牛', nameEn: 'Snail', soundText: 'Slime...' },
      { id: 'beetle', name: '甲虫', nameEn: 'Beetle', soundText: 'Click!' },
      { id: 'scorpion', name: '蝎子', nameEn: 'Scorpion', soundText: 'Snap!' },
      { id: 'caterpillar', name: '毛毛虫', nameEn: 'Caterpillar', soundText: 'Munch' },
      { id: 'moth', name: '飞蛾', nameEn: 'Moth', soundText: 'Flutter' },
    ]
  },
  polar: {
    id: 'polar',
    name: '冰雪极地',
    nameEn: 'Polar Life',
    icon: '❄️',
    color: 'bg-cyan-100',
    borderColor: 'border-cyan-300',
    textColor: 'text-cyan-700',
    animals: [
      { id: 'polarbear', name: '北极熊', nameEn: 'Polar Bear', soundText: 'Growl!' },
      { id: 'penguin', name: '企鹅', nameEn: 'Penguin', soundText: 'Honk!' },
      { id: 'arcticfox', name: '北极狐', nameEn: 'Arctic Fox', soundText: 'Yip!' },
      { id: 'walrus', name: '海象', nameEn: 'Walrus', soundText: 'Grunt!' },
      { id: 'seal_polar', name: '海豹', nameEn: 'Seal', soundText: 'Bark!' },
      { id: 'snowyowl', name: '雪鸮', nameEn: 'Snowy Owl', soundText: 'Hoot!' },
      { id: 'reindeer', name: '驯鹿', nameEn: 'Reindeer', soundText: 'Click!' },
      { id: 'beluga', name: '白鲸', nameEn: 'Beluga Whale', soundText: 'Squeak!' },
      { id: 'narwhal', name: '独角鲸', nameEn: 'Narwhal', soundText: 'Click!' },
      { id: 'puffin', name: '海鹦', nameEn: 'Puffin', soundText: 'Groan!' },
      { id: 'muskox', name: '麝牛', nameEn: 'Musk Ox', soundText: 'Bellow!' },
      { id: 'orca', name: '虎鲸', nameEn: 'Orca', soundText: 'Whistle!' },
    ]
  },
};

// 语音播放函数 (仅中文)
const speak = (text) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'zh-CN';
    utterance.rate = 1.0; 
    utterance.pitch = 1.2; 
    window.speechSynthesis.speak(utterance);
  }
};

// 单个动物卡片组件
const AnimalCard = ({ animal, colorTheme }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [timeLeft, setTimeLeft] = useState(5);
  // 使用 pollinations.ai 获取更准确的动物图像 (LoremFlickr 有时会不准)
  const imageUrl = `https://image.pollinations.ai/prompt/photo%20of%20a%20cute%20real%20${animal.nameEn}?width=400&height=300&nologo=true`;

  useEffect(() => {
    let interval;
    if (isFlipped) {
      setTimeLeft(5);
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setIsFlipped(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isFlipped]);

  const handleClick = () => {
    if (!isFlipped) {
      setIsFlipped(true);
      speak(animal.name); // 只读中文
    } else {
      setIsFlipped(false);
    }
  };

  return (
    <div 
      className="relative w-full h-64 perspective-1000 cursor-pointer group"
      onClick={handleClick}
    >
      <div className={`relative w-full h-full transition-all duration-700 transform preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        
        {/* 正面：卡通风格 */}
        <div className={`absolute w-full h-full backface-hidden rounded-3xl shadow-lg border-4 ${colorTheme.borderColor} bg-white flex flex-col items-center justify-center p-4 hover:scale-105 transition-transform duration-300`}>
          <div className="absolute top-2 right-2 text-yellow-400 animate-pulse">
            <Star size={24} fill="currentColor" />
          </div>
          <div className="w-24 h-24 rounded-full bg-gray-50 flex items-center justify-center mb-4 text-6xl shadow-inner text-gray-300 font-bold">
            ?
          </div>
          <h3 className="text-2xl font-bold text-gray-800 mb-1">{animal.name}</h3>
          <p className="text-lg text-gray-500 font-comic">{animal.nameEn}</p>
          <div className="mt-4 px-4 py-2 bg-gray-100 rounded-full text-xs text-gray-400">
            点我变身!
          </div>
        </div>

        {/* 背面：真实图片 */}
        <div className={`absolute w-full h-full backface-hidden rotate-y-180 rounded-3xl shadow-xl border-4 ${colorTheme.borderColor} bg-white flex flex-col items-center justify-center overflow-hidden`}>
          {/* 倒计时条 */}
          <div className="absolute top-0 left-0 w-full h-2 bg-gray-100 z-10">
             <div 
               className="h-full bg-green-500 transition-all duration-1000 ease-linear"
               style={{ width: `${(timeLeft / 5) * 100}%` }}
             />
          </div>

          {/* 图片容器 */}
          <div className="w-full h-full relative">
            <img 
              src={imageUrl} 
              alt={animal.nameEn}
              className="w-full h-full object-cover"
              loading="lazy"
            />
            {/* 底部文字遮罩 */}
            <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/70 to-transparent p-4 pt-10 text-white">
              <div className="flex items-center justify-between">
                <div>
                   <h3 className="text-2xl font-bold">{animal.name}</h3>
                   <p className="text-sm opacity-90">{animal.nameEn}</p>
                </div>
                <div className="flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg backdrop-blur-sm">
                   <Music size={16} />
                   <span className="font-bold">{animal.soundText}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// 主应用组件
const App = () => {
  const [currentCategory, setCurrentCategory] = useState(null);

  // 渲染分类选择页
  if (!currentCategory) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-pink-50 p-6 font-sans">
        <header className="text-center mb-8 pt-8">
          <h1 className="text-4xl md:text-5xl font-black text-indigo-600 mb-4 tracking-tight flex items-center justify-center gap-3">
             <span className="animate-bounce">🌍</span> 
             动物大百科 
             <span className="animate-bounce delay-100">📸</span>
          </h1>
          <p className="text-gray-500 text-lg bg-white/60 inline-block px-6 py-2 rounded-full shadow-sm">
            点击卡片，看看真实的动物长什么样！
          </p>
        </header>

        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {Object.values(CATEGORIES).map((cat) => (
            <div 
              key={cat.id}
              onClick={() => setCurrentCategory(cat)}
              className={`${cat.color} rounded-3xl p-6 cursor-pointer shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-4 border-transparent hover:border-white group flex flex-col items-center text-center`}
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform duration-300 drop-shadow-sm">
                {cat.icon}
              </div>
              <h2 className={`text-2xl font-bold ${cat.textColor} mb-1`}>{cat.name}</h2>
              <p className="text-gray-500 font-medium text-sm mb-3">{cat.nameEn}</p>
              
              <div className="bg-white/40 rounded-full px-3 py-1 text-xs text-gray-600 font-medium">
                包含 {cat.animals.length} 种动物
              </div>
            </div>
          ))}
        </div>
        
        <footer className="mt-12 text-center text-gray-400 text-xs">
          © 2024 萌宠乐园 - 陪伴宝宝快乐成长
        </footer>
      </div>
    );
  }

  // 渲染动物列表页
  return (
    <div className={`min-h-screen ${currentCategory.color} transition-colors duration-500`}>
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        {/* 顶部导航 */}
        <div className="flex items-center justify-between mb-8 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-sm sticky top-4 z-20">
          <button 
            onClick={() => setCurrentCategory(null)}
            className="flex items-center gap-2 bg-white px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md hover:bg-gray-50 transition-all text-indigo-600 font-bold border border-gray-100"
          >
            <ArrowLeft size={20} />
            <span className="hidden md:inline">返回大厅</span>
            <span className="md:hidden">返回</span>
          </button>
          
          <div className="text-center flex items-center gap-2">
            <span className="text-3xl">{currentCategory.icon}</span>
            <div>
              <h2 className={`text-xl md:text-2xl font-black ${currentCategory.textColor} leading-none`}>
                {currentCategory.name}
              </h2>
              <p className="text-xs text-gray-400 font-medium mt-1">{currentCategory.nameEn}</p>
            </div>
          </div>

          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-pink-400 shadow-sm animate-pulse">
            <Heart size={20} fill="currentColor" />
          </div>
        </div>

        {/* 动物卡片网格 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-10">
          {currentCategory.animals.map((animal) => (
            <AnimalCard 
              key={animal.id} 
              animal={animal} 
              colorTheme={currentCategory} 
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
