import { useEffect, useState } from "react";
import "./App.css";

const API = "http://localhost:3001/blogs";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");
      const response = await fetch(API);
      if (!response.ok) throw new Error("Failed to load blogs");
      const data = await response.json();
      setBlogs(data);
    } catch {
      setError("Unable to load blogs. Please start JSON Server.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const resetForm = () => {
    setTitle("");
    setAuthor("");
    setContent("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const wordCount = content.trim().split(/\s+/).filter(Boolean).length;

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words.");
      return;
    }

    const blogData = {
      title,
      author,
      content,
      date: new Date().toISOString().slice(0, 10)
    };

    try {
      const url = editingId ? `${API}/${editingId}` : API;
      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(blogData)
      });

      if (!response.ok) throw new Error("Unable to save blog");

      resetForm();
      fetchBlogs();
    } catch {
      setError("Could not save blog. Please try again.");
    }
  };

  const editBlog = (blog) => {
    setTitle(blog.title);
    setAuthor(blog.author);
    setContent(blog.content);
    setEditingId(blog.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteBlog = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const response = await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) throw new Error("Delete failed");

      setBlogs(blogs.filter((blog) => blog.id !== id));
    } catch {
      setError("Could not delete blog.");
    }
  };

  const filteredBlogs = blogs.filter((blog) =>
    `${blog.title} ${blog.author} ${blog.content}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <h1>My Blog App</h1>
        <p>Create, manage and share your blogs</p>
      </header>

      <main className="container">
        <section className="form-card">
          <h2>{editingId ? "Update Blog" : "Create New Blog"}</h2>

          <form onSubmit={handleSubmit}>
            <label>Blog Title</label>
            <input
              type="text"
              placeholder="Enter blog title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <label>Author Name</label>
            <input
              type="text"
              placeholder="Enter author name"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              required
            />

            <label>Blog Content (Maximum 1000 words)</label>
            <textarea
              placeholder="Write your blog here..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              rows="6"
            />

            <p className="word-count">
              Words: {content.trim() ? content.trim().split(/\s+/).length : 0}/1000
            </p>

            <div className="form-buttons">
              <button type="submit">
                {editingId ? "Update Blog" : "Publish Blog"}
              </button>

              {editingId && (
                <button type="button" className="cancel"
                  onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="blogs-section">
          <div className="blog-heading">
            <h2>All Blogs ({blogs.length})</h2>
            <input
              type="search"
              placeholder="Search blogs..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {error && (
            <div className="error">
              {error}
              <button onClick={fetchBlogs}>Retry</button>
            </div>
          )}

          {loading ? (
            <p className="message">Loading blogs...</p>
          ) : filteredBlogs.length === 0 ? (
            <p className="message">
              {search ? "No matching blogs found." : "No blogs available. Create your first blog!"}
            </p>
          ) : (
            <div className="blog-grid">
              {filteredBlogs.map((blog) => (
                <article className="blog-card" key={blog.id}>
                  <h3>{blog.title}</h3>
                  <p className="meta">
                    By {blog.author} | {blog.date}
                  </p>
                  <p className="content">{blog.content}</p>

                  <div className="blog-actions">
                    <button onClick={() => editBlog(blog)}>Edit</button>
                    <button className="delete"
                      onClick={() => deleteBlog(blog.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>My Blog App | React CRUD Assignment</p>
      </footer>
    </div>
  );
}

export default App;