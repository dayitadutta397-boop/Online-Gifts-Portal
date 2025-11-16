import React from 'react'

const Heading = (props) => {
    return (
        <div className='w-fit mx-auto bg-white-300'>
            <h2 className='md:text-5xl text-[2,5rem] font-bold'>
                <span className='text-purple-500'>{props.highlight}</span> {props.heading}
            </h2>
            <div className='w-34 h-1 bg-red-300 mt-6 ml-auto'></div>
        </div>



    )
}

export default Heading
