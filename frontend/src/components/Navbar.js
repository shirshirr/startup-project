import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container">
        <Link className="navbar-brand" to="/">StartWise</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/dashboard">Dashboard</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/investors">Investors</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/startups">Startups</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/recommendations">Recommendations</Link></li>
          </ul>
          <div className="d-flex">
            {user ? (
              <>
                <span className="me-2 align-self-center">{user.name}</span>
                <button className="btn btn-outline-secondary" onClick={logout}>Logout</button>
              </>
            ) : (
              <Link className="btn btn-primary" to="/login">Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
