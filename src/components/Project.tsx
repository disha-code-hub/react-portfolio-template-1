import React from "react";
import Chip from '@mui/material/Chip';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import travelStoryImg from '../assets/images/travel-story.png';
import prescriptoImg from '../assets/images/prescripto.png';
import nitapImg from '../assets/images/nitap.png';
import '../assets/styles/Project.scss';

const projects = [
  {
    title: "Travel Story — Digital Travel Journal Platform",
    url: "https://travel-story-frontend-x97e.onrender.com",
    image: travelStoryImg,
    alt: "Travel Story live application screenshot",
    description:
      "Full-stack MERN travel journal enabling users to create, edit, search, favorite, and calendar-filter travel stories with images and visited locations, backed by JWT authentication, protected routes, and personalized user data isolation.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT"],
  },
  {
    title: "Prescripto — Doctor Appointment Booking System",
    url: "https://prescripto-1-frontend-0cfp.onrender.com/",
    image: prescriptoImg,
    alt: "Prescripto live application screenshot",
    description:
      "Full-stack MERN healthcare booking platform featuring dedicated User, Doctor, and Admin dashboards with JWT role-based authorization, Razorpay online payments, Cloudinary image management, and end-to-end appointment scheduling.",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Razorpay", "Cloudinary"],
  },
  {
    title: "NIT Arunachal Pradesh — Official Institute Website",
    url: "https://www.nitap.ac.in/",
    image: nitapImg,
    alt: "Official NIT Arunachal Pradesh website screenshot",
    description:
      "Production-ready web interfaces and reusable UI components engineered during my Website Development Internship for the official NIT Arunachal Pradesh portal serving 1500+ users, with RESTful API integration and responsive design.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Framer Motion"],
  },
];

function Project() {
  return (
    <div className="projects-container" id="projects">
      <h1>Projects &amp; Deployed Work</h1>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project" key={project.title}>
            <a href={project.url} target="_blank" rel="noreferrer">
              <img src={project.image} className="zoom" alt={project.alt} width="100%" />
            </a>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="project-title-link"
            >
              <h2>
                {project.title} <OpenInNewIcon fontSize="small" />
              </h2>
            </a>
            <p>{project.description}</p>
            <div className="project-chips">
              {project.stack.map((tech) => (
                <Chip key={tech} className="chip" label={tech} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Project;
