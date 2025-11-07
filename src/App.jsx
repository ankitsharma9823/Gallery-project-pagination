import axios from 'axios'
import React, { useState, useEffect } from 'react'
import Card from "../src/components/Card"

const App = () => {
  const [data, setData] = useState([])
  const [index, setIndex] = useState(1)
  const [loading, setLoading] = useState(true) // 👈 added

  const getdata = async () => {
    setLoading(true)
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=14`)
    setData(response.data)
    setLoading(false)
  }

  useEffect(() => {
    getdata()
  }, [index])

  // ✅ Your original logic with small tweak
  let printUserData =
    loading ? (
      <div className={`flex justify-center items-center w-full ${data.length === 0 ? 'h-screen' : 'h-20'} `}>
        <h3 className="text-xl font-semibold text-gray-600 animate-pulse">Loading...</h3>
      </div>
    ) : (
      data.map((item, idx) => (
        <Card key={idx} image={item.download_url} author={item.author} />
      ))
    )

  return (
    <div className="min-h-screen flex flex-col justify-between">
      {/* Cards or Loading in center */}
      <div className={"flex flex-wrap gap-4 justify-center p-4"}>
        {printUserData}
      </div>

      {/* Pagination buttons */}
      <div className='flex justify-center items-center gap-5 p-4'>
        <button
          className='bg-blue-700 p-2 rounded-xl h-full text-white font-bold disabled:opacity-50'
          disabled={loading}
          onClick={() => {
            if (index > 1) {
              setData([])
              setIndex(index - 1)
            }
          }}
        >
          Previous
        </button>

        <h1>Page: {index}</h1>

        <button
          className='bg-blue-700 p-2 rounded-xl h-full text-white font-bold disabled:opacity-50'
          disabled={loading}
          onClick={() => {
            setData([])
            setIndex(index + 1)
          }}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
