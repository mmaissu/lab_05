import type { User, Skill } from './types';
import UserCard from './UserCard';
import SkillList from './SkillList';
import SearchApp from './SearchApp';

const singleUser: User = {
  name: "Maira",
  email: "maira@example.com",
  age: 19
};

const sampleSkills: Skill[] = [
  { id: 1, name: 'TypeScript', level: 'Intermediate' },
  { id: 2, name: 'React', level: 'Beginner' },
  { id: 3, name: 'Problem Solving', level: 'Expert' },
];

function App() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Lab5: typescript & props validation</h1>

      <hr />

      <section>
        <h2>Task 5.1: typed components</h2>
        <UserCard user={singleUser} isActive={true}>
          <p><strong>Bio:</strong>IS student passionate about TS.</p>
        </UserCard>

        <h3>Skills:</h3>
        <SkillList skills={sampleSkills} />
      </section>

      <hr />

      <section>
        <h2>task 5.2: Search & filter (typed state/ events)</h2>
        <SearchApp />
      </section>
    </div>
  );
}

export default App;

