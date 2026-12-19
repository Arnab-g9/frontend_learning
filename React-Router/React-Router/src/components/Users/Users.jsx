import React, { useEffect } from 'react'
import { fetchUsers } from '../../slice/userSlice'
import { useDispatch, useSelector } from "react-redux"

const Users = () => {
    const dispatch = useDispatch();
    const { users, loading, error } = useSelector((state) => state.users);

    useEffect(() => {
        dispatch(fetchUsers());
    }, [])

    if (loading) {
        return <h2>loading...</h2>
    }

    if (error) {
        return (
            <div>
                <h2>Error: {error}</h2>
                <button onClick={() => dispatch(fetchUsers())}>Retry</button>
            </div>
        )
    }
    return (
        <div>
            <h2>User List</h2>
            <button onClick={() => dispatch(fetchUsers())}>
                Refresh Users
            </button>

            {
                users.map((user) => {
                    return (
                        <div>
                            <h3>{user.name}</h3>
                            <h3>{user.email}</h3>
                            <h3>{user.company.name}</h3>
                        </div>
                    )
                })
            }
        </div>
    )
}

export default Users