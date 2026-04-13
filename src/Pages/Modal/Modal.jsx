import { useLocation, useNavigate } from 'react-router-dom'
import check from '../../assets/check.svg'
import './Modal.css'

const Modal = () => {
  const location = useLocation()
  const email = location.state?.email
  const navigate = useNavigate()
  return (
    <div className='modal-container'>
      <div className='modal-details'>
        <div className='text-container'>
          <img src={check} alt="Check" />
          <h1>Thanks for subscribing!</h1>
          <p>A confirmation email has been sent to <span>{email}</span>. Please open it and click the button inside to confirm your subscription</p>
        </div>
        <div className='button-container'>
          <button type='submit' onClick={() => navigate('/')}>Dismiss message</button>
        </div>
      </div>
    </div>
  )
}

export default Modal