import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact } from '@fortawesome/free-brands-svg-icons';
import { faDatabase, faCode } from '@fortawesome/free-solid-svg-icons';
import Chip from '@mui/material/Chip';
import '../assets/styles/Expertise.scss';

const expertiseAreas = [
  {
    icon: faReact,
    title: "Full Stack Web Development",
    description:
      "Building responsive, production-ready web applications with React.js, Next.js, Node.js, and Express.js — from reusable UI components to secure RESTful APIs and role-based workflows.",
    labels: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "shadcn/ui",
      "Framer Motion",
      "REST APIs",
    ],
  },
  {
    icon: faDatabase,
    title: "Backend, Databases & Integrations",
    description:
      "Designing scalable backend modules, database schemas, JWT authentication, role-based access control, online payments with Razorpay, and cloud asset management with Cloudinary.",
    labels: [
      "MongoDB",
      "Firebase",
      "JWT",
      "Razorpay",
      "Cloudinary",
      "Git",
      "GitHub",
    ],
  },
  {
    icon: faCode,
    title: "DSA, Problem Solving & Core CS",
    description:
      "Strong foundation in Data Structures, Algorithms, and Object-Oriented Programming with 300+ DSA problems solved across LeetCode and GeeksforGeeks, alongside hackathon and coding club leadership.",
    labels: [
      "Java",
      "Python",
      "C",
      "DSA (300+ Solved)",
      "OOP",
      "VS Code",
      "IntelliJ",
    ],
  },
];

function Expertise() {
  return (
    <div className="container" id="expertise">
      <div className="skills-container">
        <h1>Expertise</h1>
        <div className="skills-grid">
          {expertiseAreas.map((area) => (
            <div className="skill" key={area.title}>
              <FontAwesomeIcon icon={area.icon} size="3x" />
              <h3>{area.title}</h3>
              <p>{area.description}</p>
              <div className="flex-chips">
                <span className="chip-title">Tech stack:</span>
                {area.labels.map((label) => (
                  <Chip key={label} className="chip" label={label} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Expertise;
