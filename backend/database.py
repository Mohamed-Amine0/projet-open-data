from sqlalchemy import create_engine, Column, Integer, String, Float, Date, Time
from sqlalchemy.orm import declarative_base, sessionmaker

SQLALCHEMY_DATABASE_URL = "sqlite:///./crimes.db"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False}
)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

class Crime(Base):
    __tablename__ = "crimes"

    id = Column(Integer, primary_key=True, index=True)
    complaint_num = Column(String, unique=True, index=True)
    date = Column(Date)
    time = Column(Time)
    description = Column(String)
    offense_level = Column(String)
    borough = Column(String)
    latitude = Column(Float)
    longitude = Column(Float)

Base.metadata.create_all(bind=engine)
