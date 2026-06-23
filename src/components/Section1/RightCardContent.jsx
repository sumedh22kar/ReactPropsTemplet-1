import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className='absolute top-0 left-0 h-full w-full  p-10 flex flex-col justify-between'>
        <h2 className='bg-white text-2xl font-semibold rounded-full h-12 w-12 flex justify-center items-center'>
            {props.id+1}
        </h2>
        <div>
            <p className='text-shadow-3xs text-xl leading-normal text-white mb-14'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Sint ipsam officiis, iusto alias ratione tempora?</p>
            <div className='flex justify-between'>
                <button style={{background:props.color}}className=' text-white font-semibold px-8 py-2 rounded-full'>{props.tag}</button>
                <button className=' text-white font-semibold px-3 py-2 rounded-full'>
                    <i className="ri-arrow-right-line"></i>
                </button>
            </div>
        </div>
       

    </div>
  )
}

export default RightCardContent