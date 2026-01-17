from fastapi import FastAPI, APIRouter, HTTPException, Depends, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from passlib.context import CryptContext
from jose import JWTError, jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

app = FastAPI()
api_router = APIRouter(prefix="/api")

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()

SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "gurgaon-bible-church-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 1440

def hash_password(password: str) -> str:
    return pwd_context.hash(password)

def verify_password(plain_password: str, hashed_password: str) -> bool:
    return pwd_context.verify(plain_password, hashed_password)

def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        token = credentials.credentials
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=401, detail="Invalid authentication credentials")
        return username
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")

class AdminLogin(BaseModel):
    username: str
    password: str

class AdminUser(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    username: str
    hashed_password: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"

class AnnouncementBar(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    text: str
    link: Optional[str] = None
    is_active: bool = True
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AnnouncementBarUpdate(BaseModel):
    text: str
    link: Optional[str] = None
    is_active: bool

class NewsCard(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    image_url: Optional[str] = None
    publish_date: datetime
    expiry_date: Optional[datetime] = None
    is_published: bool = True
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class NewsCardCreate(BaseModel):
    title: str
    description: str
    image_url: Optional[str] = None
    publish_date: datetime
    expiry_date: Optional[datetime] = None
    is_published: bool = True

class NewsCardUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    image_url: Optional[str] = None
    publish_date: Optional[datetime] = None
    expiry_date: Optional[datetime] = None
    is_published: Optional[bool] = None

class FooterContent(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    service_times: List[str]
    location: str
    phone: str
    email: str
    social_links: dict
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class FooterContentUpdate(BaseModel):
    service_times: Optional[List[str]] = None
    location: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    social_links: Optional[dict] = None

class FormSubmission(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    form_type: str
    data: dict
    submitted_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactForm(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    message: str

class PrayerRequestForm(BaseModel):
    name: str
    email: EmailStr
    prayer_request: str
    is_public: bool = False

class NewsletterForm(BaseModel):
    email: EmailStr
    name: Optional[str] = None

class VisitForm(BaseModel):
    name: str
    email: EmailStr
    phone: Optional[str] = None
    visit_date: str
    group_size: int
    message: Optional[str] = None

class Sermon(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    speaker: str
    date: datetime
    youtube_url: str
    description: Optional[str] = None
    series: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class SermonCreate(BaseModel):
    title: str
    speaker: str
    date: datetime
    youtube_url: str
    description: Optional[str] = None
    series: Optional[str] = None

class SermonUpdate(BaseModel):
    title: Optional[str] = None
    speaker: Optional[str] = None
    date: Optional[datetime] = None
    youtube_url: Optional[str] = None
    description: Optional[str] = None
    series: Optional[str] = None

@api_router.get("/")
async def root():
    return {"message": "Gurgaon Bible Church API"}

@api_router.post("/auth/login", response_model=TokenResponse)
async def login(admin_login: AdminLogin):
    admin = await db.admin_users.find_one({"username": admin_login.username}, {"_id": 0})
    
    if not admin:
        if admin_login.username == "admin" and admin_login.password == "admin":
            hashed_pwd = hash_password("admin")
            admin_user = AdminUser(username="admin", hashed_password=hashed_pwd)
            doc = admin_user.model_dump()
            doc['created_at'] = doc['created_at'].isoformat()
            await db.admin_users.insert_one(doc)
            access_token = create_access_token(data={"sub": admin_login.username})
            return {"access_token": access_token, "token_type": "bearer"}
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    if not verify_password(admin_login.password, admin['hashed_password']):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": admin_login.username})
    return {"access_token": access_token, "token_type": "bearer"}

@api_router.get("/auth/verify")
async def verify_token(current_user: str = Depends(get_current_user)):
    return {"username": current_user}

@api_router.get("/announcement-bar", response_model=AnnouncementBar)
async def get_announcement_bar():
    bar = await db.announcement_bar.find_one({}, {"_id": 0})
    if not bar:
        default_bar = AnnouncementBar(
            text="Join Us For 21 Days Of Prayer And Fasting January 5th-25th!",
            link="/connect",
            is_active=True
        )
        doc = default_bar.model_dump()
        doc['updated_at'] = doc['updated_at'].isoformat()
        await db.announcement_bar.insert_one(doc)
        return default_bar
    if isinstance(bar['updated_at'], str):
        bar['updated_at'] = datetime.fromisoformat(bar['updated_at'])
    return bar

@api_router.put("/announcement-bar")
async def update_announcement_bar(update: AnnouncementBarUpdate, current_user: str = Depends(get_current_user)):
    bar = await db.announcement_bar.find_one({})
    if bar:
        await db.announcement_bar.update_one(
            {"id": bar["id"]},
            {"$set": {
                "text": update.text,
                "link": update.link,
                "is_active": update.is_active,
                "updated_at": datetime.now(timezone.utc).isoformat()
            }}
        )
    else:
        new_bar = AnnouncementBar(text=update.text, link=update.link, is_active=update.is_active)
        doc = new_bar.model_dump()
        doc['updated_at'] = doc['updated_at'].isoformat()
        await db.announcement_bar.insert_one(doc)
    return {"message": "Announcement bar updated"}

@api_router.get("/news", response_model=List[NewsCard])
async def get_news():
    now = datetime.now(timezone.utc)
    news = await db.news_cards.find(
        {"is_published": True, "publish_date": {"$lte": now.isoformat()}},
        {"_id": 0}
    ).sort("publish_date", -1).to_list(100)
    
    for item in news:
        if isinstance(item['publish_date'], str):
            item['publish_date'] = datetime.fromisoformat(item['publish_date'])
        if item.get('expiry_date') and isinstance(item['expiry_date'], str):
            item['expiry_date'] = datetime.fromisoformat(item['expiry_date'])
        if isinstance(item['created_at'], str):
            item['created_at'] = datetime.fromisoformat(item['created_at'])
        if isinstance(item['updated_at'], str):
            item['updated_at'] = datetime.fromisoformat(item['updated_at'])
    
    return [n for n in news if not n.get('expiry_date') or n['expiry_date'] > now]

@api_router.get("/admin/news", response_model=List[NewsCard])
async def get_all_news(current_user: str = Depends(get_current_user)):
    news = await db.news_cards.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for item in news:
        if isinstance(item['publish_date'], str):
            item['publish_date'] = datetime.fromisoformat(item['publish_date'])
        if item.get('expiry_date') and isinstance(item['expiry_date'], str):
            item['expiry_date'] = datetime.fromisoformat(item['expiry_date'])
        if isinstance(item['created_at'], str):
            item['created_at'] = datetime.fromisoformat(item['created_at'])
        if isinstance(item['updated_at'], str):
            item['updated_at'] = datetime.fromisoformat(item['updated_at'])
    return news

@api_router.post("/admin/news", response_model=NewsCard)
async def create_news(news: NewsCardCreate, current_user: str = Depends(get_current_user)):
    news_card = NewsCard(**news.model_dump())
    doc = news_card.model_dump()
    doc['publish_date'] = doc['publish_date'].isoformat()
    if doc.get('expiry_date'):
        doc['expiry_date'] = doc['expiry_date'].isoformat()
    doc['created_at'] = doc['created_at'].isoformat()
    doc['updated_at'] = doc['updated_at'].isoformat()
    await db.news_cards.insert_one(doc)
    return news_card

@api_router.put("/admin/news/{news_id}")
async def update_news(news_id: str, update: NewsCardUpdate, current_user: str = Depends(get_current_user)):
    update_data = {k: v for k, v in update.model_dump().items() if v is not None}
    if 'publish_date' in update_data:
        update_data['publish_date'] = update_data['publish_date'].isoformat()
    if 'expiry_date' in update_data and update_data['expiry_date']:
        update_data['expiry_date'] = update_data['expiry_date'].isoformat()
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    result = await db.news_cards.update_one({"id": news_id}, {"$set": update_data})
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="News not found")
    return {"message": "News updated"}

@api_router.delete("/admin/news/{news_id}")
async def delete_news(news_id: str, current_user: str = Depends(get_current_user)):
    result = await db.news_cards.delete_one({"id": news_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="News not found")
    return {"message": "News deleted"}

@api_router.get("/footer", response_model=FooterContent)
async def get_footer():
    footer = await db.footer_content.find_one({}, {"_id": 0})
    if not footer:
        default_footer = FooterContent(
            service_times=["Sundays at 10:00 AM", "Wednesdays at 7:00 PM"],
            location="Gurgaon, Haryana, India",
            phone="+91 XXX XXX XXXX",
            email="info@gurgaonbiblechurch.org",
            social_links={
                "facebook": "#",
                "instagram": "#",
                "youtube": "#"
            }
        )
        doc = default_footer.model_dump()
        doc['updated_at'] = doc['updated_at'].isoformat()
        await db.footer_content.insert_one(doc)
        return default_footer
    if isinstance(footer['updated_at'], str):
        footer['updated_at'] = datetime.fromisoformat(footer['updated_at'])
    return footer

@api_router.put("/admin/footer")
async def update_footer(update: FooterContentUpdate, current_user: str = Depends(get_current_user)):
    footer = await db.footer_content.find_one({})
    update_data = {k: v for k, v in update.model_dump().items() if v is not None}
    update_data['updated_at'] = datetime.now(timezone.utc).isoformat()
    
    if footer:
        await db.footer_content.update_one({"id": footer["id"]}, {"$set": update_data})
    else:
        new_footer = FooterContent(**update_data)
        doc = new_footer.model_dump()
        doc['updated_at'] = doc['updated_at'].isoformat()
        await db.footer_content.insert_one(doc)
    return {"message": "Footer updated"}

@api_router.post("/forms/contact")
async def submit_contact_form(form: ContactForm):
    submission = FormSubmission(form_type="contact", data=form.model_dump())
    doc = submission.model_dump()
    doc['submitted_at'] = doc['submitted_at'].isoformat()
    await db.form_submissions.insert_one(doc)
    return {"message": "Contact form submitted successfully"}

@api_router.post("/forms/prayer")
async def submit_prayer_form(form: PrayerRequestForm):
    submission = FormSubmission(form_type="prayer", data=form.model_dump())
    doc = submission.model_dump()
    doc['submitted_at'] = doc['submitted_at'].isoformat()
    await db.form_submissions.insert_one(doc)
    return {"message": "Prayer request submitted successfully"}

@api_router.post("/forms/newsletter")
async def submit_newsletter_form(form: NewsletterForm):
    submission = FormSubmission(form_type="newsletter", data=form.model_dump())
    doc = submission.model_dump()
    doc['submitted_at'] = doc['submitted_at'].isoformat()
    await db.form_submissions.insert_one(doc)
    return {"message": "Newsletter subscription successful"}

@api_router.post("/forms/visit")
async def submit_visit_form(form: VisitForm):
    submission = FormSubmission(form_type="visit", data=form.model_dump())
    doc = submission.model_dump()
    doc['submitted_at'] = doc['submitted_at'].isoformat()
    await db.form_submissions.insert_one(doc)
    return {"message": "Visit form submitted successfully"}

@api_router.get("/admin/form-submissions")
async def get_form_submissions(current_user: str = Depends(get_current_user)):
    submissions = await db.form_submissions.find({}, {"_id": 0}).sort("submitted_at", -1).to_list(1000)
    for sub in submissions:
        if isinstance(sub['submitted_at'], str):
            sub['submitted_at'] = datetime.fromisoformat(sub['submitted_at'])
    return submissions

@api_router.get("/sermons", response_model=List[Sermon])
async def get_sermons():
    sermons = await db.sermons.find({}, {"_id": 0}).sort("date", -1).to_list(1000)
    for sermon in sermons:
        if isinstance(sermon['date'], str):
            sermon['date'] = datetime.fromisoformat(sermon['date'])
        if isinstance(sermon['created_at'], str):
            sermon['created_at'] = datetime.fromisoformat(sermon['created_at'])
    return sermons

@api_router.post("/admin/sermons", response_model=Sermon)
async def create_sermon(sermon: SermonCreate, current_user: str = Depends(get_current_user)):
    sermon_obj = Sermon(**sermon.model_dump())
    doc = sermon_obj.model_dump()
    doc['date'] = doc['date'].isoformat()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.sermons.insert_one(doc)
    return sermon_obj

@api_router.put("/admin/sermons/{sermon_id}")
async def update_sermon(sermon_id: str, update: SermonUpdate, current_user: str = Depends(get_current_user)):
    update_data = {k: v for k, v in update.model_dump().items() if v is not None}
    if 'date' in update_data:
        update_data['date'] = update_data['date'].isoformat()
    
    result = await db.sermons.update_one({"id": sermon_id}, {"$set": update_data})
    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Sermon not found")
    return {"message": "Sermon updated"}

@api_router.delete("/admin/sermons/{sermon_id}")
async def delete_sermon(sermon_id: str, current_user: str = Depends(get_current_user)):
    result = await db.sermons.delete_one({"id": sermon_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Sermon not found")
    return {"message": "Sermon deleted"}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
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