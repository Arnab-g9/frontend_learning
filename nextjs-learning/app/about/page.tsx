import React from 'react'
import type { Metadata } from 'next'
import BackButton from "../../app/back-button"
export const metadata: Metadata = {
    title: "About us",
    description: "earn more about our team and mission"
}

const About = () => {
    return (
        <>
            <div>This is the about page</div>
            <BackButton />
        </>
    )
}

export default About