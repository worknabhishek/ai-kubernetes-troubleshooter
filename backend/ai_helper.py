from openai import OpenAI
from dotenv import load_dotenv
import os
import json

load_dotenv()

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)


def analyze_kubernetes_issue(reason, message):

    prompt = f"""
You are a Senior Kubernetes DevOps Engineer.

Analyze the Kubernetes issue below.

Reason:
{reason}

Message:
{message}

Return ONLY a valid JSON object.

Example:

{{
    "root_cause": "What caused the issue",
    "why_it_happened": "Technical explanation",
    "suggested_fix": "Exact remediation steps"
}}

Do not include markdown.
Do not include code fences.
Do not include any text outside the JSON object.
"""

    response = client.chat.completions.create(
        model="openai/gpt-oss-120b:free",
        messages=[
            {
                "role": "system",
                "content": "You are a Kubernetes troubleshooting expert."
            },
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0
    )

    result = response.choices[0].message.content.strip()

    try:
        return json.loads(result)
    except Exception:
        return {
            "root_cause": "Unable to parse AI response",
            "why_it_happened": result,
            "suggested_fix": "Review model output manually"
        }