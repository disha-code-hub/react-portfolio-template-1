import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import profilePhoto from '../assets/images/profile.jpg';
import '../assets/styles/Main.scss';

const socialLinks = [
  {
    href: "https://github.com/disha-code-hub",
    label: "GitHub",
    icon: <GitHubIcon />,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/disha-shaw-86530137b",
    label: "LinkedIn",
    icon: <LinkedInIcon />,
    external: true,
  },
  {
    href: "mailto:dishashaw1015@gmail.com",
    label: "Email",
    icon: <EmailIcon />,
    external: false,
  },
];

function renderSocialIcons(className: string) {
  return (
    <div className={className}>
      {socialLinks.map((link) => (
        <a
          key={link.label}
          href={link.href}
          aria-label={link.label}
          {...(link.external ? { target: "_blank", rel: "noreferrer" } : {})}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}

function Main() {
  return (
    <div className="container">
      <div className="about-section">
        <div className="image-wrapper">
          <img src={profilePhoto} alt="Disha Shaw" />
        </div>
        <div className="content">
          {renderSocialIcons("social_icons")}
          <h1>Disha Shaw</h1>
          <p>Full Stack Developer | B.Tech CSE @ NIT Arunachal Pradesh</p>
          {renderSocialIcons("mobile_social_icons")}
        </div>
      </div>
    </div>
  );
}

export default Main;
