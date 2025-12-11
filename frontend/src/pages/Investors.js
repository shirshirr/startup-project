import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Investors() {
  const [investors, setInvestors] = useState([]);
  const [form, setForm] = useState({
    name: '',
    sectors: '',
    min: 0,
    max: 0,
    stage: 'Seed',
    risk: 'Moderate',
    location: 'India'
  });

  const fetchInvestors = async () => {
    const res = await API.get('/investors');
    setInvestors(res.data);
  };

  useEffect(() => { fetchInvestors(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    const data = { ...form, sectors: form.sectors.split(',').map(s => s.trim()) };
    await API.post('/investors', data);
    fetchInvestors();
    setForm({ name: '', sectors: '', min: 0, max: 0, stage: 'Seed', risk: 'Moderate', location: 'India' });
  };

  const remove = async (id) => {
    await API.delete(`/investors/${id}`);
    fetchInvestors();
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-primary text-center">Investors</h2>

      {/* Investor Form */}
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
                placeholder="Sectors (comma)"
                value={form.sectors}
                onChange={e => setForm({ ...form, sectors: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                className="form-control form-control-lg"
                placeholder="Min"
                value={form.min}
                onChange={e => setForm({ ...form, min: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <input
                type="number"
                className="form-control form-control-lg"
                placeholder="Max"
                value={form.max}
                onChange={e => setForm({ ...form, max: e.target.value })}
              />
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary btn-lg w-100 shadow-sm">
                Add Investor
              </button>
            </div>
            <div className="col-md-3 mt-2">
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
            <div className="col-md-3 mt-2">
              <select
                className="form-select form-select-lg"
                value={form.risk}
                onChange={e => setForm({ ...form, risk: e.target.value })}
              >
                <option value="Low">Low</option>
                <option value="Moderate">Moderate</option>
                <option value="High">High</option>
              </select>
            </div>
            <div className="col-md-3 mt-2">
              <select
                className="form-select form-select-lg"
                value={form.location}
                onChange={e => setForm({ ...form, location: e.target.value })}
              >
                <option value="India">India</option>
                <option value="USA">USA</option>
                <option value="UK">UK</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>
        </form>
      </div>

      {/* Investors Table */}
      <div className="card shadow-sm p-4">
        <div className="table-responsive">
          <table className="table table-hover align-middle text-center">
            <thead className="table-primary">
              <tr>
                <th>Name</th>
                <th>Sectors</th>
                <th>Min</th>
                <th>Max</th>
                <th>Stage</th>
                <th>Risk</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {investors.map(i => (
                <tr key={i._id}>
                  <td>{i.name}</td>
                  <td>{i.sectors.join(', ')}</td>
                  <td>{i.min}</td>
                  <td>{i.max}</td>
                  <td>{i.stage}</td>
                  <td>{i.risk}</td>
                  <td>{i.location}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm shadow-sm"
                      onClick={() => remove(i._id)}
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
