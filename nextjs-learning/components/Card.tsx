import React from 'react'
import styles from "./Card.module.css"

const Card = () => {
    return (
        <div className={styles.card}>
            <h2 className={styles.title}>Hello from a scoped card</h2>
        </div>
    )
}

export default Card