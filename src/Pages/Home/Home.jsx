import './Home.css'
import mobileHome from '../../assets/mobil-home.svg'
import desktopHome from '../../assets/desktop-home.svg'
import check from '../../assets/check.svg'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Home = () => {
  const [email, setEmail] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    localStorage.setItem("email", email);
  }, [email]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const email = e.target.elements[0].value;
    setEmail(email);
  };


  const handleClick = ()=>{
    if (email) {
      navigate('/modal', { state: { email } });
    }
  }

  return (
    <div className='home-container'>
      <div className='desktop-sec1'>
        <img src={mobileHome} alt="Logo" className='home-mobile' />
        <img src={desktopHome} alt="Logo" className='home-desktop' />
      </div>
      <div className='desktop-sec2'>
        <div>
          <div className='container'>
            <h1>Stay updated!</h1>
            <p>Join 60,000+ product managers receiving monthly updates on:</p>
            <div className='list'>
              <img src={check} alt="Check" className='check' />
              <span>Product discovery and building what matters</span>
            </div>
            <div className='list'>
              <img src={check} alt="Check" className='check' />
              <span>Measuring to ensure updates are a success</span>
            </div>
            <div className='list'>
              <img src={check} alt="Check" className='check' />
              <span>And much more!</span>
            </div>
          </div>
        </div>
        <form action="" onSubmit={handleSubmit} >
          <p>Email address</p>
          <input type="email" placeholder="Enter your email" required/>
          <button type='submit' onClick={handleClick} email={email}>Subscribe to monthly newsletter</button>
        </form>
      </div>
    </div>
  )
}

export default Home