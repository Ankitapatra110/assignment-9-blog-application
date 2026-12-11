
import React from "react";
import BlogCard from "./BlogCard";

function BlogList({ blogs, onEdit, onDelete, loading }) {
  if (loading) {
    return <p>Loading blogs...</p>;
  }

  if (blogs.length === 0) {
    return <p>No blogs found. Add your first blog!</p>;
  }

  return (
    <div className="blog-list">
      {blogs.map((blog) => (
        <BlogCard
          key={blog.id}
          blog={blog}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default BlogList;
