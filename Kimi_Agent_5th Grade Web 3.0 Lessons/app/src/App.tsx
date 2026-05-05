import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Star, Trophy, Lock, ChevronRight, ChevronLeft, Home, 
  BookOpen, Zap, Target, Flame, ArrowRight, X, RotateCcw,
  CheckCircle2, XCircle, Award, Sparkles
} from 'lucide-react';
import { useGameStore, topics, achievements, getLevelName } from './store/gameStore';

// --- Confetti Component ---
function ConfettiEffect() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 3,
    color: ['#FFB800', '#5B3FD9', '#00D084', '#FF6B35', '#9B7BFF'][Math.floor(Math.random() * 5)]
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute w-3 h-3 rounded-sm"
          style={{ backgroundColor: p.color, left: `${p.x}%`, top: '-20px' }}
          animate={{
            y: ['0vh', '110vh'],
            rotate: [0, 720],
            opacity: [1, 1, 0]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  );
}

// --- Floating Particles Background ---
function FloatingParticles() {
  const particles = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 8 + Math.random() * 24,
    duration: 4 + Math.random() * 6,
    delay: Math.random() * 4
  }));

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full opacity-20"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: 'linear-gradient(135deg, #5B3FD9, #9B7BFF)'
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, 15, 0],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      ))}
    </div>
  );
}

// --- Top Navigation ---
function TopNav() {
  const { student, setScreen, screen } = useGameStore();
  const levelName = getLevelName(student.level);
  
  if (screen === 'landing') return null;

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#E8E0F5] px-4 py-3"
      initial={{ y: -60 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <button 
          onClick={() => setScreen('dashboard')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-[#5B3FD9] to-[#9B7BFF] rounded-xl flex items-center justify-center shadow-lg">
            <Zap className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg text-[#2D1B69] hidden sm:block" style={{ fontFamily: 'Nunito, sans-serif' }}>
            BlockQuest
          </span>
        </button>

        <div className="flex items-center gap-3 sm:gap-6">
          {/* Level Badge */}
          <div className="flex items-center gap-2 bg-[#F5F0FF] rounded-full px-3 py-1.5">
            <Trophy className="w-4 h-4 text-[#FFB800]" />
            <span className="text-sm font-bold text-[#2D1B69] hidden sm:inline">
              Lv.{student.level} {levelName}
            </span>
            <span className="text-sm font-bold text-[#2D1B69] sm:hidden">
              Lv.{student.level}
            </span>
          </div>

          {/* XP Display */}
          <div className="flex items-center gap-1.5 bg-[#FFF8E1] rounded-full px-3 py-1.5">
            <Star className="w-4 h-4 text-[#FFB800] fill-[#FFB800]" />
            <span className="text-sm font-bold text-[#1A1A2E]">{student.xp} XP</span>
          </div>

          {/* Streak */}
          {student.streak > 0 && (
            <div className="flex items-center gap-1.5 bg-orange-50 rounded-full px-3 py-1.5">
              <Flame className="w-4 h-4 text-orange-500" />
              <span className="text-sm font-bold text-orange-600">{student.streak}</span>
            </div>
          )}
        </div>
      </div>
    </motion.nav>
  );
}

// --- Landing Screen ---
function LandingScreen() {
  const { setScreen } = useGameStore();

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#F5F0FF] via-white to-[#E8E0F5]">
      <FloatingParticles />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-6"
        >
          <div className="relative inline-block">
            <img 
              src="/assets/block-character.png" 
              alt="Blocky mascot" 
              className="w-40 h-40 sm:w-52 sm:h-52 object-contain animate-float"
            />
            <motion.div 
              className="absolute -top-2 -right-2 bg-[#FFB800] text-white rounded-full px-3 py-1 text-sm font-bold shadow-lg"
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Web 3.0!
            </motion.div>
          </div>
        </motion.div>

        <motion.h1 
          className="text-4xl sm:text-6xl font-black text-[#2D1B69] mb-4"
          style={{ fontFamily: 'Nunito, sans-serif' }}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          BlockQuest
        </motion.h1>

        <motion.p 
          className="text-lg sm:text-xl text-[#6B6B8D] mb-2 max-w-md"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          Your Adventure into Web 3.0!
        </motion.p>

        <motion.p 
          className="text-sm sm:text-base text-[#8B8BAD] mb-8 max-w-sm"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          Learn blockchain, NFTs, and the future of the internet through fun, adaptive lessons!
        </motion.p>

        <motion.button
          onClick={() => setScreen('dashboard')}
          className="btn-primary text-lg px-10 py-4 rounded-2xl flex items-center gap-3"
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <Sparkles className="w-5 h-5" />
          Start Your Journey
          <ArrowRight className="w-5 h-5" />
        </motion.button>

        <motion.div 
          className="mt-12 flex items-center gap-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex flex-col items-center gap-1">
            <BookOpen className="w-6 h-6 text-[#5B3FD9]" />
            <span className="text-xs text-[#6B6B8D]">5 Lessons</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Target className="w-6 h-6 text-[#FF6B35]" />
            <span className="text-xs text-[#6B6B8D]">Adaptive</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Award className="w-6 h-6 text-[#FFB800]" />
            <span className="text-xs text-[#6B6B8D]">Badges</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// --- Dashboard Screen ---
function DashboardScreen() {
  const { student, setScreen, selectLesson } = useGameStore();
  const levelName = getLevelName(student.level);
  
  const totalLessons = topics.reduce((acc, t) => acc + t.lessons.length, 0);
  const progress = Math.round((student.completedLessons.length / totalLessons) * 100);
  
  const getNextLesson = () => {
    for (const topic of topics) {
      for (const lesson of topic.lessons) {
        if (!student.completedLessons.includes(lesson.id)) {
          return lesson;
        }
      }
    }
    return null;
  };

  const nextLesson = getNextLesson();

  return (
    <div className="min-h-screen bg-[#F5F0FF] pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h2 className="text-3xl font-black text-[#2D1B69] mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Welcome back, Explorer!
          </h2>
          <p className="text-[#6B6B8D]">Continue your Web 3.0 adventure</p>
        </motion.div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: 'Level', value: `${student.level} ${levelName}`, icon: Trophy, color: 'bg-[#FFF8E1] text-[#FFB800]' },
            { label: 'XP Points', value: `${student.xp}`, icon: Star, color: 'bg-[#F5F0FF] text-[#5B3FD9]' },
            { label: 'Lessons Done', value: `${student.totalLessonsCompleted}`, icon: BookOpen, color: 'bg-[#E8F8F0] text-[#00D084]' },
            { label: 'Streak', value: `${student.streak} day${student.streak !== 1 ? 's' : ''}`, icon: Flame, color: 'bg-orange-50 text-orange-500' },
          ].map((stat, i) => (
            <motion.div 
              key={stat.label}
              className="card-glass p-4 flex items-center gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#6B6B8D]">{stat.label}</p>
                <p className="font-bold text-[#1A1A2E] text-sm">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall Progress */}
        <motion.div 
          className="card-glass p-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-[#1A1A2E]">Overall Progress</span>
            <span className="font-bold text-[#5B3FD9]">{progress}%</span>
          </div>
          <div className="w-full h-3 bg-[#F5F0FF] rounded-full overflow-hidden">
            <motion.div 
              className="h-full rounded-full progress-shimmer"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
          <p className="text-xs text-[#6B6B8D] mt-2">
            {student.completedLessons.length} of {totalLessons} lessons completed
          </p>
        </motion.div>

        {/* Continue Learning */}
        {nextLesson && (
          <motion.div 
            className="mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <h3 className="text-xl font-bold text-[#2D1B69] mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Continue Learning
            </h3>
            <div 
              onClick={() => selectLesson(nextLesson)}
              className="card-glass p-6 flex items-center gap-4 cursor-pointer hover:shadow-xl transition-all duration-300 group"
            >
              <img src={nextLesson.icon} alt={nextLesson.title} className="w-16 h-16 object-contain" />
              <div className="flex-1">
                <h4 className="font-bold text-[#1A1A2E] group-hover:text-[#5B3FD9] transition-colors">
                  {nextLesson.title}
                </h4>
                <p className="text-sm text-[#6B6B8D]">{nextLesson.description}</p>
              </div>
              <ChevronRight className="w-6 h-6 text-[#5B3FD9] group-hover:translate-x-1 transition-transform" />
            </div>
          </motion.div>
        )}

        {/* Topics */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-[#2D1B69] mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
            Learning Topics
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {topics.map((topic, i) => {
              const completedInTopic = topic.lessons.filter(l => student.completedLessons.includes(l.id)).length;
              const topicProgress = Math.round((completedInTopic / topic.lessons.length) * 100);
              const mastery = student.topicMastery[topic.id] || 0;
              
              return (
                <motion.div 
                  key={topic.id}
                  className="card-glass p-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-bold text-[#1A1A2E]">{topic.title}</h4>
                    <span className="text-xs font-bold text-[#5B3FD9] bg-[#F5F0FF] px-2 py-1 rounded-full">
                      {completedInTopic}/{topic.lessons.length}
                    </span>
                  </div>
                  <p className="text-sm text-[#6B6B8D] mb-3">{topic.description}</p>
                  
                  <div className="w-full h-2 bg-[#F5F0FF] rounded-full mb-2">
                    <div 
                      className="h-full rounded-full bg-[#5B3FD9] transition-all duration-500"
                      style={{ width: `${topicProgress}%` }}
                    />
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#6B6B8D]">Topic Mastery: {mastery}%</span>
                    <button 
                      onClick={() => setScreen('lessonSelect')}
                      className="text-sm font-bold text-[#5B3FD9] hover:underline"
                    >
                      View Lessons →
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Achievements Preview */}
        {student.achievements.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <h3 className="text-xl font-bold text-[#2D1B69] mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Your Achievements
            </h3>
            <div className="flex gap-3 flex-wrap">
              {student.achievements.map(achId => {
                const ach = achievements.find(a => a.id === achId);
                if (!ach) return null;
                return (
                  <div key={ach.id} className="card-glass p-3 flex items-center gap-3">
                    <img src={ach.icon} alt={ach.name} className="w-10 h-10 object-contain" />
                    <div>
                      <p className="font-bold text-sm text-[#1A1A2E]">{ach.name}</p>
                      <p className="text-xs text-[#6B6B8D]">{ach.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

// --- Lesson Select Screen ---
function LessonSelectScreen() {
  const { student, selectLesson, setScreen } = useGameStore();

  return (
    <div className="min-h-screen bg-[#F5F0FF] pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div className="mb-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <button 
            onClick={() => setScreen('dashboard')}
            className="flex items-center gap-2 text-[#6B6B8D] hover:text-[#5B3FD9] transition-colors mb-4"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Dashboard
          </button>
          <h2 className="text-3xl font-black text-[#2D1B69]" style={{ fontFamily: 'Nunito, sans-serif' }}>
            All Lessons
          </h2>
        </motion.div>

        <div className="space-y-8">
          {topics.map((topic, ti) => (
            <motion.div 
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: ti * 0.15 }}
            >
              <h3 className="text-xl font-bold text-[#2D1B69] mb-4" style={{ fontFamily: 'Nunito, sans-serif' }}>
                {topic.title}
              </h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {topic.lessons.map((lesson, li) => {
                  const isCompleted = student.completedLessons.includes(lesson.id);
                  const isLocked = !isCompleted && li > 0 && !student.completedLessons.includes(topic.lessons[li - 1].id);
                  
                  return (
                    <motion.div
                      key={lesson.id}
                      className={`card-glass p-5 relative overflow-hidden ${
                        isLocked ? 'opacity-60' : 'cursor-pointer hover:shadow-xl hover:-translate-y-1'
                      } transition-all duration-300`}
                      onClick={() => !isLocked && selectLesson(lesson)}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: isLocked ? 0.6 : 1, y: 0 }}
                      transition={{ delay: ti * 0.15 + li * 0.1 }}
                    >
                      {isCompleted && (
                        <div className="absolute top-3 right-3 w-8 h-8 bg-[#00D084] rounded-full flex items-center justify-center">
                          <CheckCircle2 className="w-5 h-5 text-white" />
                        </div>
                      )}
                      {isLocked && (
                        <div className="absolute top-3 right-3 w-8 h-8 bg-[#E8E0F5] rounded-full flex items-center justify-center">
                          <Lock className="w-4 h-4 text-[#6B6B8D]" />
                        </div>
                      )}
                      
                      <img src={lesson.icon} alt={lesson.title} className="w-16 h-16 object-contain mb-3" />
                      <h4 className="font-bold text-[#1A1A2E] mb-1">{lesson.title}</h4>
                      <p className="text-sm text-[#6B6B8D] mb-3">{lesson.description}</p>
                      <div className="flex items-center gap-2">
                        <Zap className="w-4 h-4 text-[#FFB800]" />
                        <span className="text-sm font-bold text-[#FFB800]">{lesson.xpReward} XP</span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Lesson Screen ---
function LessonScreen() {
  const { currentLesson, currentSlideIndex, nextSlide, prevSlide, setScreen } = useGameStore();
  
  if (!currentLesson) return null;
  
  const slide = currentLesson.slides[currentSlideIndex];
  const progress = ((currentSlideIndex + 1) / currentLesson.slides.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0FF] via-white to-[#E8E0F5] pt-20 pb-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-[#2D1B69]">{currentLesson.title}</span>
            <span className="text-sm text-[#6B6B8D]">
              {currentSlideIndex + 1} / {currentLesson.slides.length}
            </span>
          </div>
          <div className="w-full h-3 bg-[#E8E0F5] rounded-full overflow-hidden">
            <motion.div 
              className="h-full rounded-full progress-shimmer"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>

        {/* Slide Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            className="card-glass p-8 min-h-[400px] flex flex-col"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {slide.type === 'image' && slide.mediaUrl && (
              <div className="flex justify-center mb-6">
                <img src={slide.mediaUrl} alt="Lesson visual" className="w-48 h-48 object-contain" />
              </div>
            )}
            
            <div className="flex-1 flex items-center">
              <p className="text-lg sm:text-xl leading-relaxed text-[#1A1A2E]" style={{ fontFamily: 'Nunito, sans-serif', fontWeight: 600 }}>
                {slide.content}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={prevSlide}
            disabled={currentSlideIndex === 0}
            className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-[#6B6B8D] hover:bg-white disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <div className="flex gap-2">
            {currentLesson.slides.map((_, i) => (
              <div 
                key={i}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  i === currentSlideIndex ? 'bg-[#5B3FD9] w-6' : 'bg-[#E8E0F5]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="btn-primary flex items-center gap-2"
          >
            {currentSlideIndex === currentLesson.slides.length - 1 ? (
              <>
                Start Quiz
                <ArrowRight className="w-5 h-5" />
              </>
            ) : (
              <>
                Next
                <ChevronRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Quit */}
        <button 
          onClick={() => setScreen('dashboard')}
          className="mt-4 text-sm text-[#6B6B8D] hover:text-[#FF4757] transition-colors flex items-center gap-1 mx-auto"
        >
          <X className="w-4 h-4" />
          Exit Lesson
        </button>
      </div>
    </div>
  );
}

// --- Quiz Screen ---
function QuizScreen() {
  const { 
    currentLesson, 
    currentQuizQuestion, 
    answerQuestion, 
    completeQuiz, 
    resetQuiz,
    setScreen,
    lastScore
  } = useGameStore();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  if (!currentLesson) {
    // Если нет текущего урока, возвращаемся на дашборд
    useEffect(() => {
      setScreen('dashboard');
    }, []);
    return null;
  }

  const question = currentLesson.quiz[currentQuizQuestion];
  const progress = ((currentQuizQuestion) / currentLesson.quiz.length) * 100;

  const handleAnswer = (index: number) => {
    if (showFeedback || isTransitioning) return;
    
    setSelectedAnswer(index);
    const correct = index === question.correctIndex;
    setIsCorrect(correct);
    setShowFeedback(true);
    
    setTimeout(() => {
      answerQuestion(index);
      setSelectedAnswer(null);
      setShowFeedback(false);
      
      // Проверяем, был ли это последний вопрос
      if (currentQuizQuestion + 1 >= currentLesson.quiz.length) {
        setIsTransitioning(true);
        // Даем время на анимацию перед завершением викторины
        setTimeout(() => {
          completeQuiz();
          // Убеждаемся, что переключение на экран результатов происходит
          setTimeout(() => {
            setScreen('result');
            setIsTransitioning(false);
          }, 100);
        }, 500);
      }
    }, 1200);
  };

  // Если викторина уже завершена (нет вопросов), показываем загрузку
  if (!question) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2D1B69] via-[#3D2589] to-[#2D1B69] pt-20 pb-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white">Loading results...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#2D1B69] via-[#3D2589] to-[#2D1B69] pt-20 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Quiz Header */}
        <motion.div className="mb-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-white" style={{ fontFamily: 'Nunito, sans-serif' }}>
              Quiz Arena
            </h3>
            <span className="text-sm text-white/70">
              Question {currentQuizQuestion + 1} of {currentLesson.quiz.length}
            </span>
          </div>
          <div className="w-full h-3 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              className="h-full rounded-full bg-[#FFB800]"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4 }}
            />
          </div>
        </motion.div>

        {/* Question */}
        <AnimatePresence mode="wait">
          <motion.div
            key={question.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6 border border-white/20">
              <p className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
                {question.text}
              </p>
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-[#FFB800]" />
                <span className="text-xs text-[#FFB800]">Difficulty: {question.difficulty}/5</span>
              </div>
            </div>

            {/* Answer Options */}
            <div className="grid sm:grid-cols-2 gap-3">
              {question.options.map((option, i) => {
                let buttonClass = 'bg-white/10 hover:bg-white/20 text-white border border-white/20';
                
                if (showFeedback) {
                  if (i === question.correctIndex) {
                    buttonClass = 'bg-[#00D084] text-white border-[#00D084]';
                  } else if (i === selectedAnswer && !isCorrect) {
                    buttonClass = 'bg-[#FF4757] text-white border-[#FF4757]';
                  } else {
                    buttonClass = 'bg-white/5 text-white/50 border-white/10';
                  }
                }

                return (
                  <motion.button
                    key={i}
                    onClick={() => handleAnswer(i)}
                    disabled={showFeedback || isTransitioning}
                    className={`p-4 rounded-xl font-bold text-left transition-all duration-200 ${buttonClass}`}
                    whileHover={!showFeedback && !isTransitioning ? { scale: 1.02 } : {}}
                    whileTap={!showFeedback && !isTransitioning ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                        showFeedback && i === question.correctIndex 
                          ? 'bg-white/30' 
                          : showFeedback && i === selectedAnswer && !isCorrect
                          ? 'bg-white/30'
                          : 'bg-white/10'
                      }`}>
                        {showFeedback && i === question.correctIndex ? (
                          <CheckCircle2 className="w-5 h-5" />
                        ) : showFeedback && i === selectedAnswer && !isCorrect ? (
                          <XCircle className="w-5 h-5" />
                        ) : (
                          String.fromCharCode(65 + i)
                        )}
                      </div>
                      <span>{option}</span>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Feedback Message */}
        <AnimatePresence>
          {showFeedback && (
            <motion.div
              className={`mt-6 p-4 rounded-xl text-center font-bold text-lg ${
                isCorrect ? 'bg-[#00D084]/20 text-[#00D084]' : 'bg-[#FF4757]/20 text-[#FF4757]'
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {isCorrect ? '🎉 Correct! Well done!' : '❌ Not quite. The correct answer is highlighted.'}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quit */}
        <button 
          onClick={() => {
            resetQuiz();
            setScreen('dashboard');
          }}
          className="mt-6 text-sm text-white/50 hover:text-white/80 transition-colors flex items-center gap-1 mx-auto"
        >
          <RotateCcw className="w-4 h-4" />
          Exit Quiz
        </button>
      </div>
    </div>
  );
}
// --- Result Screen ---
function ResultScreen() {
  const { lastScore, currentLesson, setScreen, student } = useGameStore();
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowConfetti(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!currentLesson) return null;

  const isPerfect = lastScore === 100;
  const isPassing = lastScore >= 60;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F0FF] via-white to-[#E8E0F5] pt-20 pb-12 px-4">
      {showConfetti && <ConfettiEffect />}
      
      <div className="max-w-lg mx-auto text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className={`w-24 h-24 rounded-full mx-auto mb-6 flex items-center justify-center ${
            isPassing ? 'bg-[#00D084]' : 'bg-[#FF4757]'
          }`}>
            {isPassing ? (
              <CheckCircle2 className="w-12 h-12 text-white" />
            ) : (
              <XCircle className="w-12 h-12 text-white" />
            )}
          </div>

          <h2 className="text-3xl font-black text-[#2D1B69] mb-2" style={{ fontFamily: 'Nunito, sans-serif' }}>
            {isPassing ? 'Quiz Complete!' : 'Keep Learning!'}
          </h2>

          <div className="card-glass p-6 mb-6">
            <div className="text-5xl font-black text-[#5B3FD9] mb-2 font-game">
              {lastScore}%
            </div>
            <p className="text-[#6B6B8D] mb-4">
              You got {Math.round((lastScore / 100) * currentLesson.quiz.length)} out of {currentLesson.quiz.length} correct
            </p>
            
            {isPerfect && (
              <div className="bg-[#FFB800]/10 rounded-xl p-3 mb-4">
                <p className="text-[#FFB800] font-bold">⭐ Perfect Score! +25 Bonus XP!</p>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 text-[#5B3FD9]">
              <Zap className="w-5 h-5" />
              <span className="font-bold">+{currentLesson.xpReward + (isPerfect ? 25 : 0)} XP earned</span>
            </div>
          </div>

          {/* Badge Unlocked */}
          {student.achievements.length > 0 && (
            <motion.div 
              className="mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-sm text-[#6B6B8D] mb-3">Achievements Unlocked</p>
              <div className="flex justify-center gap-3 flex-wrap">
                {student.achievements.slice(-2).map(achId => {
                  const ach = achievements.find(a => a.id === achId);
                  if (!ach) return null;
                  return (
                    <motion.div 
                      key={ach.id}
                      className="card-glass p-3 flex items-center gap-3"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.7, type: 'spring' }}
                    >
                      <img src={ach.icon} alt={ach.name} className="w-12 h-12 object-contain" />
                      <div className="text-left">
                        <p className="font-bold text-sm text-[#1A1A2E]">{ach.name}</p>
                        <p className="text-xs text-[#6B6B8D]">{ach.description}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button 
              onClick={() => setScreen('dashboard')}
              className="btn-primary flex items-center justify-center gap-2"
            >
              <Home className="w-5 h-5" />
              Back to Dashboard
            </button>
            <button 
              onClick={() => setScreen('lessonSelect')}
              className="btn-gold flex items-center justify-center gap-2"
            >
              <BookOpen className="w-5 h-5" />
              More Lessons
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// --- Main App Component ---
export default function App() {
  const { screen } = useGameStore();

  const renderScreen = () => {
    switch (screen) {
      case 'landing': return <LandingScreen />;
      case 'dashboard': return <DashboardScreen />;
      case 'lessonSelect': return <LessonSelectScreen />;
      case 'lesson': return <LessonScreen />;
      case 'quiz': return <QuizScreen />;
      case 'result': return <ResultScreen />;
      default: return <LandingScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F0FF]">
      <TopNav />
      <AnimatePresence mode="wait">
        <motion.div
          key={screen}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
