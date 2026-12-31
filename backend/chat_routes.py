"""Conversation, feedback and streaming endpoints for Shelf Assistant."""

import json
from typing import Literal

import requests
from fastapi import APIRouter, HTTPException
from fastapi.responses import StreamingResponse
from pydantic import BaseModel, Field

from backend import assistant, chat_store

router = APIRouter(prefix="/v1/assistant", tags=["Shelf Assistant"])


class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=2000)
    conversation_id: str | None = None
    mode: Literal["grounded", "local"] = "local"


class Feedback(BaseModel):
    rating: Literal[-1, 1]


def event(**data):
    return json.dumps(data, ensure_ascii=False) + "\n"


@router.get("/status")
def status():
    model = assistant.local_model_name()
    ready, detail = assistant.local_model_status()
    return {"grounded": True, "local_model_configured": bool(model), "local_model": model or None,
            "local_model_ready": ready, "local_model_status": detail}


@router.get("/conversations")
def conversations():
    return chat_store.conversations()


@router.get("/conversations/{chat_id}")
def conversation(chat_id: str):
    if not chat_store.exists(chat_id):
        raise HTTPException(404, "Conversation not found.")
    return chat_store.messages(chat_id)


@router.delete("/conversations/{chat_id}")
def delete_conversation(chat_id: str):
    if not chat_store.exists(chat_id):
        raise HTTPException(404, "Conversation not found.")
    chat_store.delete_conversation(chat_id)
    return {"deleted": chat_id}


@router.post("/messages/{message_id}/feedback")
def feedback(message_id: str, body: Feedback):
    if not chat_store.feedback(message_id, body.rating):
        raise HTTPException(404, "Assistant message not found.")
    return {"saved": True}


@router.post("/chat")
def chat(body: ChatRequest):
    question = body.message.strip()
    if not question:
        raise HTTPException(400, "Enter a question.")
    chat_id = body.conversation_id
    if chat_id and not chat_store.exists(chat_id):
        raise HTTPException(404, "Conversation not found.")
    if not chat_id:
        chat_id = chat_store.create_conversation(question[:80])
    recent = chat_store.messages(chat_id)
    previous = next((m["content"] for m in reversed(recent) if m["role"] == "user"), "")
    answer, sources = assistant.grounded_answer(question, previous)
    chat_store.add_message(chat_id, "user", question)

    def stream():
        mode = "grounded"
        content = ""
        yield event(type="meta", conversation_id=chat_id, sources=sources)
        try:
            if body.mode == "local" and assistant.local_model_name():
                try:
                    for chunk in assistant.local_stream(question, answer, recent):
                        content += chunk
                        yield event(type="delta", text=chunk)
                    if content:
                        mode = "local"
                except (requests.RequestException, ValueError, RuntimeError):
                    if content:
                        content += "\n\nThe local model response was interrupted."
                        yield event(type="delta", text="\n\nThe local model response was interrupted.")
                        mode = "local"
            if not content:
                if body.mode == "local":
                    prefix = "Local model unavailable; using workspace guidance.\n\n"
                    content += prefix
                    yield event(type="delta", text=prefix)
                content += answer
                yield event(type="delta", text=answer)
        finally:
            if content:
                message_id = chat_store.add_message(chat_id, "assistant", content, sources, mode)
        if content:
            yield event(type="done", message_id=message_id, mode=mode)

    return StreamingResponse(stream(), media_type="application/x-ndjson")
