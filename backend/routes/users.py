from fastapi import APIRouter
from database.requests import Core
from schemas.users import UserSchema

router = APIRouter(
    prefix="/users",
    tags=["users"]
    )

@router.get("/get-users")
async def get_users() -> list[UserSchema]:
    users = await Core.get_users()
    return users

@router.post("/insert-user")
async def insert_user(obj: UserSchema):
    result = await Core.insert_user(obj.telegram_id)
    return {"success" : result}

@router.delete("/delete-user")
async def delete_user(user_id):
    result = await Core.delete_user(user_id)
    return {"success":  result}