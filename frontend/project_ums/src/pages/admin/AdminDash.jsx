import { Link } from "react-router-dom";

function AdminDash() {
  return (
    <div className="container mt-4">
      <h2>Admin Dashboard</h2>

      <Link to="/admin/scheduler" className="btn btn-warning mt-3">
        Go to Scheduler
      </Link>
    </div>
  );
}

export default AdminDash;