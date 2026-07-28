import { FaWhatsapp } from 'react-icons/fa';
import { personalInfo } from '../data/portfolioData';

function WhatsAppFloat() {
  return (
    <a
      href={personalInfo.phoneLink}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-btn"
      aria-label="WhatsApp"
    >
      <FaWhatsapp />
    </a>
  );
}

export default WhatsAppFloat;
