import './App.css';
import { Avatar } from './components/Avatar';
import { Intro } from './components/Intro';
import { SkillList } from './components/SkillList';

function App() {
  return (
    <article className="card">
      <Avatar />
      <div className="data">
        <Intro />
      </div>
      <SkillList />
    </article>
  );
}

export default App;
