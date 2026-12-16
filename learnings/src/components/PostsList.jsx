import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchPosts } from "../features/posts/postsSlice";
import { fetchPostsRequest } from "../features/posts/postsSagaSlice";

function PostsList() {
    const dispatch = useDispatch();

    const { posts, loading, error } = useSelector((state) => state.posts)

    console.log("Posts >>>", posts)
    useEffect(() => {
        dispatch(fetchPostsRequest())
    }, [dispatch])

    if (loading) {
        return <h2>Loading Posts ....</h2>
    }

    if (error) {
        return (
            <div>
                <h2>Error: {error}</h2>
                <button onClick={() => dispatch(fetchPostsRequest())}>Retry</button>
            </div>
        )
    }
    return (
        <div>
            <h2>Posts List</h2>
            <button onClick={() => { }}>Refresh posts</button>

            {
                posts.map((post) => <div>
                    <p>{post.name}</p>
                </div>)
            }
        </div>
    )
}

export default PostsList