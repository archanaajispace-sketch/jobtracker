import { useState } from 'react';

// Cloudflare Worker address
const AI_URL = 'https://job-match.archanaajispace.workers.dev';

function AIMatch() {
  const [job, setJob] = useState('');
  const [profile, setProfile] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResult(null);
    try {
      const res = await fetch(AI_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ job, profile }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setResult(data);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      <h2 className="form-card__title">AI Job Match</h2>
      <div className="form-group">
        <label htmlFor="job">Job description</label>
        <textarea id="job" rows="8" required value={job} onChange={(e) => setJob(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor="profile">Your skills and projects (no phone or email)</label>
        <textarea id="profile" rows="5" required value={profile} onChange={(e) => setProfile(e.target.value)} />
      </div>
      <button className="btn btn--primary" disabled={loading}>
        {loading ? 'Checking...' : 'Check match'}
      </button>
      {error && <div className="alert-error" role="alert">{error}</div>}
      {result && (
        <div>
          <h3>Match score: {result.score}/100</h3>
          <p>{result.reason}</p>
          <p><strong>Matched:</strong> {result.matched.join(', ') || 'None'}</p>
          <p><strong>Missing:</strong> {result.missing.join(', ') || 'None'}</p>
        </div>
      )}
    </form>
  );
}

export default AIMatch;
