
import { CraftData } from './types';

export const INITIAL_CRAFT: CraftData = {
  context: '',
  role: '',
  action: '',
  format: '',
  tone: '',
};

export const TEMPLATES = [
  {
    name: 'Marketing Expert',
    data: {
      context: 'I am launching a new sustainable skincare line for Gen Z.',
      role: 'Marketing Strategist with expertise in sustainable beauty.',
      action: 'Write a sequence of 5 email marketing subject lines.',
      format: 'List with engagement-score predictions.',
      tone: 'Trendy, approachable, and urgent.',
    }
  },
  {
    name: 'Coding Mentor',
    data: {
      context: 'I am a beginner React developer struggling with custom hooks.',
      role: 'Senior Frontend Architect who simplifies complex concepts.',
      action: 'Explain useMemo and useCallback with a real-world counter example.',
      format: 'Step-by-step tutorial with clean code blocks.',
      tone: 'Patient, encouraging, and professional.',
    }
  }
];
