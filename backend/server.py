from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request, UploadFile, File
from fastapi.responses import Response
from dotenv import load_dotenv
from pathlib import Path
import os

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone, timedelta
import logging
import uuid
import bcrypt
import jwt
from storage import put_object, get_object, init_storage, APP_NAME

# ---- Setup ----
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALGORITHM = "HS256"
ADMIN_EMAIL = os.environ['ADMIN_EMAIL'].lower()
ADMIN_PASSWORD = os.environ['ADMIN_PASSWORD']
CASHAPP_TAG = os.environ.get('CASHAPP_TAG', '$mike2shifty2')
DISCORD_URL = os.environ.get('DISCORD_URL', 'https://discord.gg/6MQsDPwQCe')

app = FastAPI()
api_router = APIRouter(prefix="/api")

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger(__name__)


# ---- Auth Helpers ----
def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))


def create_access_token(user_id: str, email: str) -> str:
    payload = {
        "sub": user_id,
        "email": email,
        "exp": datetime.now(timezone.utc) + timedelta(days=7),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


async def get_current_admin(request: Request) -> dict:
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Not authenticated")
    token = auth_header[7:]
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
        user = await db.users.find_one({"id": payload["sub"]})
        if not user or user.get("role") != "admin":
            raise HTTPException(status_code=403, detail="Not authorized")
        user.pop("password_hash", None)
        user.pop("_id", None)
        return user
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token")


# ---- Models ----
class LoginRequest(BaseModel):
    email: str
    password: str


class Product(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    price: float
    description: str
    image_url: str
    category: str = "Digital"
    in_stock: bool = True
    featured: bool = False
    warning: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class ProductCreate(BaseModel):
    name: str
    price: float
    description: str
    image_url: str
    category: Optional[str] = "Digital"
    in_stock: Optional[bool] = True
    featured: Optional[bool] = False
    warning: Optional[str] = None


class ProductUpdate(BaseModel):
    name: Optional[str] = None
    price: Optional[float] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    category: Optional[str] = None
    in_stock: Optional[bool] = None
    featured: Optional[bool] = None
    warning: Optional[str] = None


class BuyNotify(BaseModel):
    product_id: str


# ---- Routes ----
@api_router.get("/")
async def root():
    return {"message": "Shop API"}


@api_router.get("/config")
async def get_config():
    return {"cashapp_tag": CASHAPP_TAG, "discord_url": DISCORD_URL}


@api_router.post("/auth/login")
async def login(body: LoginRequest):
    email = body.email.strip().lower()
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    token = create_access_token(user["id"], user["email"])
    return {
        "access_token": token,
        "user": {"id": user["id"], "email": user["email"], "role": user["role"]},
    }


@api_router.get("/auth/me")
async def me(current=Depends(get_current_admin)):
    return current


@api_router.get("/products", response_model=List[Product])
async def list_products():
    docs = await db.products.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    return docs


@api_router.get("/products/{product_id}", response_model=Product)
async def get_product(product_id: str):
    doc = await db.products.find_one({"id": product_id}, {"_id": 0})
    if not doc:
        raise HTTPException(status_code=404, detail="Product not found")
    return doc


@api_router.post("/products", response_model=Product)
async def create_product(body: ProductCreate, current=Depends(get_current_admin)):
    product = Product(**body.model_dump())
    await db.products.insert_one(product.model_dump())
    return product


@api_router.put("/products/{product_id}", response_model=Product)
async def update_product(product_id: str, body: ProductUpdate, current=Depends(get_current_admin)):
    update_data = {k: v for k, v in body.model_dump().items() if v is not None}
    if not update_data:
        raise HTTPException(status_code=400, detail="No fields to update")
    result = await db.products.update_one({"id": product_id}, {"$set": update_data})
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    doc = await db.products.find_one({"id": product_id}, {"_id": 0})
    return doc


@api_router.delete("/products/{product_id}")
async def delete_product(product_id: str, current=Depends(get_current_admin)):
    result = await db.products.delete_one({"id": product_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    return {"ok": True}


ALLOWED_IMAGE_TYPES = {"image/jpeg", "image/png", "image/webp", "image/gif"}
EXT_MAP = {"image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/gif": "gif"}


@api_router.post("/upload")
async def upload_image(file: UploadFile = File(...), current=Depends(get_current_admin)):
    content_type = (file.content_type or "").lower()
    if content_type not in ALLOWED_IMAGE_TYPES:
        raise HTTPException(status_code=400, detail="Only JPG/PNG/WEBP/GIF allowed")
    data = await file.read()
    if len(data) > 5 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Max 5 MB")
    ext = EXT_MAP[content_type]
    file_id = str(uuid.uuid4())
    storage_path = f"{APP_NAME}/products/{file_id}.{ext}"
    result = put_object(storage_path, data, content_type)
    canonical = result.get("path", storage_path)
    await db.files.insert_one({
        "id": file_id,
        "storage_path": canonical,
        "content_type": content_type,
        "size": result.get("size", len(data)),
        "is_deleted": False,
        "created_at": datetime.now(timezone.utc).isoformat(),
    })
    # public URL served by our backend
    public_url = f"/api/files/{canonical}"
    return {"url": public_url, "path": canonical}


@api_router.get("/files/{path:path}")
async def serve_file(path: str):
    record = await db.files.find_one({"storage_path": path, "is_deleted": False})
    if not record:
        raise HTTPException(status_code=404, detail="File not found")
    try:
        data, ct = get_object(path)
    except Exception:
        raise HTTPException(status_code=404, detail="File not found")
    return Response(
        content=data,
        media_type=record.get("content_type", ct),
        headers={"Cache-Control": "public, max-age=31536000, immutable"},
    )


@api_router.get("/categories")
async def list_categories():
    cats = await db.products.distinct("category")
    return sorted([c for c in cats if c])


DISCORD_WEBHOOK_URL = os.environ.get("DISCORD_WEBHOOK_URL", "").strip()
SOLD_OUT_THRESHOLD = int(os.environ.get("SOLD_OUT_THRESHOLD", "10"))
SOLD_OUT_WINDOW_MIN = int(os.environ.get("SOLD_OUT_WINDOW_MIN", "60"))


@api_router.post("/notify/buy")
async def notify_buy(body: BuyNotify, request: Request):
    """Fire-and-forget Discord webhook ping when a buyer opens a Buy modal."""
    product = await db.products.find_one({"id": body.product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    ip = request.client.host if request.client else "unknown"
    now = datetime.now(timezone.utc)

    # Persist intent for analytics
    await db.buy_intents.insert_one({
        "id": str(uuid.uuid4()),
        "product_id": body.product_id,
        "ip": ip,
        "ts": now.isoformat(),
    })

    # Auto sold-out check
    if product.get("in_stock", True):
        window_start = (now - timedelta(minutes=SOLD_OUT_WINDOW_MIN)).isoformat()
        recent = await db.buy_intents.count_documents({
            "product_id": body.product_id,
            "ts": {"$gte": window_start},
        })
        if recent >= SOLD_OUT_THRESHOLD:
            await db.products.update_one({"id": body.product_id}, {"$set": {"in_stock": False}})
            logger.info("Auto sold-out: %s (%d in %dm)", body.product_id, recent, SOLD_OUT_WINDOW_MIN)

    # Fire webhook
    if DISCORD_WEBHOOK_URL:
        try:
            import requests as _req
            payload = {
                "username": "rice.services · buy intent",
                "embeds": [{
                    "title": f"🛒 Buy intent: {product['name']}",
                    "description": f"**${product['price']:.2f}** · {product.get('category', 'Digital')}",
                    "color": 0xb026ff,
                    "fields": [
                        {"name": "Cashtag", "value": CASHAPP_TAG, "inline": True},
                        {"name": "IP", "value": f"`{ip}`", "inline": True},
                    ],
                    "footer": {"text": "Tell them to send Cashapp + screenshot + open a ticket."},
                }],
            }
            _req.post(DISCORD_WEBHOOK_URL, json=payload, timeout=5)
        except Exception as e:
            logger.warning("Webhook failed: %s", e)
    return {"ok": True}


@api_router.delete("/admin/analytics")
async def reset_analytics(current=Depends(get_current_admin)):
    result = await db.buy_intents.delete_many({})
    return {"ok": True, "deleted": result.deleted_count}


@api_router.get("/admin/analytics")
async def admin_analytics(
    window: str = "24h",
    category: Optional[str] = None,
    current=Depends(get_current_admin),
):
    now = datetime.now(timezone.utc)
    deltas = {"1h": timedelta(hours=1), "24h": timedelta(hours=24), "7d": timedelta(days=7), "30d": timedelta(days=30), "all": None}
    delta = deltas.get(window, timedelta(hours=24))
    match = {} if delta is None else {"ts": {"$gte": (now - delta).isoformat()}}

    counts = {}
    async for r in db.buy_intents.aggregate([{"$match": match}, {"$group": {"_id": "$product_id", "count": {"$sum": 1}}}]):
        counts[r["_id"]] = r["count"]
    total_window = sum(counts.values())

    pq = {"category": category} if category and category != "all" else {}
    products = await db.products.find(pq, {"_id": 0}).to_list(1000)
    rows = [
        {
            "product_id": p["id"],
            "name": p["name"],
            "category": p.get("category", "Digital"),
            "in_stock": p.get("in_stock", True),
            "intents_window": counts.get(p["id"], 0),
        }
        for p in products
    ]
    rows.sort(key=lambda r: r["intents_window"], reverse=True)
    return {
        "window": window,
        "category": category or "all",
        "total_window": total_window,
        "total_all": await db.buy_intents.count_documents({}),
        "sold_out_threshold": SOLD_OUT_THRESHOLD,
        "sold_out_window_min": SOLD_OUT_WINDOW_MIN,
        "rows": rows,
    }
    now = datetime.now(timezone.utc)
    h24 = (now - timedelta(hours=24)).isoformat()
    d7 = (now - timedelta(days=7)).isoformat()

    pipeline_all = [{"$group": {"_id": "$product_id", "count": {"$sum": 1}}}]
    pipeline_24h = [{"$match": {"ts": {"$gte": h24}}}] + pipeline_all
    pipeline_7d = [{"$match": {"ts": {"$gte": d7}}}] + pipeline_all

    async def agg(p):
        out = {}
        async for r in db.buy_intents.aggregate(p):
            out[r["_id"]] = r["count"]
        return out

    all_counts = await agg(pipeline_all)
    h24_counts = await agg(pipeline_24h)
    d7_counts = await agg(pipeline_7d)
    total = await db.buy_intents.count_documents({})
    total_24h = await db.buy_intents.count_documents({"ts": {"$gte": h24}})

    products = await db.products.find({}, {"_id": 0}).to_list(1000)
    rows = [
        {
            "product_id": p["id"],
            "name": p["name"],
            "price": p["price"],
            "in_stock": p.get("in_stock", True),
            "intents_24h": h24_counts.get(p["id"], 0),
            "intents_7d": d7_counts.get(p["id"], 0),
            "intents_all": all_counts.get(p["id"], 0),
        }
        for p in products
    ]
    rows.sort(key=lambda r: r["intents_24h"], reverse=True)
    return {
        "total_intents": total,
        "total_24h": total_24h,
        "sold_out_threshold": SOLD_OUT_THRESHOLD,
        "sold_out_window_min": SOLD_OUT_WINDOW_MIN,
        "rows": rows,
    }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---- Seeding ----
@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.products.create_index("id", unique=True)
    try:
        init_storage()
    except Exception as e:
        logger.warning("Storage init deferred: %s", e)

    existing = await db.users.find_one({"email": ADMIN_EMAIL})
    if not existing:
        admin_doc = {
            "id": str(uuid.uuid4()),
            "email": ADMIN_EMAIL,
            "password_hash": hash_password(ADMIN_PASSWORD),
            "role": "admin",
            "created_at": datetime.now(timezone.utc).isoformat(),
        }
        await db.users.insert_one(admin_doc)
        logger.info("Seeded admin: %s", ADMIN_EMAIL)
    elif not verify_password(ADMIN_PASSWORD, existing["password_hash"]):
        await db.users.update_one(
            {"email": ADMIN_EMAIL},
            {"$set": {"password_hash": hash_password(ADMIN_PASSWORD)}},
        )
        logger.info("Updated admin password hash")

    count = await db.products.count_documents({})
    if count == 0:
        defaults = [
            {
                "name": "3D ASSET PACK",
                "price": 19.99,
                "description": "100+ render-ready 3D objects, models, and textures. Drop into any project.",
                "image_url": "https://images.unsplash.com/photo-1622737133809-d95047b9e673",
                "category": "Assets",
                "in_stock": True,
            },
            {
                "name": "STREAM OVERLAY KIT",
                "price": 14.99,
                "description": "Complete OBS overlay set: alerts, scenes, transitions. Animated and ready.",
                "image_url": "https://images.unsplash.com/photo-1617791160505-6f00504e3519",
                "category": "Streaming",
                "in_stock": True,
            },
            {
                "name": "DISCORD PFP PACK",
                "price": 6.99,
                "description": "50 high-res abstract neon profile pictures. Unique to your server.",
                "image_url": "https://images.pexels.com/photos/18419508/pexels-photo-18419508.jpeg",
                "category": "Graphics",
                "in_stock": True,
            },
            {
                "name": "UI KIT — TERMINAL",
                "price": 24.99,
                "description": "Brutalist UI kit. 80+ components. Figma + React export. MIT license.",
                "image_url": "https://images.unsplash.com/photo-1622547748225-3fc4abd2cca0",
                "category": "Design",
                "in_stock": True,
            },
        ]
        for d in defaults:
            p = Product(**d)
            await db.products.insert_one(p.model_dump())
        logger.info("Seeded %d default products", len(defaults))


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
