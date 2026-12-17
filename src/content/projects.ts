import type { Project } from './types'

/* ==================================================================
   PROJECTS
   Anything set to null shows a neat "to be added" note on the site,
   so it is always clear what is real and what is still missing.
   Replace null with your real text when you're ready.

   Screenshots: put images in /public/projects/ and set
   src: 'projects/your-image.png'.
   ================================================================== */

export const projects: Project[] = [
  {
    slug: 'insurance-premium-prediction',
    title: 'Insurance Premium Prediction',
    kind: 'Machine learning application',
    status: 'Completed · student project',
    featured: true,
    summary:
      'A machine learning application that predicts whether a person’s insurance premium category is Low, Medium or High. A Random Forest model built with Scikit-learn sits behind a FastAPI backend, and a custom web frontend lets a person enter their details and see the prediction with a confidence score. It was my introduction to model deployment and to connecting the parts of an application.',
    tech: ['Python', 'Scikit-learn', 'Random Forest', 'FastAPI', 'Pydantic', 'Custom frontend'],
    myRole: [
      'Used a Random Forest classifier from Scikit-learn as the prediction model.',
      'Integrated the model with a FastAPI backend.',
      'Built a custom frontend with AI-assisted development.',
      'Connected the frontend, backend and model into one working application.',
    ],
    githubUrl: 'https://github.com/Nigamm673/FastAPI',
    liveUrl: null,
    hasArchitectureDiagram: true,
    details: [
      {
        id: 'overview',
        title: 'Overview',
        body: [
          'This project takes a machine learning model out of a notebook and turns it into something a person can actually use. A user fills in a form, the request goes to an API, the model makes a prediction, and the result is shown on screen.',
          'It is a learning project. Its value for me was in seeing every step between “I have a trained model” and “someone can use it”.',
        ],
      },
      {
        id: 'problem',
        title: 'Problem statement',
        body: [
          'An insurance premium depends on details about the person being insured. A trained model can estimate which premium category someone falls into, but on its own the model is only useful to someone who can run Python code.',
          'The goal was to make the model’s predictions available through a simple application: a backend that serves the model, and a frontend that anyone can use.',
        ],
      },
      {
        id: 'model',
        title: 'The model: Random Forest',
        body: [
          'The prediction model is a Random Forest classifier from Scikit-learn. It sorts a person into one of three premium categories (Low, Medium or High) and also gives a probability for each, which the app shows as a confidence score.',
        ],
        list: [
          'Inputs: age, weight, height, annual income, smoker status, city and occupation.',
          'Engineered features: BMI, age group, lifestyle risk and city tier (based on Pakistani cities).',
          'Categorical features are one-hot encoded inside a Scikit-learn pipeline before reaching the Random Forest.',
        ],
      },
      {
        id: 'backend',
        title: 'Backend: FastAPI',
        body: [
          'The backend is written in Python with FastAPI. It loads the saved model and exposes it through an API, so the model and the API live in the same language and ecosystem.',
        ],
        list: [
          'POST /predict: receives the user’s details and returns the predicted category, a confidence score and the probability of each class.',
          'GET /health: reports that the API is running and the model is loaded.',
          'Pydantic validates every request and calculates the engineered features before they reach the model.',
        ],
      },
      {
        id: 'frontend',
        title: 'Frontend',
        body: [
          'The user interface is a custom web page, built with AI-assisted development and served by FastAPI. It collects the user’s details, sends them to the /predict endpoint and displays the predicted category.',
        ],
      },
    ],
    workflow: [
      { title: 'User input', text: 'The frontend collects age, weight, height, income, smoker status, city and occupation.' },
      { title: 'Validation', text: 'FastAPI and Pydantic check the input and calculate BMI, age group, lifestyle risk and city tier.' },
      { title: 'Random Forest', text: 'The Scikit-learn pipeline encodes the features and the Random Forest predicts a category.' },
      { title: 'Response', text: 'The API returns the category, a confidence score and the probability of each class.' },
      { title: 'Result', text: 'The frontend displays the predicted premium category to the user.' },
    ],
    screenshots: [
      { src: 'projects/insurance-app.webp', caption: 'The app’s applicant form and assessment panel' },
    ],
    story: {
      problem:
        'A trained model is only useful to people who can run it. I wanted to see what it takes to put a model behind an application that anyone can use.',
      approach:
        'I used a Random Forest classifier from Scikit-learn, served it through a FastAPI backend, and built a custom frontend with AI-assisted development that sends user input to the API and shows the result.',
      technologies:
        'Python, Scikit-learn (Random Forest), FastAPI, Pydantic, and a custom web frontend built with AI assistance.',
      challenges: [
        'Connecting everything together: making sure the data from the frontend reached the FastAPI backend in the right format, passed through the model correctly, and came back to be displayed.',
      ],
      learned: [
        'How a trained model moves from a notebook into an application.',
        'How a frontend and a backend communicate through an API.',
        'How the separate parts of an application are connected into a working whole.',
      ],
    },
    disclosure:
      'The frontend was built with AI-assisted development. My own work focused on the model, the FastAPI integration and connecting the parts of the application.',
  },
  {
    slug: 'volunteer-connect-pakistan',
    title: 'Volunteer Connect Pakistan',
    kind: 'Web platform',
    status: 'Live web app',
    summary:
      'A civic engagement web platform that connects volunteers with NGOs, hospitals, blood banks and universities across Pakistan, all in one place. Built with Lovable, an AI-assisted app builder.',
    tech: ['Lovable', 'AI-assisted development', 'Responsive web design'],
    myRole: [
      'Contributed to the UX flow design.',
      'Conducted usability testing across core user journeys: volunteer sign-up, opportunity browsing and emergency response.',
    ],
    githubUrl: null,
    liveUrl: 'https://connect-pakistan-care.lovable.app/',
    hideCodeLink: true,
    details: [
      {
        id: 'overview',
        title: 'Overview',
        body: [
          'Volunteer Connect Pakistan is a single platform where people who want to help can find volunteer opportunities, and where organisations can find the volunteers they need. It has separate areas for volunteers, NGOs, hospitals and blood banks, universities and administrators.',
        ],
      },
      {
        id: 'problem',
        title: 'Problem statement',
        list: [
          'Volunteers have no central place to find trustworthy opportunities near them.',
          'NGOs and hospitals depend on social media and word of mouth to recruit volunteers.',
          'Causes like education, healthcare, disaster relief and blood donation are spread across separate, disconnected channels.',
        ],
        body: [],
      },
      {
        id: 'features',
        title: 'Key features',
        body: [],
        list: [
          'Opportunities by cause: Education, Healthcare, Environment, Community Service, Disaster Relief, Technology and Blood Donation.',
          'Smart Match recommendations based on a volunteer’s interests, location and skills, shown with a match score.',
          'Volunteer dashboard with hours, completed events, certificates and achievement badges.',
          'Blood donation module: hospitals post urgent requests by blood group, sorted as Routine, Urgent or Critical.',
          'Tools for NGOs to publish opportunities and manage volunteer applications.',
          'A university section for tracking students’ community service hours and issuing digital certificates.',
          'Mobile-first, responsive design.',
        ],
      },
    ],
    screenshots: [
      { src: 'projects/volunteer-home.webp', caption: 'Home page with Smart Match recommendations' },
      { src: 'projects/volunteer-opportunities.webp', caption: 'Explore by cause and featured opportunities' },
      { src: 'projects/volunteer-blood-donation.webp', caption: 'Blood donation: live requests by blood group' },
      { src: 'projects/volunteer-universities.webp', caption: 'University section with a digital service certificate' },
    ],
    story: {
      problem:
        'Many people in Pakistan want to volunteer, but there is no single trusted place that connects them with the organisations that need help.',
      approach:
        'The platform is designed around its different users (volunteers, NGOs, hospitals and universities) and was built with Lovable, using AI-assisted development.',
      technologies: 'Lovable (AI-assisted app builder), responsive web design.',
      challenges: null,
      learned: null,
    },
    disclosure:
      'This platform was built with Lovable, an AI-assisted app builder. The organisations, numbers and opportunities shown in the screenshots are sample data used to demonstrate the design. They are not real partnerships or usage figures.',
  },
  {
    slug: 'wallet-app',
    title: 'Wallet App',
    kind: 'Academic project · DBMS',
    status: 'Completed · team project',
    summary:
      'A web-based personal expense manager built as a team project for the Database Management Systems course in my 4th semester. Users record income and expenses, organise them into categories, set monthly budgets and view reports, and each user only sees their own data.',
    tech: ['ASP.NET Core 8 MVC', 'C#', 'SQL Server', 'Entity Framework Core', 'Bootstrap 5'],
    myRole: [
      'Co-built the multi-user web app with login, budgets and interactive dashboards.',
      'Designed the 8-table database in 3NF with foreign keys, unique indexes, cascading deletes and audit logging.',
      'Wrote SQL queries for monthly summaries, category breakdowns and budget tracking.',
    ],
    githubUrl: null,
    liveUrl: null,
    hideCodeLink: true,
    details: [
      {
        id: 'overview',
        title: 'Overview',
        body: [
          'Tracking daily spending in notebooks or spreadsheets is error-prone and hard to keep up with. Wallet App replaces that with a simple web application backed by a properly designed relational database.',
        ],
      },
      {
        id: 'features',
        title: 'Features',
        body: [],
        list: [
          'Sign up and log in; 29 default income and expense categories are created automatically for each new user.',
          'Dashboard with monthly income, expenses, balance, budget progress and charts.',
          'Transactions with filters, search and CSV export.',
          'Categories with custom icons and colours, and per-category monthly budgets.',
          'Reports with a 6-month trend, top categories, savings rate and PDF export.',
          'Settings for profile, budget and currency, plus an audit log of changes.',
        ],
      },
      {
        id: 'database',
        title: 'Database design',
        body: [],
        list: [
          'Eight tables: users, categories, transactions, budgets, tags, TransactionTag, monthlyReports and auditLogs.',
          'Normalised to Third Normal Form (3NF).',
          'Primary, foreign and composite keys, a unique index on email, and cascading deletes.',
          'A many-to-many relationship between transactions and tags through a junction table.',
          'SQL queries for monthly summaries, category breakdowns, budget vs actual spending and search.',
          'Every query is scoped to the logged-in user, so each user’s data stays separate.',
        ],
        image: { src: 'projects/wallet-er-diagram.webp', caption: 'ER diagram of the database' },
      },
    ],
    screenshots: [
      { src: 'projects/wallet-dashboard.webp', caption: 'Dashboard with summary cards and charts' },
      { src: 'projects/wallet-landing.webp', caption: 'Landing page' },
      { src: 'projects/wallet-transactions.webp', caption: 'Transactions with filters' },
      { src: 'projects/wallet-reports.webp', caption: 'Reports page' },
      { src: 'projects/wallet-categories.webp', caption: 'Expense categories' },
    ],
    story: {
      problem:
        'Most people find it hard to track where their money goes each month, and manual methods don’t scale as data grows.',
      approach:
        'As a team of four, we designed a normalised SQL Server database first, then built an ASP.NET Core MVC web application on top of it using Entity Framework Core.',
      technologies: 'ASP.NET Core 8 MVC, C#, Microsoft SQL Server, Entity Framework Core 8, Bootstrap 5, Syncfusion charts.',
      challenges: null,
      learned: null,
    },
  },
]

/* ==================================================================
   DEEP LEARNING EXPERIMENTS — learning topics, NOT completed projects.
   ================================================================== */
export const labNotes = [
  { topic: 'Neural Networks', note: 'Layers, weights, activations: how a network turns inputs into outputs.' },
  { topic: 'Backpropagation', note: 'Following gradients backwards through a network to see how it learns.' },
  { topic: 'Optimization', note: 'Gradient descent and the optimizers that improve on it.' },
  { topic: 'TensorFlow', note: 'Running deep learning experiments in Python.' },
  { topic: 'Keras', note: 'Defining and training models with a readable high-level API.' },
  { topic: 'Transformers', note: 'Attention and the architecture behind modern language models.' },
]

/* ==================================================================
   FUTURE PROJECT IDEAS — planned, NOT built yet.
   When you build one, move it into the projects list above.
   ================================================================== */
export const plannedProjects = [
  { title: 'Customer Churn Prediction', note: 'Predicting which customers are likely to leave a service.' },
  { title: 'AI Document Question Answering', note: 'Asking questions about a document and getting grounded answers.' },
  { title: 'Sentiment Analysis', note: 'Classifying the sentiment of written text.' },
  { title: 'End-to-End ML Model Deployment', note: 'Taking a model from training to a properly deployed service.' },
]
