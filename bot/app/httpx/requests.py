import httpx
from config import settings

class Core:
	@staticmethod
	async def insert_link(link: str) -> bool:
		async with httpx.AsyncClient() as client:
			data = {"link": link}
			response = await client.post(
				f"{settings.API_URL}links/insert-link",
				json = data
			)
			print(response.status_code)
			print(response.json())

	@staticmethod
	async def insert_user(telegram_id: int) -> bool:
		async with httpx.AsyncClient() as client:
			data = {"telegram_id": telegram_id}
			response = await client.post(
				f"{settings.API_URL}users/insert-user",
				json = data
			)
			print(response.status_code)
			print(response.json())