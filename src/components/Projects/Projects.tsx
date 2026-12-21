
import "./Projects.css";
import ProjectCard, { type Project } from "./ProjectCard/ProjectCard";

import clictoeatImg from "../../assets/Projects/clictoeat.webp";
import coachupImg from "../../assets/Projects/coachup.webp";
import clicclaimImg from "../../assets/Projects/cliclaim.webp";
import rugbyappImg from "../../assets/Projects/rugbyapp.webp";
import broilerImg from "../../assets/Projects/broiler.png";

const projects: Project[] = [
  {
  id: 5,
  title: "نبض السوق",
  organization: "Freelance Project",
  description:
    "Poultry market monitoring platform providing regional price tracking, historical data analysis, and interactive market insights across Libya.",
  contribution: "Full-Stack Web & Mobile Engineer",
  technologies: [
    "React",
    "React Native",
    "TypeScript",
    "Vite",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Firebase Cloud Messaging",
    "Hostinger"
  ],
  impact: "Admin Dashboard Deployed",
  image: broilerImg,
  linkLabel: "View dashboard",
  linkUrl: "https://admin.broiler-libya-market.com/",
},
  {
    id: 1,
    title: "ClicToEat",
    organization: "IPACT Consult Inc.",
    description:
      "Restaurant management and ordering platform built for real-world business operations.",
    contribution: "Full-Stack Web Development",
    technologies: ["React", "Node.js", "Express.js", "JavaScript", "TypeScript", "MongoDB", "Redux", "WebSockets", "Trello", "Github"],
    impact: "Used in Tunisia & Portugal",
    image: clictoeatImg,
    linkLabel: "View live",
    linkUrl: "https://clictoeat.com",
  },
  {
    id: 2,
    title: "CoachUp",
    organization: "Beekee",
    description:
      "Educational mobile application designed for multilingual and offline learning experiences.",
    contribution: "Mobile Development",
    technologies: ["React Native", "Expo", "TypeScript", "i8n", "Lottie", " architecture offline-first", "Github"],
    impact: "100+ downloads",
    image: coachupImg,
    linkLabel: "Google Play",
    linkUrl:
      "https://play.google.com/store/apps/details?id=org.trickleup.coachup&pcampaignid=web_share",
  },
  {
    id: 3,
    title: "CliClaim",
    organization: "IPACT Consult Inc.",
    description:
      "Mobile application for managing institutional claims and related workflows.",
    contribution: "Mobile & Backend Development",
    technologies: ["React Native", "Node.js", "Nest.js"],
    impact: "100+ downloads",
    image: clicclaimImg,
    linkLabel: "Google Play",
    linkUrl:
      "https://play.google.com/store/apps/details?id=com.CliClaim.Client&hl=fr",
  },
  {
    id: 4,
    title: "RugbyApp",
    organization: "Freelance Project",
    description:
      "Real-time mobile application built around interactive sports experiences.",
    contribution: "Full-Stack Development",
    technologies: ["React Native", " Nest.js", "Express.js", "MongoDB", "Redux", "WebSockets", "GitHub"],
    image: rugbyappImg,
    linkLabel: "View demo",
    linkUrl:
      "https://drive.google.com/file/d/1gWuA2EBJdhfbx7kJmMV9TUbYodGo-0lY/view?usp=sharing",
  },
];

function Projects() {
  return (
    <section id="projects" className="projects">
      <div className="container">
        <div className="projects__header">
          <span className="projects__label">PROJECTS</span>

          <div className="projects__heading">
            <h2>Selected work</h2>

            <p>
              A selection of web and mobile products I've contributed to
              across different domains and technologies.
            </p>
          </div>
        </div>

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
