const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchPostsAPI = async () => {
    const response = await fetch(`${BASE_URL}/posts`);
    if (!response.ok) {
        throw new Error("Failed to fetch posts");
    }
    return response.json();
}