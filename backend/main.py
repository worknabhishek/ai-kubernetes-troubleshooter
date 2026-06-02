from fastapi.middleware.cors import CORSMiddleware
from ai_helper import analyze_kubernetes_issue
from fastapi import FastAPI
from kubernetes import client, config

app = FastAPI()
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Kubernetes config
config.load_kube_config()


@app.get("/")
def home():
    return {"message": "AI Kubernetes Troubleshooter"}


@app.get("/pods")
def get_pods():

    v1 = client.CoreV1Api()

    pods = v1.list_pod_for_all_namespaces()

    pod_list = []

    for pod in pods.items:

        status = pod.status.phase

        # Check container state for more detailed status
        if pod.status.container_statuses:
            state = pod.status.container_statuses[0].state

            if state.waiting:
                status = state.waiting.reason

            elif state.terminated:
                status = state.terminated.reason

        pod_list.append(
            {
                "name": pod.metadata.name,
                "namespace": pod.metadata.namespace,
                "status": status,
            }
        )

    return pod_list

@app.get("/pod/{pod_name}")
def get_pod_details(pod_name: str):

    v1 = client.CoreV1Api()

    pod = v1.read_namespaced_pod(
        name=pod_name,
        namespace="default"
    )

    details = {
        "name": pod.metadata.name,
        "namespace": pod.metadata.namespace,
        "node": pod.spec.node_name,
        "status": pod.status.phase
    }

    if pod.status.container_statuses:

        state = pod.status.container_statuses[0].state

        if state.waiting:
            details["reason"] = state.waiting.reason
            details["message"] = state.waiting.message

    return details


@app.get("/analyze/{pod_name}")
def analyze_pod(pod_name: str):

    v1 = client.CoreV1Api()

    pod = v1.read_namespaced_pod(
        name=pod_name,
        namespace="default"
    )

    reason = "Unknown"
    message = "No details available"

    if pod.status.container_statuses:

        state = pod.status.container_statuses[0].state

        if state.waiting:
            reason = state.waiting.reason
            message = state.waiting.message

    ai_analysis = analyze_kubernetes_issue(
        reason,
        message
    )

    return {
    "pod": pod_name,
    "reason": reason,
    "message": message,
    "analysis": ai_analysis
}