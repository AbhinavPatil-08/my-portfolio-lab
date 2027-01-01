// Project data module: all portfolio content lives here so the
// rendering module stays generic and the data can be edited in one place.

export const PROJECTS = [
  {
    title: "Smart Student Planner",
    description:
      "A Flask web app that helps students plan study sessions, track tasks and visualise their semester workload.",
    tech: ["Python", "Flask", "HTML", "CSS"],
    link: "https://github.com/AbhinavPatil-08",
  },
  {
    title: "Automatic Timetable Generator",
    description:
      "A tool that generates valid class timetables from course, room and faculty constraints.",
    tech: ["Python", "Algorithms", "HTML", "CSS"],
    link: "https://github.com/AbhinavPatil-08/Automatic-Timetable-Generator",
  },
  {
    title: "Java Labs",
    description:
      "Programming-for-Problem-Solving lab work in Java: loops, arrays, strings, methods and OOP basics.",
    tech: ["Java", "OOP", "Problem Solving"],
    link: "https://github.com/AbhinavPatil-08/Java_Labs",
  },
  {
    title: "My Portfolio Lab",
    description:
      "This personal portfolio website — semantic HTML, responsive CSS, ES6 JavaScript modules, theme switching and a validated contact form, deployed on GitHub Pages.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6 modules)", "GitHub Pages"],
    link: "https://github.com/AbhinavPatil-08/my-portfolio-lab",
  },
];

export const SKILLS = [
  "HTML5 & Semantic Markup",
  "CSS3, Flexbox & Grid",
  "JavaScript (ES6 Modules, DOM)",
  "Responsive Design",
  "Git & GitHub",
  "Python (Flask)",
  "Java",
  "Lighthouse & Web Performance",
];

export const EDUCATION = [
  {
    period: "Undergraduate Program",
    title: "Web Development & Programming Coursework",
    description:
      "Programming for Web Development - I (HTML, CSS, JavaScript, DOM, Git/GitHub, deployment) and Programming for Problem Solving Using Java.",
  },
  {
    period: "Self-directed learning",
    title: "Building for the Web",
    description:
      "Personal projects including a student planner, a timetable generator and this portfolio, built to practise semantic markup, responsive layouts and clean version control.",
  },
];
