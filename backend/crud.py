from sqlalchemy.orm import Session

import models
import schemas


def get_users(db: Session):
    return db.query(models.User).all()


def get_user_by_username(db: Session, username: str):
    return (
        db.query(models.User)
        .filter(models.User.username == username)
        .first()
    )


def create_user(db: Session, user: schemas.UserCreate):
    db_user = models.User(
        username=user.username,
        full_name=user.full_name,
        role=user.role,
        active=user.active,
    )

    db.add(db_user)
    db.commit()
    db.refresh(db_user)

    return db_user


def update_user(db: Session, user_id: int, user: schemas.UserUpdate):
    db_user = (
        db.query(models.User)
        .filter(models.User.id == user_id)
        .first()
    )

    if not db_user:
        return None

    db_user.username = user.username
    db_user.full_name = user.full_name
    db_user.role = user.role
    db_user.active = user.active

    db.commit()
    db.refresh(db_user)

    return db_user


def delete_user(db: Session, user_id: int):
    db_user = (
        db.query(models.User)
        .filter(models.User.id == user_id)
        .first()
    )

    if not db_user:
        return None

    db.delete(db_user)
    db.commit()

    return db_user