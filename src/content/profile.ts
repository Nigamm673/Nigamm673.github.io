/* ==================================================================
   PERSONAL INFORMATION
   Edit the text between the quotes. Keep the quotes and commas.
   ================================================================== */

export const profile = {
  name: 'Nigam Siddiqui',
  firstName: 'Nigam',
  initials: 'NS',
  location: 'Karachi, Pakistan',
  email: 'nigamsiddiqui376@gmail.com',

  headline: [
    'Computer Science Student',
    'Python',
    'Machine Learning',
    'Deep Learning',
    'Aspiring AI/ML Engineer',
  ],

  /** Short line used in the hero. */
  intro:
    'I’m a Computer Science student in Karachi learning how machines learn, from the maths inside a neural network to putting a model behind an API, and building small, honest projects along the way.',

  objective: 'Looking for internship opportunities in Artificial Intelligence and Machine Learning.',

  /** Photo: put your image in /public/images/ and write e.g. 'images/nigam.jpg'. null shows the placeholder. */
  photo: 'images/nigam.webp' as string | null,
  photoAlt: 'Portrait of Nigam Siddiqui',

  /** Resume: put your PDF in /public/ and write e.g. 'Nigam-Siddiqui-Resume.pdf'. null shows "coming soon". */
  resume: 'Nigam-Siddiqui-CV.pdf' as string | null,

  links: {
    linkedin: 'https://www.linkedin.com/in/nigam-siddiqui-11303932a/',
    github: 'https://github.com/Nigamm673',
  },

  about: [
    'I’m a Computer Science student at Mohammad Ali Jinnah University in Karachi, now in my fifth semester. Most of the time I spend outside coursework goes into Artificial Intelligence and Machine Learning: neural networks, backpropagation, optimization techniques and the transformer architectures behind today’s language models.',
    'I learn best by trying things. I write Python experiments with TensorFlow and Keras, and I’ve built a small insurance premium prediction app that connects a Scikit-learn model to a FastAPI backend. I’ve also used AI-assisted development tools to build interfaces and connect parts of applications. They’ve been useful, and they’ve also shown me how much I still want to understand on my own.',
    'Right now my focus is on strengthening my programming foundations and getting real, practical experience. I’d like to grow into a capable Machine Learning and AI engineer, one step at a time.',
  ],

  facts: [
    { label: 'Based in', value: 'Karachi, Pakistan' },
    { label: 'Studying', value: 'BS Computer Science, MAJU' },
    { label: 'Currently', value: '5th semester (2024–2028)' },
    { label: 'Looking for', value: 'AI/ML internships' },
  ],

  currentlyExploring: [
    { title: 'Advanced Machine Learning', note: 'Going past the basics: how models generalise and how to evaluate them properly.' },
    { title: 'Deep Learning', note: 'Building networks in TensorFlow and Keras and understanding what each layer is doing.' },
    { title: 'Generative AI', note: 'How models generate text and images, and where they fall short.' },
    { title: 'Modern AI architectures', note: 'Attention and transformers, and why they changed the field.' },
  ],

  philosophy: [
    'I try to understand an idea before I rely on it. Once I can follow something like backpropagation step by step, the code that implements it stops feeling like magic.',
    'After that I experiment: change one thing, see what breaks, and find out why. Building small, practical applications is where the concepts finally connect, and the mistakes along the way usually teach me more than the parts that worked the first time.',
  ],
}

export type Profile = typeof profile
