import React from 'react'

interface IAddTask {
    onChange: (e) => void;
    value: string;
    onAddTask: () => void;
    onKeyDown: (e) => void
}

const AddTask = ({ onChange, value, onAddTask, onKeyDown }: IAddTask) => {
    return (
        <div className='flex items-center gap-10'>
            <input type='text' placeholder='add task here!' onChange={onChange} value={value} className='border-1 flex-1 p-3 rounded-md' onKeyDown={onKeyDown} />
            <button className='p-3 px-12 rounded-md bg-blue-600 text-white' onClick={onAddTask}>Add</button>
        </div>
    )
}

export default AddTask