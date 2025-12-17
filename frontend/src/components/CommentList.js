import React, { useEffect, useState } from 'react';
import { getComments, addComment, editComment, deleteComment } from '../api/comments';
import CommentForm from './CommentForm';
import CommentItem from './CommentItem';

const CommentList = ({ taskId }) => {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchComments();
    }, [taskId]);

    const fetchComments = async () => {
        try {
            setLoading(true);
            const data = await getComments(taskId);
            setComments(data);
            setError(null);
        } catch (err) {
            setError('Failed to load comments');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddComment = async (content) => {
        try {
            const newComment = await addComment(taskId, content);
            setComments([...comments, newComment]);
        } catch (err) {
            setError('Failed to add comment');
            console.error(err);
        }
    };

    const handleEditComment = async (commentId, content) => {
        try {
            const updatedComment = await editComment(commentId, content);
            setComments(comments.map(c => c.id === commentId ? updatedComment : c));
        } catch (err) {
            setError('Failed to edit comment');
            console.error(err);
        }
    };

    const handleDeleteComment = async (commentId) => {
        try {
            await deleteComment(commentId);
            setComments(comments.filter(c => c.id !== commentId));
        } catch (err) {
            setError('Failed to delete comment');
            console.error(err);
        }
    };

    if (loading) return <div style={{ textAlign: 'center', padding: '2rem' }}>Loading...</div>;

    return (
        <div className="comment-list">
            {/* Moved "Add Comment" to top for better UX */}
            <div className="add-comment-section">
                <CommentForm onSubmit={handleAddComment} buttonLabel="Post Comment" />
            </div>

            {error && <div className="error-message">{error}</div>}

            <div className="comments-container">
                {comments.length === 0 ? (
                    <div className="no-comments">
                        <p>No discussions yet.</p>
                        <span style={{ fontSize: '0.9rem' }}>Start the conversation!</span>
                    </div>
                ) : (
                    comments.map(comment => (
                        <CommentItem
                            key={comment.id}
                            comment={comment}
                            onEdit={handleEditComment}
                            onDelete={handleDeleteComment}
                        />
                    ))
                )}
            </div>
        </div>
    );
};

export default CommentList;
