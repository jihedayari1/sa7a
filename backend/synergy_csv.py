from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware # <--- THIS WAS MISSING
from pydantic import BaseModel
from groq import Groq
import pandas as pd
from faker import Faker
import json
import uvicorn

# --- CONFIG ---
GROQ_API_KEY = "KEY -->"  

app = FastAPI() # <--- Only defined once now

# --- CORS SETUP (Crucial for React Connection) ---
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows React to talk to Python
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

fake = Faker()

# --- 1. LOAD CSV DATA ---
print("📂 Loading CSV Data...")
try:
    # Load the CSV
    df = pd.read_csv("burnout_data_clean_2037.csv")
    
    # GENERATE NAMES
    df['Name'] = [fake.name() for _ in range(len(df))]
    
    print(f"✅ Loaded {len(df)} employees from CSV.")
except Exception as e:
    print(f"❌ Error loading CSV: {e}")
    print("⚠️ Please put 'burnout_data_clean_2037.csv' in this folder.")
    df = pd.DataFrame()

# --- 2. DATA MODEL ---
class TeamRequest(BaseModel):
    project_goal: str
    team_size: int

# --- 3. THE SYNERGY API ---
@app.post("/api/matchmaking/suggest_team")
def suggest_team(request: TeamRequest):
    if df.empty: return {"error": "CSV file not loaded."}

    # --- STEP A: FILTERING ---
    candidates = df[
        (df['Burnout_Score'] < 4.0) & 
        (df['Peer_Support_Score'] > 5)
    ].sample(15)
    
    # --- STEP B: FORMATTING ---
    candidates_text_list = []
    
    for index, row in candidates.iterrows():
        traits = []
        if row['Tenure_Years'] > 5: traits.append("Senior Mentor")
        if row['Meeting_Hours'] < 8: traits.append("Deep Focus Worker")
        if row['Project_Count'] > 3: traits.append("Multi-tasker")
        
        info = f"- {row['Name']} ({row['Department']} - {row['Role']}): " \
               f"{row['Tenure_Years']}yrs exp. Traits: {', '.join(traits)}. " \
               f"Burnout Score: {row['Burnout_Score']} (Low)."
        
        candidates_text_list.append(info)

    candidates_str = "\n".join(candidates_text_list)

    # --- STEP C: THE AI AGENT ---
    client = Groq(api_key=GROQ_API_KEY)
    
    prompt = f"""
    Role: Expert HR Organizational Psychologist.
    Task: Assemble a high-performance team of {request.team_size} people for: "{request.project_goal}".
    
    Candidate Pool (Filtered from CSV):
    {candidates_str}
    
    Rules:
    1. Mix Seniority.
    2. Balance skills.
    3. Return JSON ONLY.
    
    JSON Format:
    {{
        "team_name": "Creative Name",
        "members": ["Name 1", "Name 2"],
        "synergy_score": <int 1-100>,
        "reasoning": "Explain why these specific CSV profiles work well together."
    }}
    """

    try:
        completion = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"}
        )
        return json.loads(completion.choices[0].message.content)
    except Exception as e:
        return {"error": str(e)}

if __name__ == "__main__":
    print("🚀 Synergy Engine running on Port 9000...")
    uvicorn.run(app, host="127.0.0.1", port=9000)