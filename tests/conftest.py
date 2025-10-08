import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session
from sqlalchemy.pool import StaticPool
from app.db.models import Agent
from app.core.security import get_password_hash

# Set environment variables for testing BEFORE loading the app
os.environ['DATABASE_URL'] = "sqlite:///:memory:"
os.environ['JWT_SECRET_KEY'] = "testsecret"
os.environ['TWILIO_ACCOUNT_SID'] = "ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
os.environ['TWILIO_AUTH_TOKEN'] = "testtoken"
os.environ['TWILIO_PHONE_NUMBER'] = "+15005550006"
os.environ['BASE_URL'] = "http://testserver"
os.environ['CELERY_BROKER_URL'] = "redis://localhost:6379/0"
os.environ['CELERY_RESULT_BACKEND'] = "redis://localhost:6379/0"

from app.main import app
from app.db.base import Base
from app.db.session import get_db
from app.services import user_service
from app.api.v1.schemas import user as user_schema

engine = create_engine(
    os.environ['DATABASE_URL'],
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)


@pytest.fixture(scope="function")
def db_session():
    """
    Create a new database session for each test.
    """
    Base.metadata.create_all(bind=engine)
    db = TestingSessionLocal()
    try:
        yield db
    finally:
        db.close()
        Base.metadata.drop_all(bind=engine)


@pytest.fixture(scope="function")
def client(db_session):
    """
    Create a new TestClient for each test.
    """
    def override_get_db():
        try:
            yield db_session
        finally:
            db_session.close()

    app.dependency_overrides[get_db] = override_get_db
    yield TestClient(app)
    del app.dependency_overrides[get_db]


@pytest.fixture(scope="function")
def admin_auth_headers(client: TestClient, db_session: Session):
    """
    Create an admin user for the test module and return auth headers.
    """
    # Create a 'root' admin user directly in the DB for other users creation
    root_admin = Agent(
        nom_agent="Root Admin",
        identifiant="root_admin",
        mot_de_passe=get_password_hash("rootpassword"),
        role="admin",
        is_active=True
    )
    db_session.add(root_admin)
    db_session.commit()
    db_session.refresh(root_admin)

    # Now create the test admin user using the service, authorized by the root admin
    user_service.create_user(
        db_session,
        user_schema.UserCreate(
            nom_agent="Admin Test User",
            identifiant="admin_test",
            role="admin",
            password="adminpassword",
            is_active=True,
        ),
        current_admin=root_admin
    )

    response = client.post(
        "/auth/login",
        json={"identifiant": "admin_test", "password": "adminpassword"},
    )
    tokens = response.json()
    a_token = tokens["access_token"]
    headers = {"Authorization": f"Bearer {a_token}"}
    return headers