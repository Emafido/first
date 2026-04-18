import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

class Fruit(BaseModel):
    name: str

class Fruits(BaseModel):
    fruits: List[Fruit]

app = FastAPI()

# This is your list of allowed frontends
origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,       # Fixed: Now using your list instead of 'True'
    allow_credentials=True,      # Added for best practice
    allow_methods=['*'],
    allow_headers=['*']
)

memory_db = {"fruits": []}

@app.get("/fruits", response_model=Fruits) 
def get_fruits():
    return Fruits(fruits=memory_db["fruits"])

@app.post("/fruits", response_model=Fruit)
def add_fruits(fruit: Fruit):
    memory_db["fruits"].append(fruit)
    return fruit

if __name__ == "__main__":
    # Running with 'python main.py'
    uvicorn.run(app, host="0.0.0.0", port=8000)