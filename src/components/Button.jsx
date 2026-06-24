import React from 'react'

const Button = ({text,className}) => {
  return (
    <button className={'text-xl text-white font-inter font-semibold bg-primary py-4 px-[42px] rounded-[10px] hover:bg-transparent hover:text-primary border border-transparent hover:border-primary duration-300 ${className}'}>{text}</button>
  )
}

export default Button