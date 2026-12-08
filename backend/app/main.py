from fastapi import FastAPI, Query
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings

app = FastAPI(title=settings.app_name, version="0.2.0")

production_origins = [
    "https://karnataka-transit-web.onrender.com",
    "https://karnataka-transit.onrender.com",
]
allowed_origins = list(dict.fromkeys([*settings.cors_origin_list, *production_origins]))

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DISTRICTS = [
    {"id": 1, "name": "Bengaluru Urban", "code": "KA-BA-URBAN"},
    {"id": 2, "name": "Mysuru", "code": "KA-MY"},
    {"id": 3, "name": "Dakshina Kannada", "code": "KA-DK"},
]

LOCATIONS = [
    {"id": 1, "name": "Bengaluru", "district": "Bengaluru Urban", "location_type": "city", "sample": True},
    {"id": 2, "name": "Mysuru", "district": "Mysuru", "location_type": "city", "sample": True},
    {"id": 3, "name": "Mangaluru", "district": "Dakshina Kannada", "location_type": "city", "sample": True},
]

BUS_STOPS = [
    {"id": 1, "name": "SAMPLE Bengaluru Central Stop", "city": "Bengaluru", "location_type": "bus_stand", "accessibility": "Not verified"},
    {"id": 2, "name": "SAMPLE Mysuru Central Stop", "city": "Mysuru", "location_type": "bus_stand", "accessibility": "Not verified"},
]

OPERATORS = [
    {"id": 1, "name": "SAMPLE Government Operator", "operator_type": "government", "coverage": "Not verified", "is_active": True},
    {"id": 2, "name": "SAMPLE Private Operator", "operator_type": "private", "coverage": "Not verified", "is_active": True},
]


@app.get("/api/health")
def health():
    return {"status": "ok", "service": settings.app_name, "environment": settings.app_env}


@app.get("/api/v1/districts")
def districts(search: str | None = Query(default=None)):
    items = DISTRICTS
    if search:
        needle = search.lower()
        items = [item for item in items if needle in item["name"].lower()]
    return {"data_type": "SAMPLE", "items": items}


@app.get("/api/v1/locations")
def locations(search: str | None = Query(default=None), district: str | None = Query(default=None)):
    items = LOCATIONS
    if search:
        needle = search.lower()
        items = [item for item in items if needle in item["name"].lower()]
    if district:
        items = [item for item in items if item["district"].lower() == district.lower()]
    return {"data_type": "SAMPLE", "items": items}


@app.get("/api/v1/stops")
def bus_stops(search: str | None = Query(default=None), city: str | None = Query(default=None)):
    items = BUS_STOPS
    if search:
        needle = search.lower()
        items = [item for item in items if needle in item["name"].lower()]
    if city:
        items = [item for item in items if item["city"].lower() == city.lower()]
    return {"data_type": "SAMPLE", "items": items}


@app.get("/api/v1/operators")
def operators(search: str | None = Query(default=None), operator_type: str | None = Query(default=None)):
    items = OPERATORS
    if search:
        needle = search.lower()
        items = [item for item in items if needle in item["name"].lower()]
    if operator_type:
        items = [item for item in items if item["operator_type"] == operator_type]
    return {"data_type": "SAMPLE", "items": items}


@app.get("/api/v1/routes")
def routes(search: str | None = Query(default=None), city: str | None = Query(default=None)):
    del search, city
    return {
        "data_type": "SAMPLE",
        "verification_status": "UNVERIFIED",
        "tracking_status": "LIVE TRACKING NOT AVAILABLE",
        "items": [],
        "message": "No routes are shown until a verified route source is connected.",
    }


@app.get("/api/v1/routes/{route_id}")
def route_detail(route_id: int):
    del route_id
    return {
        "data_type": "SAMPLE",
        "verification_status": "UNVERIFIED",
        "tracking_status": "LIVE TRACKING NOT AVAILABLE",
        "item": None,
        "message": "Route details, timetable, fare stages and stop timings are unavailable.",
    }
