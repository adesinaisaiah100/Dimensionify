import os
import json
from pydantic import BaseModel
from openai import OpenAI
from dotenv import load_dotenv

load_dotenv()

# Setup OpenRouter client using the OpenAI Python SDK
client = OpenAI(
  base_url="https://openrouter.ai/api/v1",
  api_key=os.getenv("OPENROUTER_API_KEY"),
)

# 1. Define the Constraint Schema (This forces the AI to structure its output)
class HoleConstraints(BaseModel):
    diameter: float
    center_x: float
    center_y: float

class BaseConstraints(BaseModel):
    length: float
    width: float
    thickness: float

class PartConstraints(BaseModel):
    part_name: str
    base: BaseConstraints
    holes: list[HoleConstraints]

def extract_dimensions_from_image(image_url_or_base64: str):
    print("Calling OpenRouter (meta-llama/llama-3.2-11b-vision-instruct:free)...")
    
    # Dump the Pydantic schema to a string to pass to the system prompt
    schema_json = json.dumps(PartConstraints.model_json_schema(), indent=2)
    
    response = client.chat.completions.create(
      model="openrouter/free",
      messages=[
        {
          "role": "system",
          "content": f"You are an expert mechanical engineer. Extract the dimensions from the provided 2D blueprint image. You MUST output your response as pure JSON matching this exact schema. Do not wrap it in markdown block quotes, just raw JSON:\n{schema_json}"
        },
        {
          "role": "user",
          "content": [
            {
              "type": "text",
              "text": "Analyze this 2D technical drawing and extract the base dimensions and any holes. Output ONLY valid JSON."
            },
            {
              "type": "image_url",
              "image_url": {
                "url": image_url_or_base64
              }
            }
          ]
        }
      ]
    )
    
    raw_response = response.choices[0].message.content
    print("\n--- Raw AI Output ---")
    print(raw_response)
    
    # In production, we will clean this JSON and pass it directly to generator.py
    return raw_response

if __name__ == "__main__":
    # For testing, we are using a base64 encoded 1x1 pixel image to avoid URL fetching errors.
    # The AI won't see a blueprint, but it proves our connection and JSON extraction works!
    dummy_base64 = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII="
    
    api_key = os.getenv("OPENROUTER_API_KEY")
    if not api_key or api_key == "YOUR_OPENROUTER_API_KEY_HERE":
        print("ERROR: Please add your OpenRouter API key to the .env file!")
    else:
        extract_dimensions_from_image(dummy_base64)
