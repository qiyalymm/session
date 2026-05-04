import { create } from 'zustand';

export interface Slide {
  id: string;
  type: 'text' | 'image' | 'interactive';
  content: string;
  mediaUrl?: string;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  difficulty: number;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  icon: string;
  slides: Slide[];
  quiz: Question[];
  xpReward: number;
  badgeId?: string;
  topicId: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: Date;
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  lessons: Lesson[];
}

export type GameScreen = 
  | 'landing' 
  | 'dashboard' 
  | 'lessonSelect' 
  | 'lesson' 
  | 'quiz' 
  | 'result' 
  | 'reward';

interface GameState {
  screen: GameScreen;
  student: {
    name: string;
    level: number;
    xp: number;
    streak: number;
    totalLessonsCompleted: number;
    topicMastery: Record<string, number>;
    completedLessons: string[];
    achievements: string[];
  };
  currentLesson: Lesson | null;
  currentSlideIndex: number;
  quizAnswers: number[];
  currentQuizQuestion: number;
  lastScore: number;
  unlockedBadge: Achievement | null;
  
  // Actions
  setScreen: (screen: GameScreen) => void;
  selectLesson: (lesson: Lesson) => void;
  nextSlide: () => void;
  prevSlide: () => void;
  answerQuestion: (answerIndex: number) => void;
  completeQuiz: () => void;
  startLesson: () => void;
  resetQuiz: () => void;
}

const LEVEL_NAMES = ['Rookie', 'Explorer', 'Builder', 'Architect', 'Visionary'];

export function getLevelName(level: number): string {
  return LEVEL_NAMES[Math.min(level - 1, LEVEL_NAMES.length - 1)] || 'Visionary';
}

export function getLevelFromXp(xp: number): number {
  if (xp < 100) return 1;
  if (xp < 250) return 2;
  if (xp < 500) return 3;
  if (xp < 1000) return 4;
  return 5;
}

export const achievements: Achievement[] = [
  { id: 'first-block', name: 'First Block', description: 'Complete your first lesson', icon: '/assets/badge-first-block.png' },
  { id: 'crypto-whiz', name: 'Crypto Whiz', description: 'Score 100% on any quiz', icon: '/assets/badge-crypto-whiz.png' },
  { id: 'streak-3', name: 'On Fire', description: 'Complete 3 lessons in a row', icon: '/assets/badge-crypto-whiz.png' },
  { id: 'explorer', name: 'Web Explorer', description: 'Complete all Web 1.0 & 2.0 lessons', icon: '/assets/badge-first-block.png' },
  { id: 'builder', name: 'Block Builder', description: 'Complete the Blockchain Basics lesson', icon: '/assets/badge-first-block.png' },
];

export const topics: Topic[] = [
  {
    id: 'web-evolution',
    title: 'The Internet Evolution',
    description: 'Learn how the internet changed from Web 1.0 to Web 3.0',
    lessons: [
      {
        id: 'web1',
        title: 'Web 1.0: The Read-Only Web',
        description: 'Discover how the early internet worked like a digital library',
        icon: '/assets/lesson-icon-web1.png',
        topicId: 'web-evolution',
        slides: [
          {
            id: 'w1-1',
            type: 'text',
            content: 'Welcome to the early days of the internet! In the 1990s, websites were like digital books. You could READ information, but you couldn\'t write or share your own ideas easily. Imagine a library where you can only look at books, not add your own stories!'
          },
          {
            id: 'w1-2',
            type: 'image',
            content: 'Web 1.0 websites were simple pages with text and pictures. No videos, no social media, no games. Just static pages that stayed the same until someone manually updated them.',
            mediaUrl: '/assets/lesson-icon-web1.png'
          },
          {
            id: 'w1-3',
            type: 'interactive',
            content: 'Think about it: In Web 1.0, you were like a visitor at a museum. You could look at all the exhibits, but you couldn\'t touch them or add your own artwork. The internet was one-way: from creators to viewers.'
          }
        ],
        quiz: [
          {
            id: 'w1-q1',
            text: 'What was Web 1.0 mainly used for?',
            options: ['Creating social media posts', 'Reading information', 'Playing online games', 'Sharing videos'],
            correctIndex: 1,
            difficulty: 1
          },
          {
            id: 'w1-q2',
            text: 'In Web 1.0, could regular people easily create content?',
            options: ['Yes, everyone had a blog', 'No, only experts made websites', 'Yes, but only videos', 'Only on weekends'],
            correctIndex: 1,
            difficulty: 2
          },
          {
            id: 'w1-q3',
            text: 'Web 1.0 is like a...',
            options: ['Video game', 'Social party', 'Library or museum', 'Shopping mall'],
            correctIndex: 2,
            difficulty: 1
          },
          {
            id: 'w1-q4',
            text: 'What decade was Web 1.0 mainly from?',
            options: ['2000s', '1990s', '1980s', '2010s'],
            correctIndex: 1,
            difficulty: 2
          },
          {
            id: 'w1-q5',
            text: 'Web 1.0 pages were usually...',
            options: ['Changed every minute', 'Interactive with games', 'Static and simple', 'Only for phones'],
            correctIndex: 2,
            difficulty: 1
          }
        ],
        xpReward: 50,
        badgeId: 'explorer'
      },
      {
        id: 'web2',
        title: 'Web 2.0: The Social Web',
        description: 'Explore how social media and user content changed everything',
        icon: '/assets/lesson-icon-web2.png',
        topicId: 'web-evolution',
        slides: [
          {
            id: 'w2-1',
            type: 'text',
            content: 'Around the early 2000s, the internet became SOCIAL! Web 2.0 brought us Facebook, YouTube, Twitter, and Instagram. Now everyone could create, share, and connect with people around the world. The internet became a conversation!'
          },
          {
            id: 'w2-2',
            type: 'image',
            content: 'In Web 2.0, YOU became the creator! You could post photos, write blogs, make videos, and comment on others\' content. But there was a catch: big companies owned the platforms and controlled the rules.',
            mediaUrl: '/assets/lesson-icon-web2.png'
          },
          {
            id: 'w2-3',
            type: 'interactive',
            content: 'Web 2.0 made the internet fun and interactive, but it also meant companies collected our data. They used it to show us ads and make money. You got free services, but your information became the price.'
          }
        ],
        quiz: [
          {
            id: 'w2-q1',
            text: 'What made Web 2.0 different from Web 1.0?',
            options: ['It was faster', 'Users could create and share content', 'It only worked on phones', 'It had no pictures'],
            correctIndex: 1,
            difficulty: 1
          },
          {
            id: 'w2-q2',
            text: 'Which of these is a Web 2.0 platform?',
            options: ['A newspaper website from 1995', 'YouTube', 'A CD-ROM encyclopedia', 'A radio station'],
            correctIndex: 1,
            difficulty: 1
          },
          {
            id: 'w2-q3',
            text: 'In Web 2.0, who owns the content you post?',
            options: ['You own everything completely', 'The platform company has control', 'The government', 'Your parents'],
            correctIndex: 1,
            difficulty: 3
          },
          {
            id: 'w2-q4',
            text: 'Web 2.0 companies often make money by...',
            options: ['Selling computers', 'Using user data for ads', 'Charging for every post', 'Selling internet cables'],
            correctIndex: 1,
            difficulty: 2
          },
          {
            id: 'w2-q5',
            text: 'Web 2.0 is best described as...',
            options: ['Read-only', 'Read and write (create)', 'Write-only', 'Print-only'],
            correctIndex: 1,
            difficulty: 1
          }
        ],
        xpReward: 75,
        badgeId: 'explorer'
      },
      {
        id: 'web3',
        title: 'Web 3.0: The Decentralized Web',
        description: 'Discover the future of the internet with blockchain and ownership',
        icon: '/assets/lesson-icon-web3.png',
        topicId: 'web-evolution',
        slides: [
          {
            id: 'w3-1',
            type: 'text',
            content: 'Welcome to the FUTURE! Web 3.0 is about YOU owning your digital life. Instead of big companies controlling everything, Web 3.0 uses technology called "blockchain" to let people own their data, their money, and their digital items. It\'s the internet of ownership!'
          },
          {
            id: 'w3-2',
            type: 'image',
            content: 'In Web 3.0, imagine having a digital wallet that only YOU control. You can own digital art (NFTs), trade cryptocurrencies, and use apps without a company tracking your every move. It\'s like being the owner of your own digital world!',
            mediaUrl: '/assets/lesson-icon-web3.png'
          },
          {
            id: 'w3-3',
            type: 'interactive',
            content: 'Think of Web 3.0 like a playground where everyone helps make the rules together. No single person or company is in charge. It\'s decentralized — meaning power is spread out among all the users. That\'s the magic of blockchain!'
          }
        ],
        quiz: [
          {
            id: 'w3-q1',
            text: 'What technology is Web 3.0 built on?',
            options: ['Blockchain', 'Telephone wires', 'Radio waves', 'Satellite dishes'],
            correctIndex: 0,
            difficulty: 1
          },
          {
            id: 'w3-q2',
            text: 'In Web 3.0, who owns your data?',
            options: ['Big companies', 'The government', 'You do!', 'Your school'],
            correctIndex: 2,
            difficulty: 2
          },
          {
            id: 'w3-q3',
            text: 'What does "decentralized" mean?',
            options: ['Only one company is in control', 'Power is spread among many people', 'It works without electricity', 'It\'s only in one country'],
            correctIndex: 1,
            difficulty: 3
          },
          {
            id: 'w3-q4',
            text: 'NFTs in Web 3.0 are...',
            options: ['A type of video game', 'Digital items you can truly own', 'A social media app', 'A search engine'],
            correctIndex: 1,
            difficulty: 2
          },
          {
            id: 'w3-q5',
            text: 'Web 3.0 gives users more...',
            options: ['Ads to watch', 'Control and ownership', 'Rules to follow', 'Fees to pay'],
            correctIndex: 1,
            difficulty: 1
          }
        ],
        xpReward: 100,
        badgeId: 'explorer'
      }
    ]
  },
  {
    id: 'blockchain-basics',
    title: 'Blockchain Basics',
    description: 'Learn how blockchain technology works like a digital chain of blocks',
    lessons: [
      {
        id: 'blockchain-intro',
        title: 'What is a Blockchain?',
        description: 'Understand the building blocks of blockchain technology',
        icon: '/assets/blockchain-chain.png',
        topicId: 'blockchain-basics',
        slides: [
          {
            id: 'bc-1',
            type: 'text',
            content: 'A blockchain is like a digital diary that everyone can see, but NO ONE can erase or change! Imagine writing a story where each page is connected to the one before it. If someone tries to tear out a page, everyone would notice because the chain is broken.'
          },
          {
            id: 'bc-2',
            type: 'image',
            content: 'Each "block" in the chain holds information — like who sent digital money to whom. The blocks are connected using special math codes called "hashes." It\'s like a super-secure puzzle where every piece fits perfectly with the next one.',
            mediaUrl: '/assets/blockchain-chain.png'
          },
          {
            id: 'bc-3',
            type: 'interactive',
            content: 'The coolest part? Thousands of computers around the world keep copies of the blockchain. So even if one computer breaks, the diary is safe everywhere else. It\'s like having a million backup copies of your homework!'
          }
        ],
        quiz: [
          {
            id: 'bc-q1',
            text: 'A blockchain is like a...',
            options: ['Video game', 'Digital diary everyone can see', 'Telephone', 'TV show'],
            correctIndex: 1,
            difficulty: 1
          },
          {
            id: 'bc-q2',
            text: 'What connects the blocks in a blockchain?',
            options: ['Glue', 'Special math codes (hashes)', 'Rubber bands', 'Magnets'],
            correctIndex: 1,
            difficulty: 2
          },
          {
            id: 'bc-q3',
            text: 'Can someone easily change information in a blockchain?',
            options: ['Yes, anytime', 'No, it\'s very hard', 'Only on Tuesdays', 'Only teachers can'],
            correctIndex: 1,
            difficulty: 2
          },
          {
            id: 'bc-q4',
            text: 'Where is the blockchain stored?',
            options: ['On one computer', 'On thousands of computers', 'In a library', 'On the moon'],
            correctIndex: 1,
            difficulty: 1
          },
          {
            id: 'bc-q5',
            text: 'Blockchain makes information...',
            options: ['Easy to delete', 'Transparent and safe', 'Invisible', 'Boring'],
            correctIndex: 1,
            difficulty: 2
          }
        ],
        xpReward: 100,
        badgeId: 'builder'
      },
      {
        id: 'nft-intro',
        title: 'NFTs: Digital Collectibles',
        description: 'Learn about Non-Fungible Tokens and digital ownership',
        icon: '/assets/nft-art.png',
        topicId: 'blockchain-basics',
        slides: [
          {
            id: 'nft-1',
            type: 'text',
            content: 'NFT stands for "Non-Fungible Token." That\'s a fancy way of saying "a one-of-a-kind digital item that you can own!" Think of it like a rare trading card, but digital. There\'s only one original, and the blockchain proves who owns it.'
          },
          {
            id: 'nft-2',
            type: 'image',
            content: 'NFTs can be digital art, music, videos, or even virtual land in video games! When you buy an NFT, you get a special certificate on the blockchain that says "This belongs to YOU." It\'s like having a deed to a digital house.',
            mediaUrl: '/assets/nft-art.png'
          },
          {
            id: 'nft-3',
            type: 'interactive',
            content: 'Even though people can copy and screenshot NFT art, only the owner has the REAL one — just like anyone can take a photo of the Mona Lisa, but the Louvre owns the actual painting. The blockchain is the proof!'
          }
        ],
        quiz: [
          {
            id: 'nft-q1',
            text: 'NFT stands for...',
            options: ['Nice Funny Thing', 'Non-Fungible Token', 'New Fast Technology', 'Not For Trade'],
            correctIndex: 1,
            difficulty: 1
          },
          {
            id: 'nft-q2',
            text: 'What makes an NFT special?',
            options: ['It\'s free', 'It\'s one-of-a-kind and ownable', 'It can be copied by anyone', 'It\'s invisible'],
            correctIndex: 1,
            difficulty: 2
          },
          {
            id: 'nft-q3',
            text: 'Where is NFT ownership recorded?',
            options: ['On paper', 'On the blockchain', 'In a notebook', 'In your pocket'],
            correctIndex: 1,
            difficulty: 1
          },
          {
            id: 'nft-q4',
            text: 'Can people screenshot NFT art?',
            options: ['No, it\'s impossible', 'Yes, but they don\'t own the real one', 'Only on weekends', 'Only artists can'],
            correctIndex: 1,
            difficulty: 3
          },
          {
            id: 'nft-q5',
            text: 'NFTs are like digital...',
            options: ['Bank accounts', 'Trading cards or collectibles', 'Search engines', 'Textbooks'],
            correctIndex: 1,
            difficulty: 1
          }
        ],
        xpReward: 125,
        badgeId: 'builder'
      }
    ]
  }
];

export const useGameStore = create<GameState>((set, get) => ({
  screen: 'landing',
  student: {
    name: 'BlockQuest Student',
    level: 1,
    xp: 0,
    streak: 0,
    totalLessonsCompleted: 0,
    topicMastery: {},
    completedLessons: [],
    achievements: []
  },
  currentLesson: null,
  currentSlideIndex: 0,
  quizAnswers: [],
  currentQuizQuestion: 0,
  lastScore: 0,
  unlockedBadge: null,

  setScreen: (screen) => set({ screen }),
  
  selectLesson: (lesson) => set({ 
    currentLesson: lesson, 
    currentSlideIndex: 0,
    quizAnswers: [],
    currentQuizQuestion: 0,
    lastScore: 0,
    unlockedBadge: null,
    screen: 'lesson' 
  }),
  
  nextSlide: () => {
    const { currentLesson, currentSlideIndex } = get();
    if (!currentLesson) return;
    if (currentSlideIndex < currentLesson.slides.length - 1) {
      set({ currentSlideIndex: currentSlideIndex + 1 });
    } else {
      set({ screen: 'quiz', currentQuizQuestion: 0, quizAnswers: [] });
    }
  },
  
  prevSlide: () => {
    const { currentSlideIndex } = get();
    if (currentSlideIndex > 0) {
      set({ currentSlideIndex: currentSlideIndex - 1 });
    }
  },
  
  answerQuestion: (answerIndex) => {
    const { currentQuizQuestion, quizAnswers } = get();
    const newAnswers = [...quizAnswers, answerIndex];
    set({ quizAnswers: newAnswers, currentQuizQuestion: currentQuizQuestion + 1 });
  },
  
  completeQuiz: () => {
    const { currentLesson, quizAnswers, student } = get();
    if (!currentLesson) return;
    
    let correct = 0;
    quizAnswers.forEach((answer, i) => {
      if (currentLesson.quiz[i] && answer === currentLesson.quiz[i].correctIndex) {
        correct++;
      }
    });
    
    const score = Math.round((correct / currentLesson.quiz.length) * 100);
    const isPerfect = score === 100;
    
    // Calculate XP with bonus
    let xpEarned = currentLesson.xpReward;
    if (isPerfect) xpEarned += 25;
    
    // Update mastery
    const topicMastery = { ...student.topicMastery };
    const currentMastery = topicMastery[currentLesson.topicId] || 0;
    const newMastery = Math.min(100, currentMastery + (score >= 80 ? 15 : score >= 60 ? 10 : 5));
    topicMastery[currentLesson.topicId] = newMastery;
    
    // Check achievements
    const newAchievements = [...student.achievements];
    const unlockedBadges: Achievement[] = [];
    
    if (currentLesson.badgeId && !newAchievements.includes(currentLesson.badgeId)) {
      newAchievements.push(currentLesson.badgeId);
      const badge = achievements.find(a => a.id === currentLesson.badgeId);
      if (badge) unlockedBadges.push(badge);
    }
    
    if (isPerfect && !newAchievements.includes('crypto-whiz')) {
      newAchievements.push('crypto-whiz');
      const badge = achievements.find(a => a.id === 'crypto-whiz');
      if (badge) unlockedBadges.push(badge);
    }
    
    const newTotalLessons = student.totalLessonsCompleted + 1;
    if (newTotalLessons === 1 && !newAchievements.includes('first-block')) {
      newAchievements.push('first-block');
      const badge = achievements.find(a => a.id === 'first-block');
      if (badge) unlockedBadges.push(badge);
    }
    
    const newXp = student.xp + xpEarned;
    const newLevel = getLevelFromXp(newXp);
    const newStreak = student.streak + 1;
    
    const completedLessons = [...student.completedLessons];
    if (!completedLessons.includes(currentLesson.id)) {
      completedLessons.push(currentLesson.id);
    }
    
    set({
      lastScore: score,
      unlockedBadge: unlockedBadges.length > 0 ? unlockedBadges[0] : null,
      student: {
        ...student,
        xp: newXp,
        level: newLevel,
        streak: newStreak,
        totalLessonsCompleted: newTotalLessons,
        topicMastery,
        completedLessons,
        achievements: newAchievements
      },
      screen: 'result'
    });
  },
  
  startLesson: () => set({ screen: 'lesson' }),
  
  resetQuiz: () => set({ 
    quizAnswers: [], 
    currentQuizQuestion: 0,
    screen: 'lesson',
    currentSlideIndex: 0
  })
}));
