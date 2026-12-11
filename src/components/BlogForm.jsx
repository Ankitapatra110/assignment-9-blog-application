
import React, { useEffect, useState } from "react";

function BlogForm({ onSubmit, editingBlog, onCancel }) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");

  useEffect(() => {
    if (editingBlog) {
      setTitle(editingBlog.title);
      setAuthor(editingBlog.author);
      setContent(editingBlog.content);
      setImage(editingBlog.image || "");
      setVideo(editingBlog.video || "");
    } else {
      setTitle("");
      setAuthor("");
      setContent("");
      setImage("");
      setVideo("");
    }
  }, [editingBlog]);

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words!");
      return;
    }

    onSubmit({
      title,
      author,
      content,
      image,
      video
    });

    if (!editingBlog) {
      setTitle("");
      setAuthor("");
      setContent("");
      setImage("");
      setVideo("");
    }
  };

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <h2>{editingBlog ? "Edit Blog" : "Create New Blog"}</h2>

      <input
        type="text"
        placeholder="Blog Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Author Name"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
        required
      />

      <textarea
        placeholder="Write your blog..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
        rows="6"
      />

      <p>{wordCount}/1000 words</p>

      <input
        type="url"
        placeholder="Image URL (optional)"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <input
        type="url"
        placeholder="Video URL (optional)"
        value={video}
        onChange={(e) => setVideo(e.target.value)}
      />

      <button type="submit">
        {editingBlog ? "Update Blog" : "Add Blog"}
      </button>

      {editingBlog && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default BlogForm;
