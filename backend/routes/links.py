from fastapi import APIRouter
from sqlalchemy import insert
from typing import Annotated
from pydantic import Field

from database.requests import Core
from schemas.links import LinkSchema, PaginationResponse

router = APIRouter(
	prefix="/links",
	tags=["links"]
	)



@router.get("get-links-cursor")
async def get_links_cursor(
	id: int,
	limit: Annotated[int, Field()]):
	links = await Core.get_links_cursor()
	return 

@router.get("/get-links")
async def get_links(): #-> list[LinkSchema]:
	links = await Core.get_links()
	return links

@router.post("/insert-link")
async def insert_link(obj: LinkSchema):
	result = await Core.insert_link(obj.link)
	return {"success" : result}

@router.delete("/delete-link")
async def delete_link(link_id):
	result = await Core.delete_link(link_id)
	return {"success" : result}