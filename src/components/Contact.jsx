import React from 'react';
import { useState } from 'react';
function Conatct() {
  const [username, setUsername] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setemail] = useState('');
  const [message, setmessage] = useState('');
  let [submitted, setSubmitted] = useState(false);

  const [errors, setErrors] = useState({});
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    // Username: only letters
    if (!username) newErrors.username = 'Username is required';
    else if (!/^[A-Za-z\s]+$/.test(username)) newErrors.username = 'Username must contain only letters';

    // Mobile: exactly 10 digits
    if (!mobile) newErrors.mobile = 'Mobile number is required';
    else if (!/^\d{10}$/.test(mobile)) newErrors.mobile = 'Mobile must be 10 digits';

    // Email: must end with .com
    if (!email) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.com$/.test(email)) newErrors.email = 'Email must be valid and end with .com';

    // Message: max 150 characters
    if (!message) newErrors.message = 'Message is required';
    else if (message.length > 150) newErrors.message = 'Message cannot exceed 150 characters';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmitted(true);
      console.log({ username, mobile, email, message });
    }
  };
  return (
    <>
      {submitted ? (<h1 className='h1'>Thank you for contacting us!</h1>) : (<div>
        <div>
          <div className='contact'>
            <h1>Ready To Start Your Next Adventure?</h1>
            <form onSubmit={handleSubmit}>
              <h3>Get in Touch</h3>
              <input type="text" name="username" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
              {errors.username && <p style={{ color: 'red' }}>{errors.username}</p>}
              <br />
              <br></br>
              <input type="number" name="mobile" placeholder="Mobile no." value={mobile} onChange={(e) => setMobile(e.target.value)} />
              {errors.mobile && <p style={{ color: 'red' }}>{errors.mobile}</p>}

              <br />
              <br></br>
              <input type='email' name="email" placeholder="Email" value={email} onChange={(e) => setemail(e.target.value)} /><br></br>
              {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}

              <br></br>
              <input type="text" name="message" placeholder='message' value={message} onChange={(e) => setmessage(e.target.value)} maxLength={100} /> <br></br>
              {errors.message && <p style={{ color: 'red' }}>{errors.message}</p>}

              <br></br>
              <button type='submit' >Submit</button>
              <p>We are here to meet any business need and to promote your company online!</p>
              <div className='no'>
                <h2>PHONE NO.  (+918888888888)</h2>
                <h2>Location: Himachal Tour</h2>
                <a href="">MAIL:Contact_94@gmail.com</a>
              </div>

            </form>
          </div>
        </div>
      </div>
      )}
    </>
  );


}

export default Conatct;

