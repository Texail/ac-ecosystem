from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
	model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")

	BOT_TOKEN: str
	
	API_HOST: str
	API_PORT: int

	@property
	def API_URL(self) -> str:
		return f"http://{self.API_HOST}:{self.API_PORT}/"

settings = Settings()
