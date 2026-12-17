/* ==================================================================
   LEARNING JOURNEY
   Each track has milestones. done: true = achieved.
   done: false = a next step I'm working towards (shown as "Next").
   Add milestones as you progress. No percentages, on purpose.
   ================================================================== */

export interface Milestone { label: string; done: boolean }
export interface LearningTrack {
  id: string
  title: string
  summary: string
  milestones: Milestone[]
}

export const learningTracks: LearningTrack[] = [
  {
    id: 'python',
    title: 'Python',
    summary: 'My main language for everything ML.',
    milestones: [
      { label: 'Write Python programs and scripts', done: true },
      { label: 'Use NumPy and Pandas for data work', done: true },
      { label: 'Build a complete small application in Python', done: true },
      { label: 'Write cleaner, well-tested Python code', done: false },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning',
    summary: 'Classical ML with Scikit-learn.',
    milestones: [
      { label: 'Study machine learning fundamentals', done: true },
      { label: 'Use a trained Scikit-learn model in an application', done: true },
      { label: 'Train and evaluate my own models on a new dataset', done: false },
      { label: 'Build the planned churn prediction project', done: false },
    ],
  },
  {
    id: 'dl',
    title: 'Deep Learning',
    summary: 'Neural networks with TensorFlow and Keras.',
    milestones: [
      { label: 'Study deep learning fundamentals', done: true },
      { label: 'Run experiments with TensorFlow and Keras', done: true },
      { label: 'Publish a documented deep learning project', done: false },
    ],
  },
  {
    id: 'nn',
    title: 'Neural Networks',
    summary: 'The theory underneath deep learning.',
    milestones: [
      { label: 'Study how neural networks are structured', done: true },
      { label: 'Study backpropagation', done: true },
      { label: 'Study optimization techniques', done: true },
      { label: 'Implement a small network from scratch in NumPy', done: false },
    ],
  },
  {
    id: 'fastapi',
    title: 'FastAPI',
    summary: 'Serving models through an API.',
    milestones: [
      { label: 'Serve an ML model through a FastAPI endpoint', done: true },
      { label: 'Connect a frontend to the API', done: true },
      { label: 'Deploy an API to a public server', done: false },
    ],
  },
  {
    id: 'genai',
    title: 'Generative AI',
    summary: 'Where I’m heading next.',
    milestones: [
      { label: 'Study transformer architectures', done: true },
      { label: 'Build a document question-answering prototype', done: false },
    ],
  },
]
