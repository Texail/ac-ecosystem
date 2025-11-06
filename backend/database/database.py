from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker

from config import settings

engine = create_async_engine(
    url=settings.DATABASE_URL,
    echo=True,  # Логирование SQL-запросов
    # pool_size = 5, # Количество соединений в пуле
    # max_overflow = 10, # Максимальное количество соединений сверх pool_size
)
session_factory = async_sessionmaker(engine)
