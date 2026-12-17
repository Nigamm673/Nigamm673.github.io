import type { SkillCategory, SkillStatus } from './types'

/* ==================================================================
   SKILLS
   status:
     'use'      → Can use: I have used it myself in projects or coursework.
     'studying' → Studying: I am actively learning it.
     'assisted' → With AI assistance: I worked with it on projects using
                  AI tools, without independent proficiency yet.
   Move a skill to 'use' when that becomes true.
   ================================================================== */

export const statusInfo: Record<SkillStatus, { label: string; description: string }> = {
  use: { label: 'Can use', description: 'Used it myself in projects or coursework.' },
  studying: { label: 'Studying', description: 'Actively learning the concepts.' },
  assisted: { label: 'With AI assistance', description: 'Worked with it on projects using AI tools. Not independent proficiency yet.' },
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    description: 'The languages I write code in myself.',
    skills: [
      { name: 'Python', status: 'use', note: 'My main language: ML experiments, data work and the FastAPI backend of my main project.' },
      { name: 'C++', status: 'use', note: 'Learned through Computer Programming and Object-Oriented Programming at university.' },
    ],
  },
  {
    id: 'ml',
    label: 'Machine Learning',
    description: 'Classical ML and the Python data stack.',
    skills: [
      { name: 'Scikit-learn', status: 'use', note: 'Used the trained model in my insurance premium prediction app.' },
      { name: 'NumPy', status: 'use', note: 'Numerical work and array operations in Python.' },
      { name: 'Pandas', status: 'use', note: 'Loading, exploring and preparing tabular data.' },
      { name: 'ML fundamentals', status: 'studying', note: 'The core ideas behind training, evaluating and using models.' },
    ],
  },
  {
    id: 'dl',
    label: 'Deep Learning',
    description: 'Neural networks: what I experiment with and what I’m still studying.',
    skills: [
      { name: 'TensorFlow', status: 'use', note: 'Used in my own Python deep learning experiments.' },
      { name: 'Keras', status: 'use', note: 'Building and training neural networks in my experiments.' },
      { name: 'Neural Networks', status: 'studying', note: 'How layers, weights and activations fit together.' },
      { name: 'Backpropagation', status: 'studying', note: 'How gradients flow backwards to update a network’s weights.' },
      { name: 'Optimization Techniques', status: 'studying', note: 'Gradient descent and the optimizers built on top of it.' },
      { name: 'Transformer Architectures', status: 'studying', note: 'Attention, and the architecture behind modern language models.' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    description: 'Serving a model so an application can use it.',
    skills: [
      { name: 'FastAPI', status: 'use', note: 'Built the backend that serves predictions from my Scikit-learn model.' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools',
    description: 'Everyday development tools.',
    skills: [
      { name: 'Git', status: 'use', note: 'Version control for my projects, including publishing this portfolio from the Ubuntu terminal.' },
      { name: 'Jupyter Notebook', status: 'use', note: 'Exploring data and running machine learning experiments step by step.' },
      { name: 'VS Code', status: 'use', note: 'My everyday code editor for Python and C++.' },
    ],
  },
  {
    id: 'explored',
    label: 'Explored with AI',
    description: 'Technologies I’ve worked with on university and website projects with the help of AI tools. I don’t yet use these independently.',
    skills: [
      { name: 'React', status: 'assisted', note: 'Used in university and website projects, built with AI assistance.' },
      { name: 'Node.js', status: 'assisted', note: 'Used in university projects, built with AI assistance.' },
      { name: 'SQL Server', status: 'assisted', note: 'Used as the database in university projects, set up with AI assistance. My understanding is still at an introductory level.' },
    ],
  },
  {
    id: 'ai-dev',
    label: 'AI-assisted development',
    description: 'How I use AI tools when building software. This is familiarity with a way of working, not a separate skill level.',
    skills: [
      { name: 'Building interfaces', status: 'assisted', note: 'Creating application user interfaces with help from AI tools.' },
      { name: 'Understanding code', status: 'assisted', note: 'Asking AI tools to explain unfamiliar code so I can learn from it.' },
      { name: 'Developing components', status: 'assisted', note: 'Writing individual parts of an application with AI support.' },
      { name: 'Connecting frontend & backend', status: 'assisted', note: 'Wiring a user interface to an API, like in my insurance project.' },
      { name: 'Debugging & improving', status: 'assisted', note: 'Finding problems and improving working code with AI help.' },
    ],
  },
]
