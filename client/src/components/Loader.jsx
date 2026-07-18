
const Loader = () => {
  return (
    <div 
      className='flex flex-col justify-center items-center h-screen bg-slate-900/50 backdrop-blur-sm' 
      role="status" 
      aria-live="polite"
    >
      <div className="relative flex items-center justify-center h-20 w-20">
        {/* Outer Glowing Gradient Ring */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 animate-spin opacity-75 blur-[2px]"></div>
        
        {/* Inner Dark Mask to create the crisp ring effect */}
        <div className="absolute inset-[4px] rounded-full bg-slate-900"></div>
        
        {/* Center Pulsing Dot */}
        <div className="h-4 w-4 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400 animate-ping"></div>
      </div>
      
      {/* Sleek Typography with Letter Spacing */}
      <h1 className='mt-6 text-sm font-semibold tracking-widest text-slate-300 uppercase animate-pulse'>
        Loading...
      </h1>
    </div>
  )
}

export default Loader
