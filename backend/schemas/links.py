from typing import List, Optional
from pydantic import BaseModel, Field

class LinkSchema(BaseModel):
	link: str = Field(max_length=255)
	# telegram_id: int | None = None

class LinkResponse(LinkSchema):
	id: int

class PaginationResponse(BaseModel):
	items: List[LinkResponse]
	next_cursor: Optional[int] = None
	has_more: bool