import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchUsers } from '../features/users/userSlice'

function UserList() {
  const dispatch = useDispatch()
  const { users, loading, error } = useSelector((state) => state.users)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  if (loading) return <p role="status">Loading users...</p>

  if (error) {
    return (
      <section>
        <p role="alert">Error: {error}</p>
        <button onClick={() => dispatch(fetchUsers())}>Retry</button>
      </section>
    )
  }

  return (
    <section>
      <h2>User List</h2>
      <button onClick={() => dispatch(fetchUsers())}>Refresh users</button>
      {users.map((user) => (
        <article key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
          <p>{user.company.name}</p>
        </article>
      ))}
    </section>
  )
}

export default UserList
