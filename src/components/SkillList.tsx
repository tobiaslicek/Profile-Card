import { Skill } from './Skill';

const skills = [
  {
    skill: 'HTML & CSS',
    level: 'advanced',
    color: '#fff',
  },
  {
    skill: 'JavaScript',
    level: 'intermediate',
    color: '#d5e46dff',
  },
  {
    skill: 'React',
    level: 'beginner',
    color: '#81c1e3ff',
  },
  {
    skill: 'HTML & CSS',
    level: 'advanced',
    color: '#a064e1ff',
  },
  {
    skill: 'Drupal',
    level: 'advanced',
    color: '#1c6560ff',
  },
  {
    skill: 'Twig',
    level: 'intermediate',
    color: '#3667e1ff',
  },
];

export const SkillList = () => {
  return (
    <div className="skill-list">
      {skills.map((skill) => (
        <Skill skill={skill.skill} color={skill.color} level={skill.level} />
      ))}
    </div>
  );
};
