import type { Skill } from './types';

interface SkillListProps {
    skills: Skill[];
}

const SkillList = ({ skills }: SkillListProps) => {
    const getLevelColor = (level: string) => {
        switch (level) {
            case 'Expert':
                return 'red';
            case 'Intermediate':
                return 'orange';
            default:
                return 'green';
        }
    };

    return (
        <ul>
            {skills.map((skill) => (
                <li key={skill.id} style={{ color: getLevelColor(skill.level) }}>
                    {skill.name} - <strong>{skill.level}</strong>
                </li>
            ))}
        </ul>
    );
};

export default SkillList;