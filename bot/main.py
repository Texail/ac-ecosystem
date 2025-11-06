import traceback

import asyncio
from aiogram import Bot, Dispatcher
from app.handlers import router

from config import settings

bot = Bot(token=settings.BOT_TOKEN)
dp = Dispatcher()


async def main():

    dp.include_router(router)  # Подключение роутеров к диспетчеру (Dispatcher)
    print("Bot starting...")
    await dp.start_polling(
        bot
    )  # Запуск поллинга (прослушивания) новых сообщений от пользователей бота


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("Bot stopped by user")
    except Exception as e:
        print(f"Bot stopped with error: {e}")
        traceback.print_exc()
