import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, CheckCircle, XCircle, ChevronRight, Award, RotateCcw, ExternalLink, HelpCircle } from 'lucide-react';

// Generic QuizQuestion interface that works for all modules
export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswers: number[];
  isMultiSelect: boolean;
  difficulty: 'easy' | 'medium' | 'hard';
  explanation: string;
  sectionLink: { sectionIndex: number; sectionName: string };
}

interface QuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  moduleTitle: string;
  questions: QuizQuestion[];
  onNavigateToSection?: (sectionIndex: number) => void;
}

type QuizState = 'setup' | 'playing' | 'review' | 'finished';
type Difficulty = 'easy' | 'medium' | 'hard' | 'mixed';

// Helper function to get questions by difficulty from provided questions
const getQuestionsByDifficulty = (allQuestions: QuizQuestion[], difficulty: 'easy' | 'medium' | 'hard'): QuizQuestion[] => {
  return allQuestions.filter(q => q.difficulty === difficulty);
};

// Helper function to get random questions with difficulty distribution
const selectRandomQuestions = (
  allQuestions: QuizQuestion[],
  count: number,
  selectedDifficulty: Difficulty
): QuizQuestion[] => {
  // If a specific difficulty is selected (not mixed), return ONLY questions of that difficulty
  if (selectedDifficulty !== 'mixed') {
    const filteredQuestions = getQuestionsByDifficulty(allQuestions, selectedDifficulty);
    return [...filteredQuestions].sort(() => Math.random() - 0.5).slice(0, count);
  }

  // Mixed mode: 20% easy, 50% medium, 30% hard
  const easyCount = Math.round(count * 0.2);
  const mediumCount = Math.round(count * 0.5);
  const hardCount = count - easyCount - mediumCount;

  const easyQuestions = [...getQuestionsByDifficulty(allQuestions, 'easy')].sort(() => Math.random() - 0.5).slice(0, easyCount);
  const mediumQuestions = [...getQuestionsByDifficulty(allQuestions, 'medium')].sort(() => Math.random() - 0.5).slice(0, mediumCount);
  const hardQuestions = [...getQuestionsByDifficulty(allQuestions, 'hard')].sort(() => Math.random() - 0.5).slice(0, hardCount);

  return [...easyQuestions, ...mediumQuestions, ...hardQuestions].sort(() => Math.random() - 0.5);
};

interface AnswerState {
  questionId: number;
  selectedAnswers: number[];
  isCorrect: boolean;
  hasAnswered: boolean;
}

const QuizModal = ({ isOpen, onClose, moduleTitle, questions: allModuleQuestions, onNavigateToSection }: QuizModalProps) => {
  // Setup state
  const [questionCount, setQuestionCount] = useState(10);
  const [difficulty, setDifficulty] = useState<Difficulty>('mixed');

  // Quiz state
  const [quizState, setQuizState] = useState<QuizState>('setup');
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerState[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  // Reset when modal opens
  useEffect(() => {
    if (isOpen) {
      setQuizState('setup');
      setQuestions([]);
      setCurrentQuestionIndex(0);
      setAnswers([]);
      setSelectedAnswers([]);
      setShowExplanation(false);
    }
  }, [isOpen]);

  const startQuiz = () => {
    const selectedQuestions = selectRandomQuestions(allModuleQuestions, questionCount, difficulty);
    setQuestions(selectedQuestions);
    setAnswers(selectedQuestions.map(q => ({
      questionId: q.id,
      selectedAnswers: [],
      isCorrect: false,
      hasAnswered: false
    })));
    setQuizState('playing');
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setShowExplanation(false);
  };

  const currentQuestion = questions[currentQuestionIndex];
  const currentAnswer = answers[currentQuestionIndex];

  const toggleAnswer = (optionIndex: number) => {
    if (showExplanation) return; // Can't change after submitting

    if (currentQuestion.isMultiSelect) {
      setSelectedAnswers(prev =>
        prev.includes(optionIndex)
          ? prev.filter(i => i !== optionIndex)
          : [...prev, optionIndex]
      );
    } else {
      setSelectedAnswers([optionIndex]);
    }
  };

  const submitAnswer = () => {
    const isCorrect =
      selectedAnswers.length === currentQuestion.correctAnswers.length &&
      selectedAnswers.every(a => currentQuestion.correctAnswers.includes(a));

    setAnswers(prev => prev.map((a, i) =>
      i === currentQuestionIndex
        ? { ...a, selectedAnswers, isCorrect, hasAnswered: true }
        : a
    ));
    setShowExplanation(true);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setSelectedAnswers([]);
      setShowExplanation(false);
    } else {
      setQuizState('finished');
    }
  };

  const handleNavigateToSection = (sectionIndex: number) => {
    if (onNavigateToSection) {
      onNavigateToSection(sectionIndex);
      onClose();
    }
  };

  const restartQuiz = () => {
    setQuizState('setup');
    setQuestions([]);
    setCurrentQuestionIndex(0);
    setAnswers([]);
    setSelectedAnswers([]);
    setShowExplanation(false);
  };

  // Calculate score
  const correctCount = answers.filter(a => a.isCorrect).length;
  const totalQuestions = questions.length;
  const scorePercentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Difficulty colors
  const difficultyColors = {
    easy: 'bg-green-100 text-green-700 border-green-300',
    medium: 'bg-amber-100 text-amber-700 border-amber-300',
    hard: 'bg-red-100 text-red-700 border-red-300'
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold">Quiz: {moduleTitle}</h2>
                {quizState === 'playing' && (
                  <p className="text-indigo-200 text-sm">
                    Question {currentQuestionIndex + 1} of {questions.length}
                  </p>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/20 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {quizState === 'playing' && (
              <div className="mt-3 bg-white/20 rounded-full h-2">
                <motion.div
                  className="bg-white rounded-full h-2"
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
                />
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
            {/* Setup Screen */}
            {quizState === 'setup' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Questions
                  </label>
                  <div className="flex gap-2">
                    {[5, 10, 15, 20, 25].map(n => (
                      <button
                        key={n}
                        onClick={() => setQuestionCount(n)}
                        className={`px-4 py-2 rounded-lg font-medium transition-all ${
                          questionCount === n
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {n}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Difficulty Level
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: 'easy', label: 'Easy', desc: 'Basic definitions and concepts only' },
                      { value: 'medium', label: 'Medium', desc: 'Calculations and applied concepts' },
                      { value: 'hard', label: 'Hard', desc: 'Complex problems and proofs' },
                      { value: 'mixed', label: 'Mixed', desc: '20% easy, 50% medium, 30% hard' }
                    ].map(d => (
                      <button
                        key={d.value}
                        onClick={() => setDifficulty(d.value as Difficulty)}
                        className={`p-3 rounded-lg border-2 text-left transition-all ${
                          difficulty === d.value
                            ? 'border-indigo-600 bg-indigo-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <span className="font-medium text-gray-900">{d.label}</span>
                        <p className="text-xs text-gray-500">{d.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-gray-800 mb-2">Quiz Info</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>- Some questions have multiple correct answers (checkboxes)</li>
                    <li>- Immediate feedback after each question</li>
                    <li>- Links to relevant content for review</li>
                  </ul>
                </div>

                <button
                  onClick={startQuiz}
                  className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-indigo-700 hover:to-purple-700 transition-all"
                >
                  <Play className="w-5 h-5" />
                  Start Quiz
                </button>
              </div>
            )}

            {/* Playing Screen */}
            {quizState === 'playing' && currentQuestion && (
              <div className="space-y-4">
                {/* Difficulty Badge */}
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${difficultyColors[currentQuestion.difficulty]}`}>
                    {currentQuestion.difficulty.charAt(0).toUpperCase() + currentQuestion.difficulty.slice(1)}
                  </span>
                  {currentQuestion.isMultiSelect && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 border border-blue-300">
                      Select all that apply
                    </span>
                  )}
                </div>

                {/* Question */}
                <h3 className="text-lg font-medium text-gray-900 whitespace-pre-line">
                  {currentQuestion.question}
                </h3>

                {/* Options */}
                <div className="space-y-2">
                  {currentQuestion.options.map((option, index) => {
                    const isSelected = selectedAnswers.includes(index);
                    const isCorrect = currentQuestion.correctAnswers.includes(index);
                    const showResult = showExplanation;

                    let bgColor = 'bg-white hover:bg-gray-50';
                    let borderColor = 'border-gray-200';
                    let textColor = 'text-gray-700';

                    if (showResult) {
                      if (isCorrect) {
                        bgColor = 'bg-green-50';
                        borderColor = 'border-green-500';
                        textColor = 'text-green-700';
                      } else if (isSelected && !isCorrect) {
                        bgColor = 'bg-red-50';
                        borderColor = 'border-red-500';
                        textColor = 'text-red-700';
                      }
                    } else if (isSelected) {
                      bgColor = 'bg-indigo-50';
                      borderColor = 'border-indigo-500';
                      textColor = 'text-indigo-700';
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => toggleAnswer(index)}
                        disabled={showExplanation}
                        className={`w-full p-3 rounded-lg border-2 text-left transition-all flex items-center gap-3 ${bgColor} ${borderColor} ${textColor} ${showExplanation ? 'cursor-default' : 'cursor-pointer'}`}
                      >
                        <span className={`w-6 h-6 rounded-${currentQuestion.isMultiSelect ? 'md' : 'full'} border-2 flex items-center justify-center flex-shrink-0 ${
                          showResult && isCorrect ? 'border-green-500 bg-green-500' :
                          showResult && isSelected && !isCorrect ? 'border-red-500 bg-red-500' :
                          isSelected ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                        }`}>
                          {showResult && isCorrect && <CheckCircle className="w-4 h-4 text-white" />}
                          {showResult && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-white" />}
                          {!showResult && isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                        </span>
                        <span className="flex-1">{option}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Explanation */}
                {showExplanation && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-lg border-2 ${currentAnswer?.isCorrect ? 'bg-green-50 border-green-200' : 'bg-amber-50 border-amber-200'}`}
                  >
                    <div className="flex items-start gap-3">
                      {currentAnswer?.isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <HelpCircle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p className={`font-semibold ${currentAnswer?.isCorrect ? 'text-green-800' : 'text-amber-800'}`}>
                          {currentAnswer?.isCorrect ? 'Correct!' : 'Not quite right'}
                        </p>
                        <p className="text-gray-700 mt-1">{currentQuestion.explanation}</p>
                        <button
                          onClick={() => handleNavigateToSection(currentQuestion.sectionLink.sectionIndex)}
                          className="mt-2 text-indigo-600 hover:text-indigo-800 text-sm font-medium flex items-center gap-1"
                        >
                          <ExternalLink className="w-4 h-4" />
                          Review: {currentQuestion.sectionLink.sectionName}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Action Button */}
                <div className="pt-2">
                  {!showExplanation ? (
                    <button
                      onClick={submitAnswer}
                      disabled={selectedAnswers.length === 0}
                      className="w-full py-3 bg-indigo-600 text-white rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-indigo-700 transition-all"
                    >
                      Submit Answer
                    </button>
                  ) : (
                    <button
                      onClick={nextQuestion}
                      className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-semibold flex items-center justify-center gap-2 hover:from-indigo-700 hover:to-purple-700 transition-all"
                    >
                      {currentQuestionIndex < questions.length - 1 ? (
                        <>
                          Next Question
                          <ChevronRight className="w-5 h-5" />
                        </>
                      ) : (
                        <>
                          See Results
                          <Award className="w-5 h-5" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Finished Screen */}
            {quizState === 'finished' && (
              <div className="space-y-6 text-center">
                <div className="py-4">
                  <div className={`w-24 h-24 mx-auto rounded-full flex items-center justify-center ${
                    scorePercentage >= 80 ? 'bg-green-100' :
                    scorePercentage >= 60 ? 'bg-amber-100' : 'bg-red-100'
                  }`}>
                    <Award className={`w-12 h-12 ${
                      scorePercentage >= 80 ? 'text-green-600' :
                      scorePercentage >= 60 ? 'text-amber-600' : 'text-red-600'
                    }`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mt-4">Quiz Complete!</h3>
                  <p className="text-gray-600">Here's how you did:</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <div className="text-5xl font-bold text-indigo-600 mb-2">{scorePercentage}%</div>
                  <p className="text-gray-600">
                    {correctCount} out of {totalQuestions} correct
                  </p>
                </div>

                {/* Score breakdown by difficulty */}
                <div className="grid grid-cols-3 gap-3">
                  {(['easy', 'medium', 'hard'] as const).map(diff => {
                    const diffQuestions = answers.filter((_a, i) => questions[i].difficulty === diff);
                    const diffCorrect = diffQuestions.filter(ans => ans.isCorrect).length;
                    const diffTotal = diffQuestions.length;
                    return (
                      <div key={diff} className={`p-3 rounded-lg border ${difficultyColors[diff]}`}>
                        <div className="text-lg font-bold">{diffTotal > 0 ? `${diffCorrect}/${diffTotal}` : '-'}</div>
                        <div className="text-xs capitalize">{diff}</div>
                      </div>
                    );
                  })}
                </div>

                {/* Performance message */}
                <p className={`text-lg font-medium ${
                  scorePercentage >= 80 ? 'text-green-600' :
                  scorePercentage >= 60 ? 'text-amber-600' : 'text-red-600'
                }`}>
                  {scorePercentage >= 90 ? 'Excellent! You\'ve mastered this material!' :
                   scorePercentage >= 80 ? 'Great job! You have a solid understanding.' :
                   scorePercentage >= 70 ? 'Good work! Review the topics you missed.' :
                   scorePercentage >= 60 ? 'Not bad, but there\'s room for improvement.' :
                   'Keep studying! Review the material and try again.'}
                </p>

                {/* Missed questions review */}
                {correctCount < totalQuestions && (
                  <div className="text-left bg-amber-50 rounded-lg p-4 border border-amber-200">
                    <h4 className="font-semibold text-amber-800 mb-2">Review These Topics:</h4>
                    <ul className="space-y-1 text-sm">
                      {answers.filter(a => !a.isCorrect).map((a, idx) => {
                        const q = questions.find(q => q.id === a.questionId);
                        return q ? (
                          <li key={idx}>
                            <button
                              onClick={() => handleNavigateToSection(q.sectionLink.sectionIndex)}
                              className="text-amber-700 hover:text-amber-900 flex items-center gap-1"
                            >
                              <ExternalLink className="w-3 h-3" />
                              {q.sectionLink.sectionName}
                            </button>
                          </li>
                        ) : null;
                      }).filter((v, i, a) => a.findIndex(t => t?.key === v?.key) === i)}
                    </ul>
                  </div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={restartQuiz}
                    className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-gray-200 transition-all"
                  >
                    <RotateCcw className="w-5 h-5" />
                    Try Again
                  </button>
                  <button
                    onClick={onClose}
                    className="flex-1 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-all"
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuizModal;
