# TODO: FastAPI application entry point
#
# This module will serve as the main API server for Revela.
#
# Responsibilities:
# - Document upload endpoints
# - Job status tracking
# - Policy engine integration
# - Result retrieval
#
# Status: Placeholder - Implementation pending

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="Revela API",
    description="Document Intelligence Platform API",
    version="0.1.0",
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Routes will be implemented here
# - POST /documents/upload
# - GET /documents/{id}
# - POST /jobs/{id}/process
# - GET /jobs/{id}/status
# - GET /results/{id}

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
