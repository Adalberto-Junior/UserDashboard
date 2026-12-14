import { useState, useEffect, useRef } from 'react'
import './style.css'
import { FaTrash } from "react-icons/fa";
import api from '../../services/api'


function Home() {
  const [count, setCount] = useState(0)

  const [users, setUsers] = useState([])

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const ageRef = useRef(null);
  const phoneRef = useRef(null);
  // const formRef = useRef(null);
  const [error, setError] = useState('');

  async function getUsers() {
    try {
      const response = await api.get('/user/');
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      setError('Error fetching users.');
    }
  }

  function setUser() {
    const name = nameRef.current.value;
    const email = emailRef.current.value;
    const age = ageRef.current.value;
    const phone = phoneRef.current.value;

    if (!name || !email || !age || !phone) {
      alert('Please fill in all fields.');
      return;
    }

    if (isNaN(age) || age <= 0) {
      alert('Please enter a valid age.');
      return;
    }

    if (!/^\d{9}$/.test(phone)) {
      alert('Please enter a valid 9-digit phone number.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }

    const userData = {
      name,
      email,
      age,
      phone
    };

    api.post('/user/', userData)
      .then(response => {
        console.log('User registered:', response.data);
        getUsers(); // Refresh the user list after registration
      })
      .catch(error => {
        console.error('Error registering user:', error);
        setError('Error registering user.');
      });
  }

  function deleteUser(userId) {
    api.delete(`/user/${userId}`)
      .then(response => {
        console.log('User deleted:', response.data);
        getUsers(); // Refresh the user list after deletion
      })
      .catch(error => {
        console.error('Error deleting user:', error);
        setError('Error deleting user.');
      });
  }

  useEffect(() => {
    getUsers();
  }, [count]);

  return (
    <>
      <div className="container">
        <form action="" >

          <h1> User Registration</h1>
          <label htmlFor="name">Name:</label>
          <input type="text" id="name" name="name" ref={nameRef} />
          <label htmlFor="email">Email:</label>
          <input type="email" id="email" name="email" ref={emailRef} />
          <label htmlFor="age">Age:</label>
          <input type="number" id="age" name="age" ref={ageRef} />
          <label htmlFor="phone">Phone:</label>
          <input type="tel" id="phone" name="phone" ref={phoneRef} />

          <button type="button" onClick={() => setUser()}>
            Register
          </button>
        </form>

        <div className="user-list">
          {users.map((user) => (
            <div key={user.id} className="user-card">
              <p>Name: <span>{user.name}</span></p>
              <p>Email: <span>{user.email}</span></p>
              <p>Age: <span>{user.age}</span></p>
              <p>Phone: <span>{user.phone}</span></p>

              <button onClick={() => deleteUser(user.id)}>
                <FaTrash size="1.2em" color="red" />
              </button>
            </div>
          ))}

        </div>
      </div>
    </>
  )
}

export default Home
