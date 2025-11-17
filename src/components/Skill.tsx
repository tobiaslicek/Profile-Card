type SkillProps = {
  skill: string;
  color: string;
  level: string;
};

export const Skill = ({ skill, color, level }: SkillProps) => {
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{skill}</span>
      <span>
        {level === 'beginner' && '👶'}
        {level === 'intermediate' && '👍'}
        {level === 'advanced' && '💪'}
      </span>
    </div>
  );
};
