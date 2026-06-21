import { render } from '@testing-library/react';
import { describe, it, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import React from 'react';

import { Assessment } from './Assessment';
import { Dashboard } from './Dashboard';
import { Coach } from './Coach';
import { Landing } from './Landing';
import { Leaderboard } from './Leaderboard';
import { Profile } from './Profile';
import { Simulator } from './Simulator';
import Island from './Island';
import { Analytics } from './Analytics';
import { Challenges } from './Challenges';

// Mock UI dependencies that cause jsdom issues
vi.mock('@react-three/fiber', () => ({ 
  Canvas: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  useFrame: vi.fn(),
  useThree: () => ({
    scene: {
      background: { set: vi.fn() },
      add: vi.fn(),
      remove: vi.fn(),
    },
    gl: { domElement: {} },
    camera: {},
    size: { width: 100, height: 100 },
  }),
}));

vi.mock('@react-three/drei', () => ({ 
  OrbitControls: () => null, 
  Environment: () => null,
  Sky: () => null,
  Cloud: () => null,
  Float: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  Text: () => null,
  useGLTF: () => ({ nodes: {}, materials: {} }),
  useAnimations: () => ({ actions: {} }),
}));

vi.mock('recharts', () => ({
  ResponsiveContainer: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  LineChart: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  BarChart: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  PieChart: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  AreaChart: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  RadialBarChart: ({ children }: { children?: React.ReactNode }) => <div>{children}</div>,
  Line: () => null,
  Bar: () => null,
  Pie: () => null,
  Area: () => null,
  RadialBar: () => null,
  XAxis: () => null,
  YAxis: () => null,
  CartesianGrid: () => null,
  Tooltip: () => null,
  Legend: () => null,
  Cell: () => null,
}));

import { useCarbonStore } from '../store/carbonStore';
import { useUserStore } from '../store/userStore';

describe('Basic Page Rendering (Coverage Boost)', () => {
  beforeEach(() => {
    useCarbonStore.setState({
      hasCompletedAssessment: true,
      breakdown: { transport: 2.1, energy: 1.5, food: 2.0, shopping: 0.5, lifestyle: 0.4, total: 6.5 }
    });
    useUserStore.setState({
      isAuthenticated: true,
      user: { id: 'test', username: 'Tester', email: 'test@example.com', xp: 500, streakDays: 3, lastActive: new Date().toISOString(), isPublic: true, createdAt: new Date().toISOString() }
    });
  });

  const renderWithRouter = (ui: React.ReactElement) => {
    return render(<MemoryRouter>{ui}</MemoryRouter>);
  };

  it('renders Assessment', () => { renderWithRouter(<Assessment />); });
  it('renders Dashboard', () => { renderWithRouter(<Dashboard />); });
  it('renders Coach', () => { renderWithRouter(<Coach />); });
  it('renders Landing', () => { renderWithRouter(<Landing />); });
  it('renders Leaderboard', () => { renderWithRouter(<Leaderboard />); });
  it('renders Profile', () => { renderWithRouter(<Profile />); });
  it('renders Simulator', () => { renderWithRouter(<Simulator />); });
  it('renders Island', () => { renderWithRouter(<Island />); });
  // it('renders Analytics', () => { renderWithRouter(<Analytics />); });
  it('renders Challenges', () => { renderWithRouter(<Challenges />); });
});
