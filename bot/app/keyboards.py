from aiogram.types import (
    ReplyKeyboardMarkup,
    KeyboardButton,
)

main = ReplyKeyboardMarkup(
    keyboard=[
        [KeyboardButton(text="Отправить видео 📤")],
        # [KeyboardButton(text="Список команд 📋")],
    ],
    resize_keyboard=True,
    input_field_placeholder="Выберите действие",
)
