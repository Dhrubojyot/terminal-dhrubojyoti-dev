import { useContext, useEffect } from "react";
import {
  checkRedirect,
  getCurrentCmdArry,
  isArgInvalid,
} from "../../utils/funcs";
import {
  ProjectContainer,
  ProjectDesc,
  ProjectsIntro,
  ProjectTitle,
} from "../styles/Projects.styled";
import { termContext } from "../Terminal";
import Usage from "../Usage";

const Projects: React.FC = () => {
  const { arg, history, rerender } = useContext(termContext);

  /* ===== get current command ===== */
  const currentCommand = getCurrentCmdArry(history);

  /* ===== check current command is redirect ===== */
  useEffect(() => {
    if (checkRedirect(rerender, currentCommand, "projects")) {
      projects.forEach(({ id, url }) => {
        id === parseInt(arg[1]) && window.open(url, "_blank");
      });
    }
  }, [arg, rerender, currentCommand]);

  /* ===== check arg is valid ===== */
  const checkArg = () =>
    isArgInvalid(arg, "go", ["1", "2", "3", "4"]) ? (
      <Usage cmd="projects" />
    ) : null;

  return arg.length > 0 || arg.length > 2 ? (
    checkArg()
  ) : (
    <div data-testid="projects">
      <ProjectsIntro>
        “Talk is cheap. Show me the code”? I got you. <br />
        Here are some of my projects you shouldn't misss
      </ProjectsIntro>
      {projects.map(({ id, title, desc }) => (
        <ProjectContainer key={id}>
          <ProjectTitle>{`${id}. ${title}`}</ProjectTitle>
          <ProjectDesc>{desc}</ProjectDesc>
        </ProjectContainer>
      ))}
      <Usage cmd="projects" marginY />
    </div>
  );
};

const projects = [
  {
    id: 1,
    title: "DevDoodle, The Complete Platform for both Code⚡Sketch.",
    desc: "Dev Doodle is where code meets creativity. It’s a collaborative space for developers and designers to build, sketch, and innovate together.",
    url: "https://youtu.be/qb6LNpf0Pvg",
  },
  {
    id: 2,
    title: "Built an AI Agent That Controls My Browser! | Gemini LLM ⚡",
    desc: "I built an AI agent that controls my browser using Gemini LLM. It can perform tasks like searching the web, understand natural language prompts, perform real tasks like searching, scrolling, and clicking etc.",
    url: "https://youtu.be/E_4J0S-0Yd4",
  },
  {
    id: 3,
    title: "InnovateX Engineers Community",
    desc: "I am the convenor and the developer of InnovateX Engineers Community. It is a tech community with 450+ members across the globe and where students and professionals can connect, share knowledge, and collaborate on projects.",
    url: "https://innovatexcommunity.netlify.app/",
  },
  {
    id: 4,
    title: "J A R V I S 🤖",
    desc: "I’ve created JARVIS, an AI voice assistant for my college, capable of providing all the essential information about the institution. It includes various features such as sending location, making emergency calls via voice commands, setting alarms, managing dates and time, playing music, performing calculations, and even telling jokes.",
    url: "https://tpijarvis.netlify.app/",
  },
];

export default Projects;
