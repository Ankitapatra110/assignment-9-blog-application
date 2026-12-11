
import React from "react";

function BlogCard({ blog, onEdit, onDelete }) {
  return (
    <div className="blog-card">
      {blog.image && (
        <img src={blog.image} alt={blog.title} className="blog-image" />
      )}

      <h2>{blog.title}</h2>

      <p className="blog-author">By {blog.author}</p>

      <p>{blog.content}</p>

      {blog.video && (
        <p>
          <a href={blog.video} target="_blank" rel="noreferrer">
            Watch Video
          </a>
        </p>
      )}

      <p className="blog-date">{blog.date}</p>

      <div className="blog-actions">
        <button onClick={() => onEdit(blog)}>Edit</button>
        <button onClick={() => onDelete(blog.id)}>Delete</button>
      </div>
    </div>
  );
}

export default BlogCard;
