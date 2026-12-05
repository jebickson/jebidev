export const biography = [
  'I’m Jebickson Samuel, a developer working across web applications, real-time services, and cloud infrastructure. My projects bring together practical interfaces and the systems that power them, from stock market dashboards to event-driven sports commentary.',
  'With Signalist, I explore market data, authentication, watchlists, and background workflows. Sportz focuses on reliable WebSocket connections and live updates. CloudNotes brings a Python API and managed AWS services together in a serverless notes application.',
  'My work spans React and Next.js on the frontend, Node.js and Express for backend services, and Python on AWS Lambda. I use MongoDB, PostgreSQL, and DynamoDB for different data needs, with Git and infrastructure as code supporting the development process.'
];
export const education = [
  { title: 'Master of Computer Applications (MCA–General)', institution: 'SRM Institute of Science and Technology, Ramapuram' },
  { title: 'Bachelor of Science — Computer Science', institution: 'St. Joseph’s College (Arts & Science), Kovur' }
];
export const certifications = [
  {title:'The Complete Full-Stack Web Development Bootcamp', provider:'Udemy', file:'assets/certificate.pdf'},
  {title:'Microsoft Azure Essentials Professional Certificate', provider:'Microsoft and LinkedIn', file:'assets/certificate1.jpeg'},
  {title:'Practical GitHub Actions', provider:'LinkedIn Learning', file:'assets/certificate2.jpeg'}
];
export const additionalProjects = [
  {id:'sportz',title:'Sportz WebSocket',category:'backend',tags:['Node.js','Express','PostgreSQL','WebSocket','Drizzle','Zod'], description:'A real-time backend for live match commentary and score updates.', detail:'Sportz broadcasts match commentary and score updates to subscribed clients. The backend includes connection heartbeats, backpressure protection, rate limiting, and validation with Zod, backed by PostgreSQL and Drizzle.', code:'https://github.com/jebickson/Sportz-WebSocket', live:null, image:null, source:'Project experience on the live portfolio', cover:'LIVE / MATCH / DATA'},
  {id:'pdf-qa',title:'PDF Question Answering',category:'ai',tags:['Python','FastAPI','Next.js','React','TypeScript','PDF Parsing'],description:'A document-based chatbot that answers questions using uploaded PDFs.',detail:'Developed a document-based chatbot using Python and FastAPI to process PDF files and answer user queries. Text extraction, chunking, and keyword-based retrieval identify relevant document passages with citations. A responsive React interface supports multiple PDF uploads, interactive queries, and light/dark themes.',code:null,live:null,image:null,source:'Public résumé',cover:'ASK / YOUR / DOCS'}
];
export const resumeSkills = ['Python','SQL','Streamlit','FastAPI','PostgreSQL','Git','GitHub','VS Code','Postman','Vercel'];
export const softSkills = ['Problem Solving','Teamwork','Adaptability','Communication'];
export const profile = {
  "name": "Jebickson Samuel",
  "firstName": "Jebickson",
  "role": "Full-Stack Developer",
  "email": "jebisam12@gmail.com",
  "github": "https://github.com/jebickson",
  "linkedin": "https://www.linkedin.com/in/jebicksonsamuel",
  "toolkit": [
    "Python",
    "REST APIs",
    "Redis",
    "Docker",
    "JavaScript",
    "Node.js",
    "Express",
    "Python",
    "MongoDB",
    "PostgreSQL",
    "WebSocket",
    "AWS Lambda",
    "API Gateway",
    "DynamoDB",
    "AWS",
    "Inngest",
    "Git",
    "GitHub"
  ],
  "projects": [
    {
      "id": "portfolio",
      "title": "Portfolio",
      "category": "app",
      "image": "assets/jebicksonsamuelportfolio.png",
      "tags": [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Responsive Design",
        "Vercel"
      ],
      "description": "A personal developer portfolio showcasing projects, technical skills, and professional experience through a modern, responsive web interface.",
      "detail": "Jebickson Samuel Portfolio is a personal website designed to present software development projects, technical expertise, career interests, and professional achievements. It provides visitors with an overview of the developer's work, project demonstrations, GitHub repositories, and professional background through a clean and responsive user interface.",
      "live": "https://jebicksonai.vercel.app/",
      "code": "https://github.com/jebickson/jebicksonsamuelportfolio"
    },
    {
      "id": "local-ai",
      "title": "jebicksonai",
      "category": "ai",
      "image": "assets/jebicksonai.png",
      "tags": [
        "Python",
        "Artificial Intelligence",
        "Local LLM"
      ],
      "description": "An AI application designed to run language models locally without depending entirely on paid cloud AI APIs.",
      "detail": "Local AI is an artificial intelligence project focused on exploring and running AI models locally. It demonstrates local AI development and the integration of language models into practical applications.",
      "live": "https://jebicksonai.vercel.app/",
      "code": "https://github.com/jebickson/jebicksonlocalai"
    },
    {
      "id": "cloudnotes",
      "title": "CloudNotes",
      "category": "cloud",
      "image": "assets/notes.png",
      "tags": [
        "Python",
        "AWS Lambda",
        "API Gateway",
        "DynamoDB"
      ],
      "description": "A serverless notes app with a Python REST API and an AWS-managed data layer.",
      "detail": "CloudNotes supports creating, reading, updating, and deleting notes. The API runs on AWS Lambda behind API Gateway, persists notes in DynamoDB, and uses AWS SAM for repeatable infrastructure deployments. The frontend is hosted on Vercel.",
      "live": "https://cloudnotes-ivory.vercel.app/",
      "code": "https://github.com/jebickson/CloudNotes-sam"
    },
    {
      "id": "signalist",
      "title": "Signalist",
      "category": "app",
      "image": "assets/signalist.png",
      "tags": [
        "Next.js",
        "TypeScript",
        "MongoDB",
        "Inngest"
      ],
      "description": "A stock market application with price tracking, watchlists, alerts, and AI-powered market summaries.",
      "detail": "Signalist combines interactive market charts, company insights, and personal watchlists. Better Auth handles authentication, while Inngest coordinates background workflows for notifications and market digests.",
      "live": "https://signalist-stock-app-jebisam12-3803s-projects.vercel.app",
      "code": "https://github.com/jebickson/signalist_stock_app"
    },
    {
      "id": "portfolio-two",
      "title": "portfolio",
      "category": "app",
      "image": "assets/jebicksonss.png",
      "tags": [
        "Next.js",
        "TypeScript",
        "vercel",
        "Inngest"
      ],
      "description": "A personal developer portfolio showcasing projects, technical skills, and professional experience through a modern, responsive web interface.",
      "detail": "Jebickson Samuel Portfolio is a personal website designed to present software development projects, technical expertise, career interests, and professional achievements. It provides visitors with an overview of the developer's work, project demonstrations, GitHub repositories, and professional background through a clean and responsive user interface.",
      "live": "https://jebicksonport1.vercel.app/",
      "code": "https://github.com/jebickson/jebicksontemplate1"
    },
    {
      "id": "pixel-portfolio",
      "title": "jebpixelportfolio",
      "category": "app",
      "image": "assets/jebiii.png",
      "tags": [
        "Next.js",
        "TypeScript",
        "vercel",
        "Inngest"
      ],
      "description": "personal developer portfolio showcasing projects, technical skills, and professional experience through a modern, responsive web interface.",
      "detail": "Jebickson Samuel Portfolio is a personal website designed to present software development projects, technical expertise, career interests, and professional achievements. It provides visitors with an overview of the developer's work, project demonstrations, GitHub repositories, and professional background through a clean and responsive user interface.",
      "live": "https://jebipixelportfolio.vercel.app/",
      "code": "https://github.com/jebickson/jebipixel"
    }
  ]
};
