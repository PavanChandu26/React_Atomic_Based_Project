const RightCardContext = (props) => {
  return (
    <div >
      
            <div className='absolute top-6 left-6'>
                <h2 className=' flex  items-center justify-center text-2xl font-bold w-10 h-10 bg-white rounded-full text-black'>{props.id+1}</h2>
            </div>
            
         
            <div className='absolute bottom-0 left-0 right-0 p-6  from-black/80 via-black/50 to-transparent text-white'>
                {/* Text Content */}
                <div className='mb-4'>
                    <p className=' text-shadow-2xs text-sm leading-relaxed'>
                        Lorem ipsum dolor sit amet<br />
                        consectetur adipisicing elit. Sunt,<br />
                        quaerat.
                    </p>
                </div>
         
                <div className='flex justify-between items-center'>
                    <button className='px-4 py-2 text-sm font-medium  bg-white text-black rounded-full hover:bg-black hover:text-white transition-colors'>
                       {props.tag } 
                    </button>
                    <button className='w-10 h-10 flex items-center justify-center bg-black text-white rounded-full hover:bg-white hover:text-black transition-colors '>
                        <i className="ri-arrow-right-up-line "></i>
                    </button>
                </div>
            </div>
    </div>
  );
}

export default RightCardContext;
