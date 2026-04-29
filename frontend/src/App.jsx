import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = "https://employee-management-cx0z.onrender.com/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({ name: '', email: '', department: '', designation: '' });
  const [editingId, setEditingId] = useState(null);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get(API_URL);
      setEmployees(response.data);
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  };

  useEffect(() => { fetchEmployees(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post(API_URL, formData);
      }
      setFormData({ name: '', email: '', department: '', designation: '' });
      fetchEmployees();
    } catch (error) {
      console.error("Submission Error:", error);
      alert("Something went wrong. Check if the backend is live.");
    }
  };

  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setFormData({ name: emp.name, email: emp.email, department: emp.department, designation: emp.designation });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this employee?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchEmployees();
      } catch (error) {
        console.error("Delete Error:", error);
      }
    }
  };

  return (
    <div style={containerStyle}>
      <header style={headerStyle}>
        <h1>🚀 Employee Management</h1>
        <p>Full-Stack CRUD Application</p>
      </header>

      <section style={formSectionStyle}>
        <form onSubmit={handleSubmit} style={formStyle}>
          <input placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required style={inputStyle} />
          <input placeholder="Email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required style={inputStyle} />
          <input placeholder="Department" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} required style={inputStyle} />
          <input placeholder="Designation" value={formData.designation} onChange={(e) => setFormData({...formData, designation: e.target.value})} required style={inputStyle} />
          <button type="submit" style={{ ...btnStyle, backgroundColor: editingId ? '#ff9800' : '#4CAF50' }}>
            {editingId ? 'Update Employee' : 'Add Employee'}
          </button>
          {editingId && (
            <button onClick={() => {setEditingId(null); setFormData({name:'', email:'', department:'', designation:''})}} style={{...btnStyle, backgroundColor: '#757575'}}>
              Cancel
            </button>
          )}
        </form>
      </section>

      <section style={{ overflowX: 'auto' }}>
        <table style={tableStyle}>
          <thead>
            <tr style={{ backgroundColor: '#2196F3', color: 'white' }}>
              <th style={thStyle}>Name</th>
              <th style={thStyle}>Email</th>
              <th style={thStyle}>Department</th>
              <th style={thStyle}>Role</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length > 0 ? employees.map(emp => (
              <tr key={emp.id} style={{ borderBottom: '1px solid #ddd' }}>
                <td style={tdStyle}>{emp.name}</td>
                <td style={tdStyle}>{emp.email}</td>
                <td style={tdStyle}>{emp.department}</td>
                <td style={tdStyle}>{emp.designation}</td>
                <td style={tdStyle}>
                  <button onClick={() => handleEdit(emp)} style={actionBtnStyle}>Edit</button>
                  <button onClick={() => handleDelete(emp.id)} style={{ ...actionBtnStyle, color: '#f44336' }}>Delete</button>
                </td>
              </tr>
            )) : (
              <tr><td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>No employees found.</td></tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
}

const containerStyle = { maxWidth: '1000px', margin: 'auto', padding: '20px', fontFamily: 'system-ui, sans-serif' };
const headerStyle = { textAlign: 'center', marginBottom: '30px' };
const formSectionStyle = { backgroundColor: '#f5f5f5', padding: '20px', borderRadius: '10px', marginBottom: '30px' };
const formStyle = { display: 'flex', flexWrap: 'wrap', gap: '10px' };
const inputStyle = { flex: '1 1 200px', padding: '10px', borderRadius: '5px', border: '1px solid #ccc' };
const btnStyle = { padding: '10px 20px', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' };
const tableStyle = { width: '100%', borderCollapse: 'collapse', marginTop: '20px' };
const thStyle = { padding: '12px', textAlign: 'left' };
const tdStyle = { padding: '12px' };
const actionBtnStyle = { background: 'none', border: 'none', color: '#2196F3', cursor: 'pointer', fontWeight: 'bold', marginRight: '10px' };

export default App;
