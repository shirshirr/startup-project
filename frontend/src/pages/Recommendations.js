import React, { useEffect, useState } from 'react';
import API from '../api';

export default function Recommendations() {
  const [startups, setStartups] = useState([]);
  const [investors, setInvestors] = useState([]);
  const [selectedStartup, setSelectedStartup] = useState(null);
  const [recommended, setRecommended] = useState([]);

  useEffect(() => {
    // Mock data inside useEffect to fix ESLint warning
    const mockInvestors = [
      { _id: 'm1', name: 'Alice Ventures', sectors: ['SaaS', 'FinTech'], min: 50000, max: 500000, stage: 'Seed', risk: 'Moderate', location: 'USA' },
      { _id: 'm2', name: 'Beta Capital', sectors: ['HealthTech', 'EdTech'], min: 100000, max: 1000000, stage: 'Series A', risk: 'Low', location: 'India' },
      { _id: 'm3', name: 'Gamma Fund', sectors: ['SaaS', 'AI'], min: 200000, max: 1500000, stage: 'Seed', risk: 'High', location: 'UK' },
      { _id: 'm2', name: 'Nova Capital Partners', sectors: ['AI', 'SaaS'], min: 150000, max: 800000, stage: 'Seed', risk: 'Low', location: 'Canada' },

      { _id: 'm3', name: 'Emerald Growth Fund', sectors: ['HealthTech', 'BioTech'], min: 250000, max: 2000000, stage: 'Series A', risk: 'Moderate', location: 'UK' },

      { _id: 'm4', name: 'Skyline Ventures', sectors: ['FinTech', 'E-commerce'], min: 100000, max: 1200000, stage: 'Seed', risk: 'High', location: 'India' },

    ];

    const mockStartups = [
      { _id: 's1', name: 'FinPay', sector: 'FinTech', stage: 'Seed', fundingAsked: 200000, location: 'USA', description: 'Digital payment platform' },
      { _id: 's2', name: 'EduSmart', sector: 'EdTech', stage: 'Series A', fundingAsked: 500000, location: 'India', description: 'Online learning platform' },
      { _id: 's3', name: 'AI Buddy', sector: 'AI', stage: 'Seed', fundingAsked: 300000, location: 'UK', description: 'AI-powered assistant' },
      { _id: 's2', name: 'HealthLink', sector: 'HealthTech', stage: 'Pre-Seed', fundingAsked: 150000, location: 'UK', description: 'AI-powered telemedicine platform' },

      { _id: 's3', name: 'AgroSmart', sector: 'AgriTech', stage: 'Seed', fundingAsked: 250000, location: 'India', description: 'Smart farming and crop monitoring solution' },

      { _id: 's4', name: 'EduVerse', sector: 'EdTech', stage: 'Series A', fundingAsked: 500000, location: 'Canada', description: 'Interactive online learning ecosystem' },

    ];

    const fetchData = async () => {
      try {
        const [sRes, iRes] = await Promise.all([API.get('/startups'), API.get('/investors')]);
        // Always merge mock + backend
        setStartups([...mockStartups, ...sRes.data]);
        setInvestors([...mockInvestors, ...iRes.data]);
      } catch (error) {
        console.log("Backend fetch failed, using only mock data");
        setStartups(mockStartups);
        setInvestors(mockInvestors);
      }
    };
    fetchData();
  }, []); // empty array, runs only once

  const recommend = (startup) => {
    setSelectedStartup(startup);
    const matches = investors.filter(i =>
      i.sectors.includes(startup.sector) &&
      i.min <= startup.fundingAsked &&
      i.max >= startup.fundingAsked
    );
    setRecommended(matches);
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-primary text-center">Investor Recommendations</h2>
      <div className="row g-4">

        {/* Startups List */}
        <div className="col-md-6">
          <div className="card shadow-sm p-3 h-100">
            <h5 className="mb-3">Startups</h5>
            <ul className="list-group list-group-flush">
              {startups.map(s => (
                <li key={s._id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{s.name}</strong> <span className="badge bg-info text-dark ms-2">{s.sector}</span>
                  </div>
                  <button className="btn btn-sm btn-primary shadow-sm" onClick={() => recommend(s)}>
                    Recommend
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Recommendations List */}
        <div className="col-md-6">
          <div className="card shadow-sm p-3 h-100">
            <h5 className="mb-3">Recommendations</h5>
            {selectedStartup && <p>For: <strong>{selectedStartup.name}</strong> ({selectedStartup.sector})</p>}
            <ul className="list-group list-group-flush">
              {recommended.map(r => (
                <li key={r._id} className="list-group-item d-flex justify-content-between align-items-center">
                  <div>
                    <strong>{r.name}</strong>
                    <div className="small text-muted">
                      Sectors: {r.sectors.join(', ')} | Funding: {r.min}-{r.max}
                    </div>
                  </div>
                  <span className="badge bg-success">Match</span>
                </li>
              ))}
              {selectedStartup && recommended.length === 0 && (
                <li className="list-group-item text-center text-muted">No matches found</li>
              )}
            </ul>
          </div>
        </div>

      </div>
    </div>
  );
}
