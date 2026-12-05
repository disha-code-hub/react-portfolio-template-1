import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBriefcase, faGraduationCap, faUsers } from '@fortawesome/free-solid-svg-icons';
import { VerticalTimeline, VerticalTimelineElement } from 'react-vertical-timeline-component';
import 'react-vertical-timeline-component/style.min.css';
import '../assets/styles/Timeline.scss';

const timelineItems = [
  {
    date: "2025 - Present",
    title: "Vice President — Coding Pundit",
    subtitle: "Coding Club, NIT Arunachal Pradesh",
    description:
      "Leading the institute coding club, organizing coding contests, hackathons, and technical workshops, mentoring junior students, and promoting competitive programming across campus.",
    icon: faUsers,
  },
  {
    date: "Dec 2025 - Jan 2026",
    title: "Website Development Intern",
    subtitle: "NIT Arunachal Pradesh (nitap.ac.in) • Jote, Arunachal Pradesh",
    link: "https://www.nitap.ac.in/",
    description:
      "Built responsive, production-ready interfaces for the official NIT Arunachal Pradesh website serving 1500+ users using Next.js, TypeScript, Tailwind CSS, shadcn/ui, and Framer Motion with RESTful API integration.",
    icon: faBriefcase,
  },
  {
    date: "2024 - 2028",
    title: "B.Tech in Computer Science & Engineering",
    subtitle: "National Institute of Technology Arunachal Pradesh • CGPA: 8.73/10",
    description:
      "Solved 300+ DSA problems across LeetCode and GeeksforGeeks. Secured 2nd Place in the Addovedi 2K25 Hackathon, Codathon, and Chess Competition at the NIT Arunachal Pradesh Sports Fest.",
    icon: faGraduationCap,
  },
  {
    date: "ISC & ICSE",
    title: "Higher Secondary & Secondary Education",
    subtitle: "Maheshwari Girls' School",
    description: "Class XII (ISC): 96.25% • Class X (ICSE): 96.00%",
    icon: faGraduationCap,
  },
];

function Timeline() {
  return (
    <div id="history">
      <div className="items-container">
        <h1>Experience & Education</h1>
        <VerticalTimeline>
          {timelineItems.map((item) => (
            <VerticalTimelineElement
              key={item.title}
              className="vertical-timeline-element--work"
              contentStyle={{ background: 'white', color: 'rgb(39, 40, 34)' }}
              contentArrowStyle={{ borderRight: '7px solid white' }}
              date={item.date}
              iconStyle={{ background: '#5000ca', color: 'rgb(39, 40, 34)' }}
              icon={<FontAwesomeIcon icon={item.icon} />}
            >
              <h3 className="vertical-timeline-element-title">{item.title}</h3>
              <h4 className="vertical-timeline-element-subtitle">
                {'link' in item && item.link ? (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'inherit', textDecoration: 'underline' }}
                  >
                    {item.subtitle}
                  </a>
                ) : (
                  item.subtitle
                )}
              </h4>
              <p>{item.description}</p>
            </VerticalTimelineElement>
          ))}
        </VerticalTimeline>
      </div>
    </div>
  );
}

export default Timeline;
