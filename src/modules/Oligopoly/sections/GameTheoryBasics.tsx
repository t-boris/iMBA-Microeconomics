import {
  GameTheoryIntro,
  GameTypes,
  NashEquilibrium,
  PayoffMatrixGames,
  BestResponseCurves,
  GameTheorySummary,
} from './gametheory';

const GameTheoryBasics = () => {
  return (
    <div className="space-y-6">
      <GameTheoryIntro />
      <GameTypes />
      <NashEquilibrium />
      <PayoffMatrixGames />
      <BestResponseCurves />
      <GameTheorySummary />
    </div>
  );
};

export default GameTheoryBasics;
