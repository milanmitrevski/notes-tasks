import { Link } from 'react-router';
import { PlusIcon } from 'lucide-react';

function Navbar() {
  return (
    <header>
      <div className="header-el">
        <h1>Tasks for the day</h1>
        <div>
          <Link to={'/create'} className="nav-link">
            <PlusIcon />
            <span>New Task</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
