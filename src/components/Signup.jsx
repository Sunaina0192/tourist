import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Signup() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmedPassword, setConfirmedPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [signedIn, setSignedIn] = useState(false);

  const navigate = useNavigate();

  // Real-time validation functions
  const validateUsername = (value) => {
    if (!value) return 'Username is required';
    else if (!/^[A-Za-z\s]+$/.test(value)) return 'Username must contain only letters';
    else return '';
  };

  const validateEmail = (value) => {
    if (!value) return 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.com$/.test(value)) return 'Email must end with .com';
    else return '';
  };

  const validatePassword = (value) => {
    if (!value) return 'Password is required';
    else if (value.length < 6) return 'Password must be at least 6 characters';
    else return '';
  };

  const validateConfirmedPassword = (value) => {
    if (!value) return 'Confirm password is required';
    else if (value !== password) return 'Passwords do not match';
    else return '';
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    setErrors((prev) => ({ ...prev, username: validateUsername(value) }));
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    setErrors((prev) => ({ ...prev, email: validateEmail(value) }));
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setErrors((prev) => ({
      ...prev,
      password: validatePassword(value),
      confirmedPassword: validateConfirmedPassword(confirmedPassword),
    }));
  };

  const handleConfirmedPasswordChange = (e) => {
    const value = e.target.value;
    setConfirmedPassword(value);
    setErrors((prev) => ({ ...prev, confirmedPassword: validateConfirmedPassword(value) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit only if no errors
    if (
      !errors.username &&
      !errors.email &&
      !errors.password &&
      !errors.confirmedPassword &&
      username &&
      email &&
      password &&
      confirmedPassword
    ) {
      setSignedIn(true);
      alert('Successfully submitted');
      navigate('/');
    }
  };

  return (
    <>
      {signedIn ? navigate('/') : (
        <div className='top'>
          <div className='loginone'>
            <form onSubmit={handleSubmit}>
              <span className='left-top'></span>
              <span className='left-bottom'></span>
              <h2>SignUp</h2>

              <div style={{ position: 'relative', display: 'inline-block' }}>
                <input
                  type="text"
                  name="username"
                  placeholder="Username"
                  value={username}
                  onChange={handleUsernameChange}
                />
                {username && !errors.username && (
                  <span style={{
                    color: 'green',
                    position: 'absolute',
                    right: '10px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                  
                  }}>
                    ✔
                  </span>
                )}
              </div>
              {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
              <br /><br />

              <input
                type="email"
                name="email"
                placeholder="Email"
                value={email}
                onChange={handleEmailChange}
              />
              {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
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

              <input
                type="password"
                name="confirmpassword"
                placeholder="Confirm Password"
                value={confirmedPassword}
                onChange={handleConfirmedPasswordChange}
              />
              {errors.confirmedPassword && <p style={{ color: 'red' }}>{errors.confirmedPassword}</p>}
              <br /><br />

              <button type="submit">SignUp</button>
              <a href='/signup'>Or SignUp with google <img></img></a>
            </form>
          </div>

          <div className='pics'>
            <span className='right-top'></span>
            <span className='right-bottom'></span>
          </div>
        </div>
      )}
    </>
  );
}

export default Signup;

