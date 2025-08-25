import {
  AboutWrapper,
  HighlightAlt,
  HighlightSpan,
} from "../styles/About.styled";

const About: React.FC = () => {
  return (
    <AboutWrapper data-testid="about">
      <p>
  Hi, my name is <HighlightSpan>Dhrubojyoti Chakraborty</HighlightSpan>!👋
</p>
<p>
  I'm <HighlightAlt>a Full Stack Developer</HighlightAlt> passionate about building
  modern web applications and solving real-world problems.
</p>
<p>
  I specialize in <HighlightAlt>Frontend & Backend Development</HighlightAlt>, 
  with experience in AI/ML, Cloud Computing (Google Cloud), and modern frameworks.
  <br />
  With over 3 years of experience, I love creating user-friendly,
  scalable, and efficient applications.
</p>

    </AboutWrapper>
  );
};

export default About;
