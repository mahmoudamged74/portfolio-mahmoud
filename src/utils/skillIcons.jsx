import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaBootstrap,
  FaSass,
  FaGitAlt,
  FaFigma,
  FaNode,
  FaLanguage,
  FaUsers,
  FaLightbulb,
  FaTasks,
  FaSync,
  FaPalette,
  FaCode,
  FaServer,
  FaMoon,
  FaSun,
  FaDownload,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiRedux,
  SiTailwindcss,
  SiFirebase,
  SiReactquery,
} from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

const iconMap = {
  html5: FaHtml5,
  css3: FaCss3Alt,
  javascript: FaJs,
  typescript: SiTypescript,
  react: FaReact,
  redux: SiRedux,
  bootstrap: FaBootstrap,
  tailwind: SiTailwindcss,
  sass: FaSass,
  reactquery: SiReactquery,
  context: FaReact,
  nodejs: FaNode,
  firebase: SiFirebase,
  git: FaGitAlt,
  api: TbApi,
  oop: FaCode,
  figma: FaFigma,
  language: FaLanguage,
  agile: FaSync,
  problem: FaLightbulb,
  communication: FaUsers,
  time: FaTasks,
  adapt: FaSync,
  uiux: FaPalette,
};

export function getSkillIcon(iconKey) {
  const Icon = iconMap[iconKey] || FaCode;
  return Icon;
}

export {
  FaMoon,
  FaSun,
  FaDownload,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPhone,
};
