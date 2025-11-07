import React from 'react'

const Card = ({ image, author }) => {
  return (
    <div className="flex flex-col items-center p-2  gap-10 rounded shadow w-40 h-full">
      <img
        src={image}
        alt={author}
        className="w-full h-50 object-cover mb-2"
      />
      <h1 className="text-sm font-medium text-center">{author}</h1>
    </div>
  )
}

export default Card
