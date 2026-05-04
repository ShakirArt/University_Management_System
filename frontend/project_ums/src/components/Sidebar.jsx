import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="bg-secondary text-white p-3 vh-100" style={{ width: "220px" }}>
      <h4>Dashboard</h4>

      <ul className="nav flex-column mt-4">
        <li className="nav-item">
          <Link className="nav-link text-white" to="/admin">
            Home
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/admin/scheduler">
            Scheduler
          </Link>
        </li>

        <li className="nav-item">
          <Link className="nav-link text-white" to="/admin/users">
            Manage Users
          </Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;