from flask import Blueprint, request, jsonify
from models import db, Comment

comments_bp = Blueprint('comments', __name__)

@comments_bp.route('/comments', methods=['POST'])
def add_comment():
    data = request.get_json()
    task_id = data.get('task_id')
    content = data.get('content')

    if not task_id or not content:
        return jsonify({'error': 'Missing task_id or content'}), 400

    new_comment = Comment(task_id=task_id, content=content)
    db.session.add(new_comment)
    db.session.commit()

    return jsonify(new_comment.to_dict()), 201

@comments_bp.route('/comments/<int:comment_id>', methods=['PUT'])
def edit_comment(comment_id):
    data = request.get_json()
    content = data.get('content')

    comment = Comment.query.get(comment_id)
    if not comment:
        return jsonify({'error': 'Comment not found'}), 404

    if content:
        comment.content = content
        db.session.commit()

    return jsonify(comment.to_dict()), 200

@comments_bp.route('/comments/<int:comment_id>', methods=['DELETE'])
def delete_comment(comment_id):
    comment = Comment.query.get(comment_id)
    if not comment:
        return jsonify({'error': 'Comment not found'}), 404

    db.session.delete(comment)
    db.session.commit()

    return jsonify({'message': 'Comment deleted'}), 200

@comments_bp.route('/comments/task/<int:task_id>', methods=['GET'])
def get_comments_by_task(task_id):
    comments = Comment.query.filter_by(task_id=task_id).all()
    return jsonify([comment.to_dict() for comment in comments]), 200
