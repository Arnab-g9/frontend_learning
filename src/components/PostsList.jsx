import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchPostsRequest } from '../features/posts/postsSagaSlice'
import '../App.css'

function PostsList() {
  const dispatch = useDispatch()
  const { posts, loading, error } = useSelector((state) => state.posts)

  useEffect(() => {
    dispatch(fetchPostsRequest())
  }, [dispatch])

  if (loading) {
    return <p role="status">Loading posts...</p>
  }

  if (error) {
    return (
      <section>
        <p className="error" role="alert">Error: {error}</p>
        <button onClick={() => dispatch(fetchPostsRequest())}>Retry</button>
      </section>
    )
  }

  return (
    <section>
      <div>
        <h2>Posts List</h2>
        <button onClick={() => dispatch(fetchPostsRequest())}>Refresh posts</button>
      </div>
      <div className="posts-list">
        {posts.map((post) => (
          <article className="post" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default PostsList
