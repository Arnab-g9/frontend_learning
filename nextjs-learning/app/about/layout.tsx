import React from 'react'

const AboutLayout = ({ children }: { childen: React.ReactNode }) => {
    return (
        <section>
            <nav>About section nav</nav>
            {children}
        </section>
    )
}

export default AboutLayout