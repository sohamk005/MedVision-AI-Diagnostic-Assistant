from fastapi import FastAPI
from routes import summary, chat, upload, xray
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

app = FastAPI()

app.mount("/", StaticFiles(directory="Backend/static", html=True), name="static")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(summary.router, prefix="/api")
app.include_router(chat.router, prefix="/api")
app.include_router(upload.router, prefix="/api")
app.include_router(xray.router, prefix="/api")  

@app.get("/")
def read_root():
    return {"message": "MedBriefAI Integrated Backend is running"}