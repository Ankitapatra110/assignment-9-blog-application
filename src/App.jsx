
import React, { useEffect, useState } from "react";

import Header from "./components/Header";
import BlogForm from "./components/BlogForm";
import BlogList from "./components/BlogList";
import SearchBar from "./components/SearchBar";

import {
  getBlogs,
  addBlog,
  updateBlog,
  deleteBlog
} from "./services/api";

import "./App.css";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [search, setSearch] = useState("");
  const [editingBlog, setEditingBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load blogs from backend
  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const data = await getBlogs();
      setBlogs(data);
      setError("");
    } catch (err) {
      setError("Unable to load blogs. Please check your server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Add or update blog
  const handleSubmit = async (blog) => {
    try {
      if (editingBlog) {
        await updateBlog(editingBlog.id, blog);
        setEditingBlog(null);
      } else {
        await addBlog(blog);
      }

      fetchBlogs();
    } catch (err) {
      alert("Something went wrong!");
    }
  };

  // Delete blog
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      try {
        await deleteBlog(id);
        fetchBlogs();
      } catch (err) {
        alert("Unable to delete blog!");
      }
    }
  };

  // Search blogs
  const filteredBlogs = blogs.filter((blog) =>
    `${blog.title} ${blog.author} ${blog.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header />

      <main className="container">
        <BlogForm
          onSubmit={handleSubmit}
          editingBlog={editingBlog}
          onCancel={() => setEditingBlog(null)}
        />

        <SearchBar
          search={search}
          setSearch={setSearch}
        />

        {error && <p className="error">{error}</p>}

        <BlogList
          blogs={filteredBlogs}
          onEdit={setEditingBlog}
          onDelete={handleDelete}
          loading={loading}
        />
      </main>
    </div>
  );
}

export default App;
