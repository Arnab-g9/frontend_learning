import Link from 'next/link'
import React from 'react'

type navbarProps = {
    name: string
}

const Navbar = ({ name }: navbarProps) => {
    return (
        <nav className='flex items-center justify-between px-8 py-4 border-b'>
            <h1 className='text-xl font-bold'>
                My name is {name}
            </h1>

            <div className='flex gap-6'>
                <Link href="/">Home</Link>
                <Link href="/about">Home</Link>
                <Link href="/contact">Home</Link>
            </div>
        </nav>
    )
}

export default Navbar