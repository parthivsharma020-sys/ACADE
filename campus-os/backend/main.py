from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse
import boto3, json, os, io
from datetime import datetime

app = FastAPI(title="CampusOS AI Backend")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])

REGION = os.getenv("AWS_REGION", "us-east-1")
MODEL_ID = os.getenv("BEDROCK_MODEL_ID", "amazon.nova-lite-v1:0")

SYSTEM_PROMPT = """You are Campus Copilot, an autonomous AI student life agent for CampusOS AI.
Student: Aryan Mehta, Sem 5 Computer Engineering, DAIICT.
SGPA: 7.6, CGPA: 8.4. Pending assignments: 7 (2 overdue). Monthly budget: Rs 8000, spent Rs 3755.
Subjects: DBMS(83%), OS(70%), CN(94%), SE(75%), TOC(58%-CRITICAL), Cloud(95%).
You analyze academics, tasks, expenses, time and goals. Be concise, actionable, personalized."""

def get_bedrock():
    try: return boto3.client("bedrock-runtime", region_name=REGION)
    except: return None

def get_dynamodb():
    try: return boto3.resource("dynamodb", region_name=REGION)
    except: return None

def get_s3():
    try: return boto3.client("s3", region_name=REGION)
    except: return None

def get_polly():
    try: return boto3.client("polly", region_name=REGION)
    except: return None

@app.get("/api/aws-status/{service}")
async def aws_status(service: str):
    try:
        if service == "bedrock":
            c = get_bedrock()
            if c:
                c.list_foundation_models(byOutputModality="TEXT")
                return {"connected": True, "detail": f"Bedrock connected · Model: {MODEL_ID}"}
        elif service == "dynamodb":
            db = get_dynamodb()
            if db: list(db.tables.all()); return {"connected": True, "detail": "DynamoDB connected"}
        elif service == "s3":
            s3 = get_s3()
            if s3: s3.list_buckets(); return {"connected": True, "detail": "S3 connected"}
        elif service == "polly":
            p = get_polly()
            if p: p.describe_voices(LanguageCode="en-US"); return {"connected": True, "detail": "Polly connected"}
        elif service == "cognito":
            c = boto3.client("cognito-idp", region_name=REGION)
            c.list_user_pools(MaxResults=1); return {"connected": True, "detail": "Cognito connected"}
        return {"connected": False, "detail": "Demo mode"}
    except Exception as e:
        return {"connected": False, "detail": f"Demo mode ({str(e)[:40]})"}

@app.post("/api/agent/chat")
async def agent_chat(payload: dict):
    message = payload.get("message", "")
    history = payload.get("history", [])
    try:
        client = get_bedrock()
        if not client: raise Exception("No client")
        messages = [{"role": "user", "content": [{"text": message}]}]
        response = client.converse(
            modelId=MODEL_ID,
            system=[{"text": SYSTEM_PROMPT}],
            messages=messages,
            inferenceConfig={"maxTokens": 800, "temperature": 0.7}
        )
        text = response["output"]["message"]["content"][0]["text"]
        return {"response": text, "model": MODEL_ID}
    except Exception as e:
        return {"response": f"[Demo mode — Bedrock unavailable: {str(e)[:60]}]\n\nI can still help! As Campus Copilot, I see you have 2 overdue assignments and a DBMS exam in 2 days. Your TOC subject needs urgent attention at 58%. Want me to generate a recovery plan?", "model": "demo"}

@app.post("/api/agent/recovery")
async def recovery(payload: dict):
    return {"status": "ok", "plan_id": f"REC_{datetime.now().strftime('%Y%m%d_%H%M')}", "tasks_created": 3, "message": "Recovery plan generated and saved"}

@app.post("/api/voice/briefing")
async def voice_briefing(payload: dict):
    text = "Good morning Aryan. You have two assignments due tomorrow and a database examination on Friday. Your Theory of Computation marks need urgent attention. Your monthly transport expenses are approaching your planned budget. I have prepared a revised recovery plan for your review. Good luck today!"
    try:
        polly = get_polly()
        if not polly: raise Exception("no polly")
        resp = polly.synthesize_speech(Text=text, OutputFormat="mp3", VoiceId="Joanna", Engine="neural")
        audio = resp["AudioStream"].read()
        return StreamingResponse(io.BytesIO(audio), media_type="audio/mpeg")
    except Exception as e:
        return JSONResponse({"error": str(e), "text": text}, status_code=503)

@app.get("/api/health")
async def health():
    return {"status": "ok", "app": "CampusOS AI", "timestamp": datetime.now().isoformat()}
