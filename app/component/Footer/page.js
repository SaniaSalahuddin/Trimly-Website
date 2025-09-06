import React from 'react'

const Footer = () => {
  return (
    <div className='w-full bg-gray-900 text-center text-white  flex flex-col gap-2 py-5 fixed bottom-0'>
        <div className='text-2xl'><span className='font-bold'>Trimly</span> -- URL Shortener</div>
        <div className='text-xl '>Made with <span> <lord-icon
    src="https://cdn.lordicon.com/nvsfzbop.json"
    trigger="hover"
    colors="primary:#c71f16,secondary:#e83a30"
    className="py-2"
    style={{width:"50px", height:"50px"}}>
</lord-icon></span> by Sania Salahuddin</div>
      
    </div>
  )
}

export default Footer
