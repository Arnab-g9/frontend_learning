import React from 'react'
import Counter from '@/components/counter'
import Navbar from '@/components/navbar'
import Card from '@/components/Card'
import CardTailwind from '@/components/CardTailwind'

const Home = () => {
  return (
    <div>
      <Navbar name='Sam' />
      <Counter />
      <Card />
      <CardTailwind />
    </div>
  )
}

export default Home