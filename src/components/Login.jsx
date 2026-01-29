import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function LoginForm() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [loggedIn, setLoggedIn] = useState(false);

  const navigate = useNavigate();

  // Real-time validation functions
  const validateUsername = (value) => {
    if (!value) return 'Username is required';
    else if (!/^[A-Za-z\s]+$/.test(value)) return 'Username must contain only letters';
    else return '';
  };

  const validatePassword = (value) => {
    if (!value) return 'Password is required';
    else if (value.length < 6) return 'Password must be at least 6 characters';
    else return '';
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    setErrors((prev) => ({ ...prev, username: validateUsername(value) }));
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setErrors((prev) => ({ ...prev, password: validatePassword(value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Check if there are any errors left
    if (!errors.username && !errors.password && username && password) {
      setLoggedIn(true);
      alert('Successfully submitted');
      navigate('/');
    }
  };

  return (
    <div className='top'>
      <div className='loginone'>
        <form onSubmit={handleSubmit}>
          <h2>Login</h2>

          <input
            type="text"
            name="username"
            placeholder="Username"
            value={username}
            onChange={handleUsernameChange}
          />
          {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
          <br /><br />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={handlePasswordChange}
          />
          {errors.password && <p style={{ color: 'red' }}>{errors.password}</p>}
          <br /><br />

          <a>Forget Password?</a><br /><br />

          <button type='submit'>LOGIN</button>
          <br /><br />

          <p className='signing'>
            Don't have an account? <a href='signup'> Sign Up</a>
          </p>
        </form>
      </div>

      <div className='pic'>
        <span className='right-top'></span>
        <span className='right-bottom'></span>
      </div>
    </div>
  );
}

export default LoginForm;
