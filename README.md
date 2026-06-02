# 🤖 AI Kubernetes Troubleshooter

An AI-powered Kubernetes troubleshooting platform that analyzes failing Kubernetes pods and generates root cause analysis with remediation recommendations using Large Language Models.

## 🚀 Overview

Troubleshooting Kubernetes issues often requires manually inspecting pod events, logs, and cluster state before identifying the root cause.

This project automates the first level of investigation by:

* Detecting problematic Kubernetes pods
* Extracting pod status and failure information
* Sending diagnostic context to an AI model
* Generating human-readable root cause analysis
* Providing suggested remediation steps

## ✨ Features

* Kubernetes Pod Discovery
* Pod Status Analysis
* AI-Powered Root Cause Detection
* Suggested Fix Recommendations
* FastAPI Backend
* React Frontend
* OpenRouter LLM Integration
* Local Kubernetes Cluster via Kind

## 🏗 Architecture

Frontend (React)
↓
FastAPI Backend
↓
Kubernetes Python Client
↓
Kind Kubernetes Cluster
↓
OpenRouter AI Model
↓
Structured Troubleshooting Response

## 🛠 Tech Stack

### Frontend

* React
* Vite

### Backend

* Python
* FastAPI

### Kubernetes

* Kind
* kubectl
* Kubernetes Python Client

### AI

* OpenRouter
* GPT OSS 120B

## 📷 Demo Workflow

1. User selects a failing Kubernetes pod
2. Backend retrieves pod status information
3. Diagnostic context is sent to the AI model
4. AI returns:

   * Root Cause
   * Why It Happened
   * Suggested Fix
5. Results are displayed in a modern dashboard

## 📂 Project Structure

```text
kubernetes-ai-project/
│
├── backend/
│   ├── main.py
│   ├── ai_helper.py
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## ⚙️ Setup

### Backend

```bash
cd backend

python3 -m venv venv

source venv/bin/activate

pip install -r requirements.txt

uvicorn main:app --reload
```

### Frontend

```bash
cd frontend

npm install

npm run dev
```

## 🔑 Environment Variables

Create a `.env` file inside the backend directory.

```env
OPENROUTER_API_KEY=your_api_key_here
```

## 🎯 Learning Outcomes

Through this project I gained hands-on experience with:

* Kubernetes troubleshooting
* Kubernetes Python SDK
* FastAPI development
* AI API integrations
* React frontend development
* API communication and CORS handling
* Building practical DevOps tooling

## 🔮 Future Improvements

* Pod selector dropdown
* Live cluster monitoring
* Log analysis support
* Multi-cluster support
* Authentication
* Dockerized deployment
* AWS deployment
* Historical incident tracking

## 👨‍💻 Author

Abhishek Rathore

Aspiring DevOps Engineer focused on Cloud, Kubernetes, Infrastructure as Code, and Automation.

