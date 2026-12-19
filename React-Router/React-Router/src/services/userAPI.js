const BASE_URL = "https://jsonplaceholder.typicode.com";

export const fetchUserAPI = async () => {
    const res = await fetch(`${BASE_URL}/users`);
    const data = res.json();
    console.log("This is user data inside the real api >>>", data)
    return data;
}