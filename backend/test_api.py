import pytest
from app import create_app, db
from models import Comment

@pytest.fixture
def client():
    app = create_app({'TESTING': True, 'SQLALCHEMY_DATABASE_URI': 'sqlite:///:memory:'})
    with app.test_client() as client:
        with app.app_context():
            db.create_all()
        yield client

def test_add_comment(client):
    response = client.post('/api/comments', json={'task_id': 1, 'content': 'Test Comment'})
    assert response.status_code == 201
    assert response.json['content'] == 'Test Comment'

def test_get_comments(client):
    client.post('/api/comments', json={'task_id': 1, 'content': 'First Comment'})
    client.post('/api/comments', json={'task_id': 1, 'content': 'Second Comment'})
    
    response = client.get('/api/comments/task/1')
    assert response.status_code == 200
    assert len(response.json) == 2

def test_edit_comment(client):
    post_resp = client.post('/api/comments', json={'task_id': 1, 'content': 'Old Content'})
    comment_id = post_resp.json['id']

    response = client.put(f'/api/comments/{comment_id}', json={'content': 'New Content'})
    assert response.status_code == 200
    assert response.json['content'] == 'New Content'

def test_delete_comment(client):
    post_resp = client.post('/api/comments', json={'task_id': 1, 'content': 'To Delete'})
    comment_id = post_resp.json['id']

    response = client.delete(f'/api/comments/{comment_id}')
    assert response.status_code == 200
    assert response.json['message'] == 'Comment deleted'

    get_resp = client.get('/api/comments/task/1')
    assert len(get_resp.json) == 0
