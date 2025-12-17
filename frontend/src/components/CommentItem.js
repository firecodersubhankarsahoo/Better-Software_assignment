import React, { useState } from 'react';
import CommentForm from './CommentForm';

const CommentItem = ({ comment, onEdit, onDelete }) => {
    const [isEditing, setIsEditing] = useState(false);

    const handleEdit = (newContent) => {
        onEdit(comment.id, newContent);
        setIsEditing(false);
    };

    return (
        <div className="comment-item">
            {isEditing ? (
                <CommentForm
                    initialValue={comment.content}
                    onSubmit={handleEdit}
                    buttonLabel="Update"
                    onCancel={() => setIsEditing(false)}
                />
            ) : (
                <>
                    <div className="comment-content">{comment.content}</div>
                    <div className="comment-meta">
                        <span className="comment-date">{new Date(comment.created_at).toLocaleString()}</span>
                        <div className="comment-actions">
                            <button onClick={() => setIsEditing(true)} className="edit-btn">Edit</button>
                            <button onClick={() => onDelete(comment.id)} className="delete-btn">Delete</button>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default CommentItem;
