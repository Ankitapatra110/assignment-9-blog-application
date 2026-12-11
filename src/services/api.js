
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/blogs"
});

// Get all blogs
export const getBlogs = async () => {
  const response = await API.get("/");
  return response.data;
};

// Add a new blog
export const addBlog = async (blog) => {
  const response = await API.post("/", {
    ...blog,
    date: new Date().toISOString().split("T")[0]
  });
  return response.data;
};

// Update a blog
export const updateBlog = async (id, blog) => {
  const response = await API.put(`/${id}`, blog);
  return response.data;
};

// Delete a blog
export const deleteBlog = async (id) => {
  const response = await API.delete(`/${id}`);
  return response.data;
};
