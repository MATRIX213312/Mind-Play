export const CATEGORIES = [
  { id: 'science', name: 'Science', icon: 'FlaskConical', color: '#16D9A0' },
  { id: 'math', name: 'Math', icon: 'Sigma', color: '#168CFF' },
  { id: 'programming', name: 'Programming', icon: 'Code2', color: '#8B32FF' },
  { id: 'history', name: 'History', icon: 'Landmark', color: '#FFB52E' },
  { id: 'geography', name: 'Geography', icon: 'Globe2', color: '#16D9FF' },
  { id: 'english', name: 'English', icon: 'Languages', color: '#FF4F8B' },
  { id: 'technology', name: 'Technology', icon: 'Cpu', color: '#B832FF' },
  { id: 'games', name: 'Games', icon: 'Gamepad2', color: '#16D9A0' },
  { id: 'movies', name: 'Movies', icon: 'Clapperboard', color: '#FF4F8B' },
  { id: 'music', name: 'Music', icon: 'Music4', color: '#FFB52E' },
  { id: 'general', name: 'General Knowledge', icon: 'Sparkles', color: '#16D9FF' },
]

export const categoryById = (id) => CATEGORIES.find((c) => c.id === id)
