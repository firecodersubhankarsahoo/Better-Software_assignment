from flask import Flask
from flask_cors import CORS
from models import db
from routes import comments_bp

def create_app(test_config=None):
    app = Flask(__name__)
    CORS(app)
    
   
    from urllib.parse import quote_plus
    password = quote_plus("sahoo@9832")
    db_uri = f'postgresql://postgres:{password}@localhost:5432/Better_software'
    
    app.config['SQLALCHEMY_DATABASE_URI'] = db_uri
    app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

    if test_config:
        app.config.update(test_config)

    db.init_app(app)

    with app.app_context():
        db.create_all()

    app.register_blueprint(comments_bp, url_prefix='/api')

    return app

if __name__ == '__main__':
    app = create_app()
    app.run(debug=True, port=5000)
