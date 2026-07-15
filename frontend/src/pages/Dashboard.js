import React, { useEffect, useState } from 'react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { getAnalytics } from '../api/taskApi';

const COLORS = {
  completed: '#27ae60',
  inProgress: '#f39c12',
  pending: '#e74c3c',
};

function Dashboard() {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showWarmupMessage, setShowWarmupMessage] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowWarmupMessage(true);
    }, 2500);

    const fetchAnalytics = async () => {
      try {
        const data = await getAnalytics();
        setAnalytics(data);
      } catch (err) {
        console.error('Failed to load analytics:', err);
      } finally {
        clearTimeout(timer);
        setLoading(false);
      }
    };
    fetchAnalytics();

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading analytics...</p>
        {showWarmupMessage && (
          <p className="warmup-helper">
            ⚡ Waking up backend server (Render free tier spin-up can take up to 30s)
          </p>
        )}
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="dashboard-loading">
        <p>Unable to load analytics. Please try again.</p>
      </div>
    );
  }

  const pieData = [
    { name: 'Completed', value: analytics.completed || 0 },
    { name: 'In Progress', value: analytics.inProgress || 0 },
    { name: 'Pending', value: analytics.pending || 0 },
  ].filter((d) => d.value > 0);

  const pieColors = [COLORS.completed, COLORS.inProgress, COLORS.pending];

  const completionRate = analytics.completionRate || 0;

  return (
    <div className="dashboard">
      <div className="page-header">
        <h1>Productivity Dashboard</h1>
        <p className="page-subtitle">Track your task progress and productivity metrics</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <span className="stat-count">{analytics.total}</span>
            <span className="stat-label">Total Tasks</span>
          </div>
        </div>
        <div className="stat-card stat-card-success">
          <div className="stat-icon">✅</div>
          <div className="stat-info">
            <span className="stat-count">{analytics.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>
        <div className="stat-card stat-card-warning">
          <div className="stat-icon">🔄</div>
          <div className="stat-info">
            <span className="stat-count">{analytics.inProgress}</span>
            <span className="stat-label">In Progress</span>
          </div>
        </div>
        <div className="stat-card stat-card-danger">
          <div className="stat-icon">⏳</div>
          <div className="stat-info">
            <span className="stat-count">{analytics.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
        </div>
      </div>

      <div className="dashboard-row">
        <div className="chart-container">
          <h2>Task Distribution</h2>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={110}
                  paddingAngle={5}
                  dataKey="value"
                  animationBegin={0}
                  animationDuration={800}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={pieColors[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'rgba(255,255,255,0.95)',
                    border: 'none',
                    borderRadius: '12px',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="no-data">No tasks to display</div>
          )}
        </div>

        <div className="chart-container">
          <h2>Completion Rate</h2>
          <div className="completion-rate">
            <div className="rate-circle">
              <span className="rate-value">{Math.round(completionRate)}%</span>
            </div>
            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
            <p className="rate-text">
              {analytics.completed} of {analytics.total} tasks completed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
