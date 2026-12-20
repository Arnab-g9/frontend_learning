import React from 'react'
import Counter from '@/components/counter'
import Navbar from '@/components/navbar'

const Home = () => {
  return (
    <div>
      <Navbar name='Sam' />
      <Counter />
    </div>
  )
}

export default Home