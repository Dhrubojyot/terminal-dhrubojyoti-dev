import { EduIntro, EduList } from "../styles/Education.styled";
import { Wrapper } from "../styles/Output.styled";

const Education: React.FC = () => {
  return (
    <Wrapper data-testid="education">
      <EduIntro>Here is my education background!📚</EduIntro>
      {eduBg.map(({ title, desc }) => (
        <EduList key={title}>
          <div className="title">{title}</div>
          <div className="desc">{desc}</div>
        </EduList>
      ))}
    </Wrapper>
  );
};

const eduBg = [
  {
    title: "Diploma in Computer Science and Technology (CST) - 8.7 OGPA, 84.5%",
    desc: "Technique Polytechnic Institute | 2022 - 2025",
  },
  {
    title: "Higher Secondary Education (Bio Science) - 75.4%",
    desc: "Bagati Ramgopal Ghosh H.S. School | 2021 - 2022 (WBCHSE)",
  },
  {
    title: "Secondary Education (ICSE) - 65.7%",
    desc: "Tribeni Tissues Vidyapith | 2019 - 2020",
  },
  
];

export default Education;
