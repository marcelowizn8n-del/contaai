from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")


class ActData(BaseModel):
    image_url: str = ""
    image_id: str = ""
    text: str = ""

class StoryCreate(BaseModel):
    child_nickname: str = "Crianca"
    character_id: str
    character_name: str
    scenery_id: str
    scenery_name: str
    act1_beginning: ActData
    act2_middle: ActData
    act3_end: ActData

class StoryResponse(BaseModel):
    id: str
    child_nickname: str
    character_id: str
    character_name: str
    scenery_id: str
    scenery_name: str
    act1_beginning: ActData
    act2_middle: ActData
    act3_end: ActData
    status: str
    created_at: str

class ArtAsset(BaseModel):
    id: str
    name: str
    category: str
    emoji: str
    image_url: str = ""
    background_color: str


@api_router.get("/")
async def root():
    return {"message": "Story Builder API", "version": "1.0.0"}


@api_router.get("/art-assets", response_model=dict)
async def get_art_assets():
    characters = [
        ArtAsset(id="char_girl", name="Menina Aventureira", category="character", emoji="👧", background_color="#FF6B9D"),
        ArtAsset(id="char_boy", name="Menino Astronauta", category="character", emoji="👦", background_color="#3B82F6"),
        ArtAsset(id="char_princess", name="Princesa", category="character", emoji="👸", background_color="#A855F7"),
        ArtAsset(id="char_robot", name="Robo Amigo", category="character", emoji="🤖", background_color="#6B7280"),
        ArtAsset(id="char_lion", name="Leao Valente", category="character", emoji="🦁", background_color="#F59E0B"),
        ArtAsset(id="char_cat", name="Gato Magico", category="character", emoji="🐱", background_color="#10B981"),
    ]
    sceneries = [
        ArtAsset(id="scene_forest", name="Floresta Encantada", category="scenery", emoji="🌳",
                 image_url="https://images.unsplash.com/photo-1707362027747-5e91b50697b9?w=600&h=400&fit=crop",
                 background_color="#22C55E"),
        ArtAsset(id="scene_beach", name="Praia Tropical", category="scenery", emoji="🏖️",
                 image_url="https://images.unsplash.com/photo-1769610352897-48d168c4acf8?w=600&h=400&fit=crop",
                 background_color="#06B6D4"),
        ArtAsset(id="scene_castle", name="Castelo Magico", category="scenery", emoji="🏰",
                 image_url="https://images.unsplash.com/photo-1649603645194-cc41325dd8d9?w=600&h=400&fit=crop",
                 background_color="#8B5CF6"),
        ArtAsset(id="scene_mountain", name="Montanha Misteriosa", category="scenery", emoji="🏔️",
                 image_url="https://images.unsplash.com/photo-1660387782558-421c7ff8ddab?w=600&h=400&fit=crop",
                 background_color="#F97316"),
        ArtAsset(id="scene_park", name="Parque Divertido", category="scenery", emoji="🎪",
                 image_url="https://images.unsplash.com/photo-1649223082501-3696e9c76983?w=600&h=400&fit=crop",
                 background_color="#EF4444"),
        ArtAsset(id="scene_lake", name="Lago Tranquilo", category="scenery", emoji="🌅",
                 image_url="https://images.unsplash.com/photo-1741441253375-b5f1ab2a293e?w=600&h=400&fit=crop",
                 background_color="#0EA5E9"),
    ]
    return {"characters": [c.dict() for c in characters], "sceneries": [s.dict() for s in sceneries]}


@api_router.post("/stories", response_model=StoryResponse)
async def create_story(story: StoryCreate):
    story_id = str(uuid.uuid4())
    now = datetime.now(timezone.utc).isoformat()
    story_dict = {
        "id": story_id,
        **story.dict(),
        "status": "completed",
        "created_at": now,
    }
    await db.stories.insert_one(story_dict)
    return StoryResponse(**{k: v for k, v in story_dict.items() if k != "_id"})


@api_router.get("/stories", response_model=List[StoryResponse])
async def get_stories():
    stories = await db.stories.find({}, {"_id": 0}).sort("created_at", -1).to_list(100)
    return [StoryResponse(**s) for s in stories]


@api_router.delete("/stories/{story_id}")
async def delete_story(story_id: str):
    result = await db.stories.delete_one({"id": story_id})
    if result.deleted_count == 0:
        return {"message": "Story not found", "success": False}
    return {"message": "Story deleted", "success": True}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
