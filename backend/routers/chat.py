from fastapi import APIRouter
from backend.models.schemas import ChatMessageRequest, ChatMessageResponse
from backend.services.gemini_service import generate_gemini_response

router = APIRouter(tags=["AI Voice & Chat Assistant"])


@router.post("/api/chat", response_model=ChatMessageResponse)
@router.post("/api/voice", response_model=ChatMessageResponse)
def chat_with_saarthi(payload: ChatMessageRequest):
    # Pass message, history, context, language into Gemini service
    result = generate_gemini_response(
        message=payload.message,
        history=[h.model_dump() for h in payload.history],
        user_context=payload.context,
        language=payload.language
    )
    return result
