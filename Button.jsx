import React from 'react'

const Button = (props) => {
    return (
        <button className='bg-gradient-to-b from-red-400 to red-400 text-white px-8 py-3 rounded-lg text-lg hover:scale-105 hover:to-red-600 transition-all duration-300 cursor-pointer'>
            {props.content}
        </button>
    )
}

export default Button
