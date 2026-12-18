import { useEffect, useState } from 'react';
import './App.css';

const API = '/api';

function App() {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  // GET USERS
  const fetchUsers = async () => {
    try {
      const response = await fetch(`${API}/users`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Error fetching users:', error);
      alert('Cannot connect to backend');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ADD USER
  const addUser = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`${API}/users`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ name, email })
      });

      if (!response.ok) {
        throw new Error('Unable to add user');
      }

      setName('');
      setEmail('');
      fetchUsers();

    } catch (error) {
      alert(error.message);
    }
  };

  // UPDATE USER
  const updateUser = async (user) => {
    const newName = prompt('Enter new name:', user.name);

    if (!newName) return;

    const newEmail = prompt('Enter new email:', user.email);

    if (!newEmail) return;

    try {
      const response = await fetch(`${API}/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: newName,
          email: newEmail
        })
      });

      if (!response.ok) {
        throw new Error('Unable to update user');
      }

      fetchUsers();

    } catch (error) {
      alert(error.message);
    }
  };

  // DELETE USER
  const deleteUser = async (id) => {
    if (!window.confirm('Are you sure you want to delete this user?')) {
      return;
    }

    try {
      const response = await fetch(`${API}/users/${id}`, {
        method: 'DELETE'
      });

      if (!response.ok) {
        throw new Error('Unable to delete user');
      }

      fetchUsers();

    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container">

      <h1>GISEX Application</h1>
      <p>User Management System</p>

      <form onSubmit={addUser}>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">Add User</button>

      </form>

      <h2>Registered Users</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button onClick={() => updateUser(user)}>
                  Edit
                </button>

                <button onClick={() => deleteUser(user.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
