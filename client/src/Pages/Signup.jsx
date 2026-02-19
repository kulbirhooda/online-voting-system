import React, { useState } from "react";
import useAuth from "../context/authContext";
import auth from "../lib/auth";
import { useNavigate } from "react-router";

const Signup = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const formSubmitHandler = async (e) => {
    e.preventDefault();
    const { token, user } = await signup({ name, email, password });
    auth.token = token;
    auth.user = user;
    navigate("/dashboard");
  };

  return (
    <>
      <style jsx>{`
        .page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
          padding: 2rem;
        }

        .card {
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
          padding: 3rem;
          width: 100%;
          max-width: 450px;
        }

        .header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .header h1 {
          font-size: 2rem;
          color: #333;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }

        .header p {
          color: #666;
          font-size: 1rem;
        }

        .form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .input-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .input-group label {
          font-size: 0.9rem;
          font-weight: 600;
          color: #333;
        }

        .input-group input {
          padding: 1rem;
          border: 2px solid #e0e0e0;
          border-radius: 10px;
          font-size: 1rem;
          transition: all 0.3s;
          outline: none;
        }

        .input-group input:focus {
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .input-group input::placeholder {
          color: #999;
        }

        .btn-submit {
          padding: 1rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border: none;
          border-radius: 10px;
          color: white;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 0.5rem;
        }

        .btn-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }

        .btn-submit:active {
          transform: translateY(0);
        }

        .divider {
          text-align: center;
          margin: 2rem 0 1.5rem;
          color: #666;
          font-size: 0.9rem;
        }

        .signin-section {
          text-align: center;
          color: #666;
          font-size: 0.95rem;
        }

        .btn-signin {
          background: transparent;
          border: none;
          color: #667eea;
          font-weight: 600;
          cursor: pointer;
          font-size: 0.95rem;
          padding: 0;
          margin-left: 0.25rem;
          text-decoration: underline;
        }

        .btn-signin:hover {
          color: #764ba2;
        }

        @media (max-width: 480px) {
          .card {
            padding: 2rem 1.5rem;
          }

          .header h1 {
            font-size: 1.5rem;
          }

          .page {
            padding: 1rem;
          }
        }
      `}</style>

      <div className="page">
        <div className="card">
          <div className="header">
            <h1>Create Account</h1>
            <p>Sign up to get started</p>
          </div>

          <form onSubmit={formSubmitHandler} className="form">
            <div className="input-group">
              <label>Email Address</label>
              <input
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                type="email"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="input-group">
              <label>Full Name</label>
              <input
                onChange={(e) => setName(e.target.value)}
                value={name}
                type="text"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="input-group">
              <label>Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                type="password"
                placeholder="Create a password"
                required
              />
            </div>

            <button type="submit" className="btn-submit">
              Sign Up
            </button>
          </form>

          <div className="divider">or</div>

          <div className="signin-section">
            Already have an account?
            <button onClick={() => navigate('/signin')} className="btn-signin">
              Sign In
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Signup;