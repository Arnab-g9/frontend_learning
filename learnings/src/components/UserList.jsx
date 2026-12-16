import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers } from "../features/users/userSlice";

function UserList() {
    const dispatch = useDispatch();

    const { users, loading, error } = useSelector((state) => state.users);

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch])

    if (loading) {
        return <h2>Loading Users....</h2>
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

            <button onClick={() => dispatch(fetchUsers())}>Refresh users</button>

            {
                users.map((user) => <div key={user.id}>
                    <h3>{user.name}</h3>
                    <h3>{user.email}</h3>
                    <h3>{user.id}</h3>
                    <h3>{user.company.name}</h3>
                </div>)
            }
        </div>
    )
}

export default UserList;