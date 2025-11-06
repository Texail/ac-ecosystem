import re
import traceback
from urllib.parse import urlparse

allowed_domains = [
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "tiktok.com",
    "www.tiktok.com",
    "m.tiktok.com",
    "www.instagram.com",
    "instagram.com",
    "m.instagram.com"
]

allowed_paths = ["/watch", "/shorts/", "/reel/"]


async def validate_link(link: str) -> bool:
    try:
        # Добавляем протокол если его нет
        if not link.startswith(("http://", "https://")):
            link = "https://" + link

        parsed = urlparse(link)

        # Проверяем домен и путь
        if parsed.netloc in allowed_domains:
            # Для YouTube
            if "youtube" in parsed.netloc:
                for path in ["/watch", "/shorts/"]:
                    if parsed.path.startswith(path):
                        return True
            # Для TikTok
            if "tiktok" in parsed.netloc:
                if re.search(r"^.*/@[a-zA-Z\d_.]*/video/\d{19}$", parsed.path):
                    return True
            # Для Instagram
            if "instagram" in parsed.netloc:
                if parsed.path.startswith("/reel/"):
                    return True
                    
        return False

    except Exception as e:
        print(f"Ошибка валидации ссылки '{link}': {e}")
        print("Детали ошибки:")
        traceback.print_exc()
        return False
