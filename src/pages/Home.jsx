import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="page">
      <h1>Welcome to the Academic Portal</h1>
      <p>
        This demo app lets you manage a list of students using React hooks and a
        simple component/page structure.
      </p>
      <Link to="/students">Go to Student Manager</Link>
    </div>
  );
}
