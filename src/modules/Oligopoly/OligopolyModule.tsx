import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Target,
  GitBranch,
  Handshake,
  Swords,
  TrendingUp,
  ClipboardList,
} from 'lucide-react';
import Introduction from './sections/Introduction';
import GameTheoryBasics from './sections/GameTheoryBasics';
import PrisonersDilemma from './sections/PrisonersDilemma';
import CournotModel from './sections/CournotModel';
import BertrandModel from './sections/BertrandModel';
import Collusion from './sections/Collusion';
import QuizModal from '../../components/QuizModal';
import { oligopolyQuestions } from './questions';

const sections = [
  {
    id: 'introduction',
    title: 'Introduction to Oligopoly',
    icon: Users,
    component: Introduction,
  },
  {
    id: 'game-theory',
    title: 'Game Theory Basics',
    icon: GitBranch,
    component: GameTheoryBasics,
  },
  {
    id: 'prisoners-dilemma',
    title: "Prisoner's Dilemma",
    icon: Swords,
    component: PrisonersDilemma,
  },
  {
    id: 'cournot',
    title: 'Cournot Competition',
    icon: TrendingUp,
    component: CournotModel,
  },
  {
    id: 'bertrand',
    title: 'Bertrand Competition',
    icon: Target,
    component: BertrandModel,
  },
  {
    id: 'collusion',
    title: 'Collusion & Cartels',
    icon: Handshake,
    component: Collusion,
  },
];

interface OligopolyModuleProps {
  initialSection?: number;
}

const OligopolyModule: React.FC<OligopolyModuleProps> = ({ initialSection }) => {
  const [currentSection, setCurrentSection] = useState(0);
  const [quizModalOpen, setQuizModalOpen] = useState(false);

  useEffect(() => {
    if (initialSection !== undefined && initialSection >= 0 && initialSection < sections.length) {
      setCurrentSection(initialSection);
    }
  }, [initialSection]);

  const CurrentComponent = sections[currentSection].component;

  const handleNavigateToSection = (sectionIndex: number) => {
    if (sectionIndex >= 0 && sectionIndex < sections.length) {
      setCurrentSection(sectionIndex);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Sticky Navigation */}
      <div className="sticky top-0 z-10 bg-slate-900/95 backdrop-blur-sm border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            <h1 className="text-2xl font-bold text-white mb-4">
              Module 7: Oligopoly & Game Theory
            </h1>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {sections.map((section, index) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setCurrentSection(index)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all ${
                      currentSection === index
                        ? 'bg-gradient-to-r from-violet-500 to-purple-500 text-white shadow-lg'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{section.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            <CurrentComponent />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Indicator & Quiz Button */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3">
        {/* Quiz Button */}
        <motion.button
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          onClick={() => setQuizModalOpen(true)}
          className="bg-gradient-to-r from-violet-500 to-purple-500 text-white rounded-xl shadow-lg p-4 flex items-center gap-2 hover:from-violet-600 hover:to-purple-600 transition-all hover:scale-105"
        >
          <ClipboardList className="w-5 h-5" />
          <span className="font-semibold">Take Quiz</span>
        </motion.button>

        {/* Progress */}
        <div className="bg-slate-800 rounded-full shadow-lg px-4 py-2 border border-slate-700">
          <div className="text-sm font-medium text-slate-300">
            Section {currentSection + 1} of {sections.length}
          </div>
          <div className="w-32 h-1.5 bg-slate-700 rounded-full mt-2 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-300"
              style={{ width: `${((currentSection + 1) / sections.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Quiz Modal */}
      <QuizModal
        isOpen={quizModalOpen}
        onClose={() => setQuizModalOpen(false)}
        moduleTitle="Oligopoly & Game Theory"
        questions={oligopolyQuestions}
        onNavigateToSection={handleNavigateToSection}
      />
    </div>
  );
};

export default OligopolyModule;
