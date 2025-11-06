from aiogram import F, Router
from aiogram.filters import CommandStart, Command
from aiogram.types import Message, ReplyKeyboardRemove
from aiogram.fsm.state import State, StatesGroup
from aiogram.fsm.context import FSMContext

from app.httpx.requests import Core
import app.keyboards as kb
from app.validator import validate_link

router = Router()


class States(StatesGroup):
    main = State()
    link = State()


@router.message(CommandStart())
async def cmd_start(message: Message, state: FSMContext):
    await state.set_state(States.main)
    await Core.insert_user(message.from_user.id)
    await message.answer(
        f"Привет, {message.from_user.first_name}!", reply_markup=kb.main
    )


@router.message(Command("help"))
async def cmd_help(message: Message, state: FSMContext):
    await message.reply("Список доступных команд:", reply_markup=kb.main)


@router.message(F.text == "Отправить видео 📤", States.main)
async def send_video(message: Message, state: FSMContext):
    await message.answer("Пожалуйста, отправьте ссылку на видео. Разрешены ссылки из Instagram, TikTok, YouTube", reply_markup=ReplyKeyboardRemove())
    await state.set_state(States.link)


@router.message(States.link)
async def get_link(message: Message, state: FSMContext):
    if await validate_link(message.text):
        await Core.insert_link(message.text)
        await message.reply("Видео получено", reply_markup=kb.main)
        await state.set_state(States.main)
    else:
        await state.set_state(States.main)
        await message.reply("Неверная ссылка", reply_markup=kb.main)


@router.message()
async def echo(message: Message):
    print(f"{message.from_user.first_name}: {message.text}")
