from sqlalchemy import delete, insert, select, update

from database.database import engine, session_factory
from database.models import Base, LinksOrm, UsersOrm

class Core:

	# Работа с пользователями

	@staticmethod
	async def get_users():
		try:
			async with session_factory() as session:
				stmt = select(UsersOrm.telegram_id)
				result = await session.execute(stmt)
				return result.scalars().all()
		except Exception as e:
			print(f"Error fetching users: {e}")
			return []
		
	@staticmethod
	async def insert_user(telegram_id: int) -> bool:
		try:
			async with session_factory() as session:
				exists_user = await session.execute(select(UsersOrm).where(UsersOrm.telegram_id == telegram_id)) # Проверка на существование пользователя
				if exists_user.scalar_one_or_none():
					print("User exists")
					return False
				stmt = insert(UsersOrm).values(telegram_id = telegram_id) # Добавление нового пользователя
				await session.execute(stmt)
				await session.commit()
			return True
		except Exception as e:
			print(f"Error inserting user: {e}")
			return False

	@staticmethod
	async def delete_user(user_id: int) -> bool:
		try:
			async with session_factory() as session:
				stmt = delete(UsersOrm).where(UsersOrm.id == int(user_id))
				await session.execute(stmt)
				await session.commit()
				return True
		except Exception as e:
			print(f"Error deleting user: {e}")
			return False
	
	# Работа с ссылками

	@staticmethod
	async def get_links_cursor():
		try:
			pass
		except Exception as e:
			print(f"Error fetching links: {e}")
			return[]

	@staticmethod
	async def get_links():
		try:
			async with session_factory() as session:
				stmt = select(LinksOrm.link)
				result = await session.execute(stmt)
				return result.scalars().all()
		except Exception as e:
			print(f"Error fetching links: {e}")
			return []
		
	@staticmethod
	async def insert_link(link: str) -> bool:
		try:
			async with session_factory() as session:
				stmt = insert(LinksOrm).values(link = str(link))
				await session.execute(stmt)
				await session.commit()
				return True
		except Exception as e:
			print(f"Error inserting link: {e}")
			return False
		
	@staticmethod
	async def delete_link(link_id: int) -> bool:
		try:
			async with session_factory() as session:
				stmt = delete(LinksOrm).where(LinksOrm.id == int(link_id))
				await session.execute(stmt)
				await session.commit()
				return True
		except Exception as e:
			print(f"Error deleting link: {e}")
			return False