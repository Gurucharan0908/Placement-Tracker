import React from 'react';

export default function Dashboard({ students, refresh }) {
  const clearAll = async () => {
    if (!window.confirm('Are you sure you want to clear all student records?')) return;

    try {
      const res = await fetch('http://localhost:4000/api/students', {
        method: 'DELETE',
      });
      const j = await res.json();
      if (j.ok) {
        alert('All student records cleared!');
        refresh();
      } else {
        alert('Error: ' + (j.error || 'unknown'));
      }
    } catch (err) {
      console.error(err);
      alert('Failed to clear dashboard.');
    }
  };

  return (
    <div
      style={{
        border: '1px solid #ddd',
        padding: 24,
        borderRadius: 12,
        backgroundColor: '#fff',
        boxShadow: '0 3px 10px rgba(0,0,0,0.1)',
        width: '95%',
        maxWidth: '1200px',
        margin: '40px auto',
      }}
    >
      <h2
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <span style={{ fontSize: '1.5rem' }}>Dashboard</span>
        <button
          onClick={clearAll}
          style={{
            padding: '8px 14px',
            backgroundColor: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: 6,
            cursor: 'pointer',
            fontWeight: 'bold',
          }}
        >
          Clear Dashboard
        </button>
      </h2>

      {students.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666' }}>No students yet</p>
      ) : (
        <div style={{ overflowX: 'auto' }}>
          <table
            style={{
              width: '100%',
              borderCollapse: 'collapse',
              fontSize: '15px',
            }}
          >
            <thead>
              <tr style={{ backgroundColor: '#f5f6fa' }}>
                <th style={headerCell}>Name</th>
                <th style={{ ...headerCell, width: '90px', textAlign: 'center' }}>Score</th>
                <th style={{ ...headerCell, width: '50%' }}>Suggestions</th>
                <th style={{ ...headerCell, width: '160px' }}>When</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => {
                const date = new Date(s.created_at);
                const formatted = date.toLocaleString();
                const rowStyle = {
                  backgroundColor: i % 2 === 0 ? '#ffffff' : '#fafafa',
                };
                return (
                  <tr key={s.id} style={rowStyle}>
                    <td style={cell}>{s.name}</td>
                    <td style={{ ...cell, textAlign: 'center', fontWeight: 'bold' }}>
                      {s.resume_score}
                    </td>
                    <td style={cell}>
                      {s.resume_meta && s.resume_meta.suggestions
                        ? s.resume_meta.suggestions.join(' | ')
                        : '—'}
                    </td>
                    <td style={{ ...cell, whiteSpace: 'nowrap' }}>{formatted}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const headerCell = {
  padding: '10px 8px',
  borderBottom: '2px solid #ccc',
  textAlign: 'left',
  fontWeight: 'bold',
  color: '#333',
};

const cell = {
  padding: '10px 8px',
  borderBottom: '1px solid #eee',
  verticalAlign: 'top',
  color: '#333',
};
