from sqlalchemy import select
from sqlalchemy.orm import Session

from app.database import engine
from app.models import Matkul

with Session(engine) as db:
    q = select(Matkul).where(Matkul.sks == 3)
    q = q.order_by(Matkul.nama)
    semua = db.scalars(q).all()
    satu = db.scalar(q)

    baru = Matkul(kode="IF25-21030", nama="AI", sks=3)
    db.add(baru)
    db.commit()
    db.refresh(baru)