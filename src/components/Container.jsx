import React from 'react'
const Container = ({ children, className }) => {
  return (
    <div className={"max-auto max-w-cotainer ${className}"}>
      {children}
    </div>
  )
}

export default Container