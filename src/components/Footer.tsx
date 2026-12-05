import React from "react";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import '../assets/styles/Footer.scss';

function Footer() {
  return (
    <footer>
      <div>
        <a href="https://github.com/disha-code-hub" target="_blank" rel="noreferrer" aria-label="GitHub">
          <GitHubIcon />
        </a>
        <a href="https://www.linkedin.com/in/disha-shaw-86530137b" target="_blank" rel="noreferrer" aria-label="LinkedIn">
          <LinkedInIcon />
        </a>
        <a href="mailto:dishashaw1015@gmail.com" aria-label="Email">
          <EmailIcon />
        </a>
      </div>
      <p>
        Designed &amp; built by{' '}
        <a href="https://github.com/disha-code-hub" target="_blank" rel="noreferrer">
          Disha Shaw
        </a>
      </p>
    </footer>
  );
}

export default Footer;
