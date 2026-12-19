import React, { memo } from 'react'

const Searchbar = ({ placeholder, onChange, value, onButtonClick }) => {
    return (
        <div className='p-4 flex flex-col gap-2'>
            <p>Search</p>
            <div className='flex flex-row gap-5 items-center'>
                <input type="text" placeholder={placeholder} onChange={onChange} value={value} className='flex flex-2 h-10 p-2 px-4' />
                <button onClick={onButtonClick} className='flex align-middle p-2 px-6 bg-blue-500 radius-m'>clear</button>
            </div>
        </div>
    )
}

export default memo(Searchbar);