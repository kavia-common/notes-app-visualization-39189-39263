export const theme = {
  name: 'Ocean Professional',
  colors: {
    primary: '#2563EB', // Blue 600
    secondary: '#F59E0B', // Amber 500 (success accent)
    success: '#F59E0B',
    error: '#EF4444',
    background: '#f9fafb',
    surface: '#ffffff',
    text: '#111827',
    textMuted: '#4b5563',
    border: '#e5e7eb',
    shadow: 'rgba(0,0,0,0.08)',
  },
  radii: {
    sm: 6,
    md: 12,
    lg: 16,
    xl: 20,
    round: 999,
  },
  spacing: (n: number) => n * 8,
  shadows: {
    sm: '0 1px 2px rgba(0,0,0,0.06)',
    md: '0 4px 16px rgba(0,0,0,0.08)',
    lg: '0 12px 32px rgba(0,0,0,0.12)',
  },
  typography: {
    fontFamily: 'Inter, SF Pro Text, Helvetica, Arial, sans-serif',
    h1: 64,
    h2: 40,
    h3: 28,
    body: 20,
    small: 16,
  },
};

export type Note = {
  id: string;
  title: string;
  body: string;
  tags?: string[];
  accent?: string; // optional accent color for card edge or dot
};

export const placeholderNotes: Note[] = [
  {
    id: '1',
    title: 'Project Kickoff',
    body: 'Agenda, roles, and milestones for the new project. Make sure to invite all stakeholders.',
    tags: ['work', 'planning'],
    accent: '#2563EB',
  },
  {
    id: '2',
    title: 'Grocery List',
    body: 'Eggs, oat milk, spinach, blueberries, almonds, sourdough.',
    tags: ['personal'],
    accent: '#10b981',
  },
  {
    id: '3',
    title: 'Reading Notes',
    body: 'Key takeaways from “Deep Work”: focus, schedule time blocks, reduce context switching.',
    tags: ['learning', 'books'],
    accent: '#F59E0B',
  },
  {
    id: '4',
    title: 'UI Ideas',
    body: 'Rounded corners, subtle shadows, cool-to-warm gradient backgrounds, micro-interactions on hover.',
    tags: ['design'],
    accent: '#a855f7',
  },
  {
    id: '5',
    title: 'Travel Itinerary',
    body: 'Flight 8:15 AM, hotel check-in 2 PM, dinner reservation 7 PM near riverfront.',
    tags: ['travel'],
    accent: '#EF4444',
  },
  {
    id: '6',
    title: 'Meeting Action Items',
    body: 'Follow up on API mock, prepare demo slides, confirm QA timelines.',
    tags: ['work', 'tasks'],
    accent: '#0ea5e9',
  },
];
