import React, { useCallback, useEffect, useMemo, useState } from 'react'
import AddTask from '../components/AddTask/AddTask'

interface ITaskList {
    id: string;
    name: string;
    completed: boolean
}

const Tabs = {
    ALL: "all",
    ACTIVE: "active",
    COMPLETED: "completed"
} as const

type Tabs = typeof Tabs[keyof typeof Tabs];

const Todo = () => {
    const [task, setTask] = useState<string>("");
    const [taskList, setTaskList] = useState<ITaskList[]>([]);
    const [editTaskId, setEditTskId] = useState<string>('');
    const [tab, setTab] = useState<Tabs>(Tabs.ALL);

    const filteredTasks = useMemo(() => {
        switch (tab) {
            case "all":
                return taskList;
            case "active":
                return taskList.filter((item, idx) => !item.completed);
            default:
                return taskList.filter((item, idx) => item.completed);
        }
    }, [tab, taskList])

    const pedingTaskNumber = useMemo(() => {
        return taskList.filter((item, idx) => !item.completed).length
    }, [taskList])

    const handleTaskChange = useCallback((e) => {
        setTask(e.target.value);
        console.log(e.target.value)
    }, [])

    const handleAddTask = useCallback(() => {
        if (!task.trim()) return;
        if (editTaskId) {
            const newTaskList = taskList.map((item, idx) => item.id === editTaskId ? { ...item, name: task } : item);
            setTaskList(newTaskList);
            setTask("");
            setEditTskId("");
            return;
        }
        const newTask = {
            id: crypto.randomUUID(),
            name: task,
            completed: false
        }
        const newTaskList = [...taskList, newTask];
        setTaskList(newTaskList);
        setTask("");

    }, [taskList, editTaskId, task]);

    // const handleClickTask = useCallback((item: ITaskList) => {
    //     console.log(item);
    //     const modifiedArr = taskList.map((it, idx) => it.id === item.id ? { ...item, completed: !item.completed } : it);
    //     setTaskList(modifiedArr);
    // }, [taskList]);

    const handleClickTask = useCallback((id: string) => {
        setTaskList(prev =>
            prev.map(item =>
                item.id === id
                    ? { ...item, completed: !item.completed }
                    : item
            )
        );
    }, []);

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleAddTask();
        }
    }

    const handleClickTabs = useCallback((key: Tabs) => {
        setTab(key);
    }, [])

    // const handleDeleteTask = useCallback((item: ITaskList) => {
    //     console.log(item);
    //     const filteredArr = taskList.filter((it, index) => it.id !== item.id);
    //     setTaskList(filteredArr);
    // }, [taskList])

    const handleDeleteTask = useCallback((id: string) => {
        setTaskList(prev => prev.filter(item => item.id !== id));

        if (editTaskId === id) {
            setEditTskId("");
            setTask("");
        }
    }, [editTaskId]);

    const handleEditTask = useCallback((item: ITaskList) => {
        setEditTskId(item.id);
        setTask(item.name);
    }, [])

    return (
        <div className='p-6 gap-4'>
            <div>Task Due Today!</div>
            <p>Pending Task: {pedingTaskNumber}</p>
            <AddTask onChange={handleTaskChange} value={task} onAddTask={handleAddTask} onKeyDown={handleKeyDown} />

            <div className='flex gap-30 mt-6'>
                <p className={`${tab === Tabs.ALL && "px-3 bg-blue-600 rounded-md text-white"}`} onClick={() => handleClickTabs(Tabs.ALL)}>All</p>
                <p className={`${tab === Tabs.ACTIVE && "px-3 bg-blue-600 rounded-md text-white"}`} onClick={() => handleClickTabs(Tabs.ACTIVE)}>Active</p>
                <p className={`${tab === Tabs.COMPLETED && "px-3 bg-blue-600 rounded-md text-white"}`} onClick={() => handleClickTabs(Tabs.COMPLETED)}>completed</p>
            </div>

            <div className='mt-5 gap-5 flex-col'>
                {
                    !filteredTasks.length ? <div>
                        <p>There is no task. please add some now!</p>
                    </div> : <>
                        {
                            filteredTasks.map((item, idx) => <div key={item.id} className={`flex justify-between ${item.completed && "line-through"}`} onClick={() => handleClickTask(item)}>
                                <p>{item.name}</p>
                                <div className='flex gap-10'>
                                    <p onClick={(e) => {
                                        e.stopPropagation();
                                        handleEditTask(item)
                                    }}>edit</p>
                                    <p onClick={(e) => {
                                        e.stopPropagation();
                                        handleDeleteTask(item)
                                    }}>delete</p>
                                </div>
                            </div>)
                        }</>
                }
            </div>
        </div>
    )
}

export default Todo