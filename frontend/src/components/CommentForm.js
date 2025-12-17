import React, { useState } from 'react';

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
        <form onSubmit={handleSubmit} className="comment-form">
            <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write a comment..."
                required
                className="comment-input"
            />
            <div className="form-actions">
                <button type="submit" className="submit-btn">{buttonLabel}</button>
                {onCancel && (
                    <button type="button" onClick={onCancel} className="cancel-btn">
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
};

export default CommentForm;
