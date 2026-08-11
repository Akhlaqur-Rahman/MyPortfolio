export const projectsData = [
  

   {
    id: "rydex",

    title: "Rydex",

    subtitle: "Full-Stack Vehicle Rental Platform",

    shortDescription:
      "A production-ready vehicle rental platform supporting role-based access, payments, maps, and secure booking workflows.",

    description:
      "Rydex is a complete MERN-based vehicle rental platform where users can search and book vehicles while vendors manage listings through dedicated dashboards. The application integrates Google Maps, Razorpay payments, authentication, and role-based access control.",

    image:
      "/rydex.png",

    techStack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Google Maps API",
      "Razorpay"
    ],

    features: [
      "Vendor & Admin dashboards.",
      "Vehicle listing and booking management.",
      "Google Maps integration.",
      "Razorpay payment gateway.",
      "Role-Based Access Control (RBAC).",
      "Secure authentication and booking workflow."
    ],

    challenges: [
      "Building multiple user roles with secure permissions.",
      "Synchronizing payment, booking, and vehicle availability."
    ],

    solutions: [
      "Implemented RBAC middleware and modular backend architecture.",
      "Integrated Razorpay and optimized booking workflow using MongoDB."
    ],

    liveUrl: "https://rydex-cab.vercel.app",

    githubUrl: "https://github.com/Akhlaqur-Rahman/Rydex",

    category: "Full Stack"
  },


  {
    id: "techquiz",
    title: "TechQuiz",
    subtitle: "Full-Stack MERN Quiz Platform",
    shortDescription:
      "A production-ready quiz platform featuring secure authentication, admin dashboard, analytics, and scalable REST APIs.",

    description:
      "TechQuiz is a modern MERN-based quiz platform that allows users to attempt quizzes while administrators can create, manage, and analyze quiz performance through a dedicated dashboard. The application implements secure authentication, role-based access, and scalable backend architecture.",

    image:
        "/techquiz-cover.png",

    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Clerk Authentication",
      "Tailwind CSS",
      "REST API"
    ],

    features: [
      "Secure authentication using Clerk Authentication.",
      "Admin dashboard for quiz creation, management, and analytics.",
      "RESTful APIs built with Express.js and MongoDB.",
      "Real-time quiz statistics and performance tracking.",
      "Responsive UI with reusable React components."
    ],

    challenges: [
      "Designing scalable APIs for quiz management.",
      "Managing secure authentication and role-based access."
    ],

    solutions: [
      "Implemented modular REST API architecture with Express.js.",
      "Integrated Clerk Authentication and optimized database queries using MongoDB."
    ],

    liveUrl: "https://techquiz-drb8.onrender.com",

    githubUrl: "https://github.com/Akhlaqur-Rahman/TechQuiz",

    category: "Full Stack"
  },

 
  {
    id: "devtinder",

    title: "DevTinder",

    subtitle: "Developer Networking Platform",

    shortDescription:
      "A social networking platform where developers can connect, chat, and collaborate using real-time features.",

    description:
      "DevTinder is a full-stack developer networking platform inspired by Tinder. Developers can create profiles, discover other developers, send connection requests, chat in real time, and upgrade to premium membership.",

    image:
      "/devtinder.png",

    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Socket.IO",
      "JWT",
      "Razorpay"
    ],

    features: [
      "JWT Authentication.",
      "Real-time chat using Socket.IO.",
      "Developer matching system.",
      "Connection requests and networking.",
      "Premium membership using Razorpay.",
      "Responsive MERN architecture."
    ],

    challenges: [
      "Building real-time communication.",
      "Managing authentication and secure messaging."
    ],

    solutions: [
      "Integrated Socket.IO for instant messaging.",
      "Implemented JWT authentication and optimized MongoDB queries."
    ],

    liveUrl: "https://dev-tinder-11x1.vercel.app",

    githubUrl: "https://github.com/Akhlaqur-Rahman/DevTinder",

    category: "Full Stack"
  },


    {
    id: "pdf-rag",

    title: "PDF RAG ASSISTANT",

    subtitle: "AI-Powered PDF RAG Assistant",

    shortDescription:
      "An AI-powered PDF assistant that lets users upload documents, ask context-aware questions, and receive answers with relevant source references.",

    description:
      "Ask Your PDF is a RAG-based AI application that processes PDF documents, generates semantic embeddings, stores them in Pinecone, and uses Google Gemini to provide context-aware answers from the uploaded document.",

    image:
      "/pdf-rag.png",

    techStack: [
      "React.js",
      "Node.js",
      "Express.js",
      "Google Gemini",
      "LangChain",
      "Pinecone",
      "SSE"
    ],

    features: [
      "PDF upload and intelligent document indexing.",
      "Gemini-powered RAG-based question answering.",
      "Pinecone semantic vector search.",
      "Relevant source references with AI answers.",
      "Real-time PDF indexing progress.",
      "Multi-document management and chat history."
    ],

    challenges: [
      "Building an efficient PDF-to-vector RAG pipeline.",
      "Handling real-time indexing progress and document management."
    ],

    solutions: [
      "Implemented LangChain-based chunking and Gemini embeddings with Pinecone vector storage.",
      "Used SSE for real-time indexing updates and document-specific namespaces for retrieval."
    ],

    liveUrl: "https://pdf-rag-assistant-7qgf.vercel.app",

    githubUrl: "https://github.com/Akhlaqur-Rahman/PDF-RAG-Assistant",

    category: "AI / GenAI"
  },


  {
    id: "graphrag",

    title: "GraphRAG AI",

    subtitle: "Knowledge Graph + Generative AI",

    shortDescription:
      "An AI-powered GraphRAG application using LangChain, Neo4j, Pinecone, and Google Gemini for semantic knowledge retrieval.",

    description:
      "Built an intelligent GraphRAG system capable of understanding relationships between entities using Neo4j Knowledge Graphs, Pinecone Vector Database, LangChain orchestration, and Google Gemini for Retrieval-Augmented Generation.",

    image:
      "/GraphRag.jpg",

    techStack: [
      "LangChain",
      "Neo4j",
      "Pinecone",
      "Google Gemini",
      "Node.js",
      "JavaScript"
    ],

    features: [
      "Knowledge Graph generation.",
      "Semantic search.",
      "Vector embeddings.",
      "Retrieval-Augmented Generation.",
      "Graph relationship traversal.",
      "Context-aware AI responses."
    ],

    challenges: [
      "Combining graph retrieval with vector search.",
      "Improving response relevance using semantic retrieval."
    ],

    solutions: [
      "Integrated Neo4j Knowledge Graph with Pinecone Vector Database.",
      "Used LangChain pipelines and Google Gemini for intelligent response generation."
    ],

    liveUrl: "#",

    githubUrl: "https://github.com/Akhlaqur-Rahman/GraphRag-Movie-Query-System",

    category: "AI / GenAI"
  }
];