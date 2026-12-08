from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "Karnataka Transit API"
    app_env: str = "development"
    database_url: str = "sqlite:///./karnataka_transit.db"
    cors_origins: str = "http://localhost:5173"
    jwt_secret_key: str = "replace-with-a-development-secret"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    @property
    def cors_origin_list(self) -> list[str]:
        return [item.strip() for item in self.cors_origins.split(",") if item.strip()]


settings = Settings()
