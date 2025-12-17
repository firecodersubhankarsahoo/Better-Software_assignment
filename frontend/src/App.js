import React, { useEffect, useState } from 'react';
import { getComments, addComment, editComment, deleteComment } from './api/comments';

// --- INLINE COMPONENTS FOR SIMPLICITY ---

const CommentForm = ({ onSubmit, initialValue = '', buttonLabel = 'Submit', onCancel }) => {
  const [content, setContent] = useState(initialValue);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (content.trim()) {
      onSubmit(content);
      setContent('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <textarea
        className="comment-input"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Write your update..."
        required
      />
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-ghost">
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn-primary">{buttonLabel}</button>
      </div>
    </form>
  );
};

const CommentItem = ({ comment, onEdit, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);

  const handleEdit = (newContent) => {
    onEdit(comment.id, newContent);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="comment-card">
        <CommentForm
          initialValue={comment.content}
          onSubmit={handleEdit}
          buttonLabel="Save Changes"
          onCancel={() => setIsEditing(false)}
        />
      </div>
    );
  }

  return (
    <div className="comment-card">
      <div className="comment-text">{comment.content}</div>
      <div className="comment-footer">
        <span>{new Date(comment.created_at).toLocaleString()}</span>
        <div className="actions">
          <button onClick={() => setIsEditing(true)} className="action-link">Edit</button>
          <button onClick={() => onDelete(comment.id)} className="action-link delete">Delete</button>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---

function App() {
  const [comments, setComments] = useState([]);
  const taskId = 1;

  useEffect(() => {
    loadComments();
  }, []);

  const loadComments = async () => {
    try {
      const data = await getComments(taskId);
      setComments(data);
    } catch (e) {
      console.error("Error loading comments", e);
    }
  };

  const handleAdd = async (text) => {
    await addComment(taskId, text);
    loadComments();
  };

  const handleEdit = async (id, text) => {
    await editComment(id, text);
    loadComments();
  };

  const handleDelete = async (id) => {
    await deleteComment(id);
    loadComments();
  };

  return (
    <>
      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-brand">
          <div className="brand-icon">TB</div>
          <span>TaskBoard</span>
        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="main-container">

        {/* SIDEBAR */}
        <aside className="sidebar-card">
          <div className="sidebar-title">Current Task</div>
          <h1 className="card-heading">Update Backend API Documentation</h1>
          <p className="card-desc">
            Review the latest endpoints for the comment system and ensure all Swagger docs are up to date with the recent CRUD changes.
          </p>
        </aside>

        {/* FEED */}
        <main>
          <div className="comments-header">Discussion ({comments.length})</div>

          <div className="input-group">
            <CommentForm onSubmit={handleAdd} buttonLabel="Post Comment" />
          </div>

          <div className="comments-list">
            {comments.map(c => (
              <CommentItem
                key={c.id}
                comment={c}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
            {comments.length === 0 && (
              <p style={{ textAlign: 'center', color: '#64748b' }}>No comments yet.</p>
            )}
          </div>
        </main>

      </div>
    </>
  );
}

export default App;
