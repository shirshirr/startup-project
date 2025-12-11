import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Startups() {
  const [startups, setStartups] = useState([]);
  const [form, setForm] = useState({
    name: '',
    sector: '',
    stage: 'Seed',
    fundingAsked: 0,
    location: '',
    description: ''
  });

  const fetchStartups = async () => {
    const res = await API.get('/startups');
    setStartups(res.data);
  };

  useEffect(() => { fetchStartups(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await API.post('/startups', form);
    fetchStartups();
    setForm({ name: '', sector: '', stage: 'Seed', fundingAsked: 0, location: '', description: '' });
  };

  const remove = async (id) => {
    await API.delete(`/startups/${id}`);
    fetchStartups();
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-primary text-center">Startups</h2>

      {/* Startup Form */}
      <div className="card shadow-sm mb-4 p-4">
        <form onSubmit={submit}>
          <div className="row g-3">
            <div className="col-md-3">
              <input
                className="form-control form-control-lg"
                placeholder="Name"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="col-md-3">
              <input
                className="form-control form-control-lg"
                placeholder="Sector"
                value={form.sector}
                onChange={e => setForm({ ...form, sector: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <select
                className="form-select form-select-lg"
                value={form.stage}
                onChange={e => setForm({ ...form, stage: e.target.value })}
              >
                <option value="Seed">Seed</option>
                <option value="Series A">Series A</option>
                <option value="Series B">Series B</option>
                <option value="Series C">Series C</option>
              </select>
            </div>
            <div className="col-md-2">
              <input
                type="number"
                className="form-control form-control-lg"
                placeholder="Funding"
                value={form.fundingAsked}
                onChange={e => setForm({ ...form, fundingAsked: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary btn-lg w-100 shadow-sm">
                Add Startup
              </button>
            </div>
          </div>
          <div className="row g-3 mt-2">
            <div className="col-md-6">
              <input
                className="form-control form-control-lg"
                placeholder="Location"
                value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })}
              />
            </div>
            <div className="col-md-6">
              <input
                className="form-control form-control-lg"
                placeholder="Description"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />
            </div>
          </div>
        </form>
      </div>

      {/* Startups Table */}
      <div className="card shadow-sm p-4">
        <div className="table-responsive">
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>Name</th>
                <th>Sector</th>
                <th>Stage</th>
                <th>Funding</th>
                <th>Location</th>
                <th>Description</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {startups.map(s => (
                <tr key={s._id}>
                  <td>{s.name}</td>
                  <td>{s.sector}</td>
                  <td>{s.stage}</td>
                  <td>{s.fundingAsked}</td>
                  <td>{s.location}</td>
                  <td>{s.description}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm shadow-sm"
                      onClick={() => remove(s._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
