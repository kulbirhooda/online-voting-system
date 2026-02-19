import React, { useEffect, useState } from "react";
import useAuth from "../context/authContext";
import { voteApi } from "../api/voteApi";
import { io } from "socket.io-client";

const socket = io("http://localhost:4444");

const Dashboard = () => {
  const { logout } = useAuth();
  const [candidates, setCandidates] = useState([]);
  const [isVoting, setIsVoting] = useState(false);

  useEffect(() => {
    fetchCandidates();
    
    socket.on("voteUpdated", (updatedResults) => {
      setCandidates(updatedResults);
    });

    return () => {
      socket.off("voteUpdated");
    };
  }, []);

  async function fetchCandidates() {
    const data = await voteApi.getCandidates();
    setCandidates(data);
  }

  async function voteHandler(candidateId) {
    if (isVoting) return;
    
    setIsVoting(true);
    try {
      await voteApi.vote({ candidateId });
    } catch (err) {
      alert("You have already voted");
    } finally {
      setIsVoting(false);
    }
  }

  const getTotalVotes = () => {
    return candidates.reduce((total, candidate) => {
      return total + (candidate._count?.votes || 0);
    }, 0);
  };

  const getPercentage = (votes) => {
    const total = getTotalVotes();
    if (total === 0) return 0;
    return Math.round((votes / total) * 100);
  };

  return (
    <>
      <style jsx>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
        }

        .header {
          background: white;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
          padding: 1.5rem 0;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        .header .container {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        h1 {
          font-size: 1.75rem;
          color: #333;
          font-weight: 600;
        }

        .total-counter {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 0.5rem 1.25rem;
          border-radius: 50px;
          color: white;
        }

        .total-counter span {
          font-size: 0.9rem;
        }

        .total-counter strong {
          font-size: 1.5rem;
          font-weight: 700;
        }

        .btn-logout {
          padding: 0.75rem 1.5rem;
          background: transparent;
          border: 2px solid #667eea;
          color: #667eea;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 1rem;
        }

        .btn-logout:hover {
          background: #667eea;
          color: white;
          transform: translateY(-2px);
        }

        .main {
          padding: 3rem 0;
        }

        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 2rem;
        }

        .card {
          background: white;
          border-radius: 16px;
          padding: 1.75rem;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s;
          border-top: 4px solid transparent;
          border-image: linear-gradient(90deg, #667eea, #764ba2) 1;
        }

        .card:hover {
          transform: translateY(-8px);
          box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .candidate-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .avatar {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .name-wrapper h3 {
          font-size: 1.25rem;
          color: #333;
          margin-bottom: 0.25rem;
        }

        .name-wrapper .label {
          font-size: 0.85rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .vote-count {
          text-align: right;
        }

        .vote-count .count {
          font-size: 2rem;
          font-weight: 700;
          color: #667eea;
          line-height: 1;
        }

        .vote-count span {
          font-size: 0.85rem;
          color: #888;
          text-transform: uppercase;
        }

        .progress-wrapper {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .progress-bar {
          flex: 1;
          height: 10px;
          background: #e9ecef;
          border-radius: 10px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          border-radius: 10px;
          transition: width 0.5s ease;
        }

        .percentage {
          font-size: 1rem;
          font-weight: 700;
          color: #667eea;
          min-width: 45px;
          text-align: right;
        }

        .btn-vote {
          width: 100%;
          padding: 1rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
        }

        .btn-vote:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.4);
        }

        .btn-vote:active {
          transform: translateY(0);
        }

        .btn-vote.disabled {
          opacity: 0.6;
          cursor: not-allowed;
          transform: none;
        }

        .no-data {
          text-align: center;
          padding: 4rem 2rem;
          background: white;
          border-radius: 16px;
        }

        .no-data p {
          color: #666;
          font-size: 1.1rem;
        }

        @media (max-width: 768px) {
          .header .container {
            flex-direction: column;
            gap: 1.5rem;
          }

          .header-left {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          h1 {
            font-size: 1.5rem;
          }

          .btn-logout {
            width: 100%;
          }

          .cards {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .card-top {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;
          }

          .vote-count {
            text-align: left;
          }
        }

        @media (max-width: 480px) {
          .container {
            padding: 0 1rem;
          }

          h1 {
            font-size: 1.25rem;
          }

          .card {
            padding: 1.5rem;
          }

          .avatar {
            width: 50px;
            height: 50px;
            font-size: 1.25rem;
          }
        }
      `}</style>

      <div className="page">
        <header className="header">
          <div className="container">
            <div className="header-left">
              <h1>Live Voting Dashboard</h1>
              <div className="total-counter">
                <span>Total Votes:</span>
                <strong>{getTotalVotes()}</strong>
              </div>
            </div>
            <button onClick={logout} className="btn-logout">
              Logout
            </button>
          </div>
        </header>

        <main className="main">
          <div className="container">
            {candidates.length === 0 ? (
              <div className="no-data">
                <p>No candidates available at the moment.</p>
              </div>
            ) : (
              <div className="cards">
                {candidates.map((candidate) => {
                  const votes = candidate._count?.votes || 0;
                  const percentage = getPercentage(votes);

                  return (
                    <div key={candidate.id} className="card">
                      <div className="card-top">
                        <div className="candidate-info">
                          <div className="avatar">
                            {candidate.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="name-wrapper">
                            <h3>{candidate.name}</h3>
                            <span className="label">Candidate</span>
                          </div>
                        </div>
                        <div className="vote-count">
                          <div className="count">{votes}</div>
                          <span>votes</span>
                        </div>
                      </div>

                      <div className="progress-wrapper">
                        <div className="progress-bar">
                          <div 
                            className="progress-fill" 
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                        <span className="percentage">{percentage}%</span>
                      </div>

                      <button
                        onClick={() => voteHandler(candidate.id)}
                        className={`btn-vote ${isVoting ? 'disabled' : ''}`}
                        disabled={isVoting}
                      >
                        Cast Your Vote
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default Dashboard;