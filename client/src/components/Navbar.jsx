import { assets } from '../assets/assets'
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const {navigate, token} = useAppContext()
  return (
    <div className='flex cursor-pointer justify-between items-center py-2 mx-8 sm:mx-20 xl:mx-32'>
        <img onClick={()=>navigate('/')} src={assets.logo} className='w-32 sm:w-44' alt="Logo" />
        <button onClick={()=>navigate('/admin')}  className='flex items-center gap-2 rounded-full text-sm cursor-pointer bg-primary text-white px-10 py-2.5'>
          {token ? 'Dashboard' : 'Login'} 
          <img src={assets.arrowlogin} className='w-4'  alt="" /></button>    
    </div>
  )
}

export default Navbar
