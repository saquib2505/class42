import React from 'react'

const RatingCard = ({title, text}) => {
  return (
    <div>
        <h3 className="text-[50px] text-third font-bold font-inter">{title}</h3>
                        <p className="pb-20 text-xl font-medium text-secondary font-inter ">{text}</p>
    </div>
  )
}

export default RatingCard