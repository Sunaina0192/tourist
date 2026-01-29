import React from 'react'
import { useNavigate } from 'react-router-dom';
function Home () {
  const navigate = useNavigate();

  const handleDiscover =()=>{
    navigate('/Destination')
  }
  return (
     <>
     <div className='main'>
      <h1>Find Yourself</h1> 
      <h1>Outside</h1>
      <h3>Book unique camping experiences on over 300,000 campsites,</h3>
      <h3>cabins,RV parks, Public parks and more.</h3>
      <button onClick={handleDiscover}>Discover</button>
   </div>
    </>
  ) 
}
export default Home
