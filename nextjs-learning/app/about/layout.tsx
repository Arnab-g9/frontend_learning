import React from 'react'

const AboutLayout = ({ children }: { children: React.ReactNode }) => {
    return (
        <section>
            <nav>About section nav</nav>
            {children}
        </section>
    )
}

export default AboutLayout