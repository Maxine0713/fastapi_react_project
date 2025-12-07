from fastapi import APIRouter
from fastapi.responses import JSONResponse

router = APIRouter(prefix="/test", tags=["Test"])


@router.get("")
def test():
    return JSONResponse(content={"message": "測試成功", "status": "ok"})
