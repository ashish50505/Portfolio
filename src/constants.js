// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's

import unified_logo from './assets/company_logo/unified_logo.jpg';

// Education Section Logo's
import logo1 from './assets/education_logo/logo1.jpg';
import logo2 from './assets/education_logo/logo2.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Redux', logo: reduxLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'Material UI', logo: materialuiLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [

      { name: 'MySQL', logo: mysqlLogo },
      { name: 'Firebase', logo: firebaseLogo },
      { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [

      { name: 'JavaScript', logo: javascriptLogo },

    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
];

export const experiences = [
  
  {
    id: 0,
    img: unified_logo,
    role: "Frontend Intern",
    company: "Unified Mentor",
    date: " October 2025 - April 2026",
    desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
    skills: [
      "HTML",
      "CSS",
      "Javascript",
      "Tailwind CSS",
      "React JS",
      "Bootstrap",
      "Figma",
      "Material UI",

    ],
  },
];

export const education = [

  {
    id: 0,
    img: logo2,
    school: "Lovely Professional University",
    date: " july 2010 - Sept 2014",
    grade: "6.9 CGPA%",
    desc: "I completed my Bachelor's degree in Mechanical Engineering (B.Tech.) from Lovely Professional University, Phagwara, Punjab, India.",
    degree: "B. Tech (Mechanical Engineering)",
  },
  {
    id: 1,
    img: logo1,
    school: "Rani Laxmi bai Memorial Senoir Secondary School lucknow",
    date: "Apr 2009",
    grade: "71.4%",
    desc: "I completed my class 12 education from Rani Laxmi bai Memorial Senoir Secondary School lucknow, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM) with Computer Science.",
    degree: "CBSE(XII) - PCM with Computer Science",
  },
  {
    id: 2,
    img: logo1,
    school: "Rani Laxmi bai Memorial Senoir Secondary School lucknow",
    date: "Apr 2007",
    grade: "77.4%",
    desc: "I completed my class 10 education from Rani Laxmi bai Memorial Senoir Secondary School lucknow, under the CBSE board, where I studied Science with Computer.",
    degree: "CBSE(X), Science with Computer",
  },
];

export const projects = [
  {
    id: 0,
    title: "Codebook",
    description:
      "CodeBook is a web-based platform for writing, saving, and managing code snippets in an organized way. It helps developers quickly store and access reusable code, featuring a clean interface, efficient data handling, and dynamic rendering for a smooth user experience.",
    image: githubdetLogo,
    tags: ["HTML", "CSS", "JavaScript", "React JS", "API","Local Storage","JSON"],
    github: "https://github.com/ashish50505/codebook",
    webapp: "https://codebook-fe.netlify.app/",
  },
  {
    id: 1,
    title: "Cinemate",
    description:
      "Cinemate is a modern movie browsing web application that allows users to explore, search, and discover movies with an intuitive and responsive interface. It features dynamic content rendering, movie details display, and user-friendly navigation for an engaging experience.",
    image: csprepLogo,
    tags: ["React JS", "HTML", "CSS", "JavaScript","TMBD Api"],
    github: "https://github.com/ashish50505/Cinemate",
    webapp: "https://cinemate1234.netlify.app",
  },
  {
    id: 2,
    title: "Todo list",
    description:

      "A simple React.js todo app for managing daily tasks with local storage support.",
    image: movierecLogo,
    tags: ["React JS", "HTML", "CSS", "JavaScript"],
    github: "https://github.com/ashish50505/todo_list",
    webapp: "https://todo-list-ii.netlify.app",
  },
  {
    id: 3,
    title: "Weather-App",
    description:
      "A real-time weather application built using JavaScript and API integration that allows users to search any city and view live weather data including temperature, humidity, and conditions.",
    image: npmLogo,
    tags: ["React JS", "html","css","javascript","Weather Api"],
    github: "https://github.com/ashish50505/Weather-App",
    webapp: "https://weatherapp-mdd.netlify.app",
  },
  {
    id: 4,
    title: "Expense Tracker",
    description:
      "A JavaScript expense tracker to manage daily spending and track balance.",
    image: taskremLogo,
    tags: ["JavaScript", "React js", "HTML", "CSS"],
    github: "https://github.com/ashish50505/Expense-Tracker",
    webapp: "https://expensetracker-n.netlify.app",
  },
  {
    id: 5,
    title: "calculator",
   description:
  "A responsive calculator web application built using HTML, CSS, and JavaScript that performs basic arithmetic operations with a clean and user-friendly interface.",
    image: webverLogo,
    tags: ["HTML", "CSS", "JavaScript", "React js","Event handling"],
    github: "https://github.com/ashish50505/calculator1",
    webapp: "https://calculator1-n.netlify.app",
  },
  {
    id: 6,
    title: "Tic Tac Toe",
    description:
      "A simple and interactive Tic Tac Toe game built using web technologies, allowing two players to play in turns with real-time game logic, win detection, and draw conditions.",
    image: cmLogo,
    tags: ["React JS", "html","css","javascript"],
    github: "https://github.com/ashish50505/tictactoe",
    webapp: "https://tictactoe-bnb.netlify.app",
  },
  {
    id: 7,
    title: "Memory Card Game",
    description:
      "A responsive memory card game built with React.js where users match card pairs to test memory and concentration, featuring interactive UI and smooth gameplay.",
    image: imagesearchLogo,
    tags: ["React JS", "html", "CSS", "Javascript"],
    github: "https://github.com/ashish50505/Memory-Card-Game",
    webapp: "https://memory-card-game-pl.netlify.app",
  },
  {
    id: 8,
    title: "Quiz-App",
    description:
      "An interactive Quiz App built using web technologies that allows users to answer multiple-choice questions, track their score, and view results instantly.",
    image: removebgLogo,
    tags: ["React JS", "HTML", "CSS", "Javascript","JSON"],
    github: "https://github.com/codingmastr/Image-Background-Remover",
    webapp: "https://quizapp-222.netlify.app",
  },
];  