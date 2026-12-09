from typing import Annotated
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field, ConfigDict
from sqlalchemy import select 
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from .database import get_db
from .models import Matkul

app = FastAPI(title="API KRS dengan PostgreSQL")
app.add_middleware(CORSMiddleware, allow_origins=["http://localhost:3000"], allow_methods=["*"], allow_headers=["*"])

# TODO: GET /matkul dan POST /matkul memakai basis data (409 bila kode sudah ada)
DB = Annotated[Session, Depends(get_db)]

class  MatkulIn(BaseModel):
    kode: str = Field(pattern=r"^IF\d{2}-\d{5}$")
    nama: str = Field(min_length=3)
    sks: int = Field(ge=1, le=6)

class MatkulOut(MatkulIn):
    model_config = ConfigDict(from_attributes=True)
    id: int

@app.get("/matkul", response_model=list[MatkulOut])
def daftar(db: Session = Depends(get_db)):
    return db.scalars(select(Matkul)).all()

@app.post("/matkul", response_model=MatkulOut, status_code=201)
def tambah(m: MatkulIn, db: Session = Depends(get_db)):
    ada = db.scalar(select(Matkul).where(Matkul.kode == m.kode))
    if ada:
        raise HTTPException(status_code=409, detail="Kode mata kuliah sudah ada")
    baru = Matkul(**m.model_dump())
    db.add(baru); db.commit(); db.refresh(baru)
    return baru
    