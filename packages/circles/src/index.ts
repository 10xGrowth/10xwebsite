// Components
export { CirclesPageRoot } from './components/CirclesPageRoot';
export { CircleCard } from './components/CircleCard';
export { CircleFeed } from './components/CircleFeed';
export { CircleDetail } from './components/CircleDetail';
export { CreateCircle } from './components/CreateCircle';
export { MilestoneTracker } from './components/MilestoneTracker';
export { JoinCircleButton } from './components/JoinCircleButton';

// Hooks
export { useCircles } from './hooks/use-circles';
export type { CircleFilter, MappedCircle } from './hooks/use-circles';
export { useCircleDetail } from './hooks/use-circle-detail';
export { useMyCircles } from './hooks/use-my-circles';

// Lib
export {
  CIRCLE_CATEGORIES,
  getAvailableCircleCategories,
  getCategoryConfig,
} from './lib/categories';
export type { CircleCategoryConfig } from './lib/categories';
