// --- Quiz Screen ---
function QuizScreen() {
  const { 
    currentLesson, 
    currentQuizQuestion, 
    answerQuestion, 
    completeQuiz, 
    resetQuiz,
    setScreen,
    quizAnswers
  } = useGameStore();
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  if (!currentLesson) {
    useEffect(() => {
      setScreen('dashboard');
    }, []);
    return null;
  }

  const question = currentLesson.quiz[currentQuizQuestion];
  const progress = (currentQuizQuestion / currentLesson.quiz.length) * 100;

  // Автоматически завершаем викторину когда ответили на все вопросы
  useEffect(() => {
    if (quizAnswers.length === currentLesson.quiz.length && currentQuizQuestion >= currentLesson.quiz.length) {
      completeQuiz();
    }
  }, [quizAnswers.length, currentQuizQuestion, currentLesson?.quiz.length, completeQuiz]);

  const handleAnswer = (index: number) => {
    if (showFeedback) return;
    
    setSelectedAnswer(index);
    const correct = index === question.correctIndex;
    setIsCorrect(correct);
    setShowFeedback(true);
    
    setTimeout(() => {
      answerQuestion(index);
      setSelectedAnswer(null);
      setShowFeedback(false);
    }, 1200);
  };

  // Показываем загрузку если нет вопроса
  if (!question && quizAnswers.length !== currentLesson.quiz.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#2D1B69] via-[#3D2589] to-[#2D1B69] pt-20 pb-12 px-4 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  if (!question) {
    return null;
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
                    disabled={showFeedback}
                    className={`p-4 rounded-xl font-bold text-left transition-all duration-200 ${buttonClass}`}
                    whileHover={!showFeedback ? { scale: 1.02 } : {}}
                    whileTap={!showFeedback ? { scale: 0.98 } : {}}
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
