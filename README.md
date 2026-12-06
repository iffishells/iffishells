# 👋 Hi, I'm **Muhammad Iftikhar**
### Graduate Researcher @ [WIN Lab](https://sites.google.com/view/minseokchoi), Kyung Hee University · Federated Split Learning & Distributed AI

I research **federated split learning** and **distributed learning** for resource-constrained devices and networks: how to split, schedule and aggregate model training across edge clients, servers and LEO satellites when bandwidth is limited, data is non-IID and connectivity is intermittent.
Before graduate school I spent three years in industry as an AI/ML engineer, building and deploying models for multimodal AI, on-device inference and time-series forecasting.

🎓 **Currently applying for PhD positions** in federated and distributed learning, to start in the September 2027 intake.

🌐 **[Website](https://iffishells.github.io/iffishells/)** · 📄 **[CV (PDF)](docs/Muhammad_Iftikhar_CV.pdf)** · 💼 **[LinkedIn](https://www.linkedin.com/in/iffishells/)** · ✉️ **iffishells@gmail.com** · 💻 **[GitHub](https://github.com/iffishells)**

---

# 🔬 **Research**

## 🎓 **Graduate Research Assistant — Kyung Hee University (Sep 2025 – Present)**
**[Wireless Intelligent Networks (WIN) Lab](https://sites.google.com/view/minseokchoi) · Advisor: Prof. Minseok Choi**  
**South Korea | Federated Split Learning, Distributed Learning, Edge AI**

- **Federated split learning (FSL):** splitting models between resource-limited edge clients and a server so clients can train collaboratively with less on-device computation.
- **LEO satellite FL:** proposed an asynchronous, orbit-level federated learning scheme for LEO satellite constellations (KICS Fall Conference 2026).
- **Communication-efficient training:** gradient compression and split learning with federated distillation to reduce uplink and downlink cost.
- **Robustness:** evaluating non-IID data, client dropout and device mobility with simulation frameworks in **PyTorch** and **TensorFlow Federated**.

### **Research Interests**
- Federated split learning and distributed learning
- LEO satellite-based federated learning
- Split learning + federated distillation
- Gradient compression and distributed inference at the wireless edge

## 📄 **Publications**

- **M. Iftikhar** and M. Choi, "Asynchronous Orbit-Level Federated Learning in LEO Satellite Constellations," *Proc. KICS Fall Conference*, South Korea, Nov. 2026.
- *In preparation:* asynchronous split federated learning (ASFL) in LEO satellite constellations.

## 💻 **Research Code**

- **[FL-JointPG](https://github.com/iffishells/FL-JointPG--inference-stage-optimization-WirelessEdge)** — PyTorch re-implementation of SplitGP, federated split learning with joint personalization–generalization and entropy-based selective offloading ([IEEE TMC 2024](https://doi.org/10.1109/TMC.2023.3331690)).

---

# 🎓 **Education**

- **M.S. in Electronic Engineering**, Kyung Hee University, South Korea (Sep 2025 – Present) · 🏆 Fully funded scholarship · WIN Lab, advisor Prof. Minseok Choi
- **B.S. in Computer Science**, National University of Computer and Emerging Sciences (FAST-NUCES), Pakistan (2018 – 2022) · 🥇 Gold medal (semester GPA) · Certificate of Distinction (3rd position, Fall 2021) · Teaching Assistant, Theory of Automata (Fall 2021) · Final-year project: text-to-speech synthesis for Pashto
- **Intermediate (Pre-Engineering)**, Punjab College, Islamabad, Pakistan (2016 – 2018) · Partial scholarship · 908/1100, grade A-1 (BISE Rawalpindi)

---

# 🚀 **Industry Experience**

## 🤖 **Senior Python AI R&D Engineer — Noctal (Dec 2024 – Oct 2025)**
**Los Angeles, USA (Remote) | AI Sound Design for Video, Multimodal AI, MLOps**

[Noctal](https://www.noctal.xyz/) builds an AI sound-design platform that places sound effects in sync with the action in a video ($1.8M seed round, 2025).

Team lead on AI infrastructure projects: auto-scaling AI microservices and distributed model deployment on GKE Autopilot with L4 GPUs; multimodal AI pipelines across **audio, vision, and text**.

<details>
<summary><b>Details</b></summary>

At Noctal, I led the architecture and development of **advanced AI pipelines**, scalable microservices, and production-ready backends for multimodal AI applications involving **audio, vision, and text**.

### **Key Achievements**
- Deployed state-of-the-art models:
  - **Vision Transformers (ViT)**
  - **Audio Spectrogram Transformers (AST)**
  - **Stable Diffusion** for text-to-image generation
- Built multimodal **RAG** systems combining:
  - Audio embeddings  
  - Video frame understanding  
  - Text retrieval + LLM reasoning  
- Engineered vector search systems using **FAISS, Pinecone, Weaviate**.
- Designed full backend pipelines using:
  - **FastAPI**, **Django**, **GCP (Vertex AI)**, **Docker**, **Kubernetes**
- Optimized large-scale inference on **GKE Autopilot with L4 GPU** nodes.

### **Core Responsibilities**
- Leading AI/ML microservice development
- Architecting cloud-ready AI pipelines
- Generative modeling (conditional flow matching, Stable Diffusion) and local LLM fine-tuning for domain-specific tasks
- High-performance model inference engineering
- Building scalable backend + infrastructure for AI products

</details>

## 🧠 **AI Consultant — JanBark Technologies (Nov 2023 – Feb 2025)**
**Islamabad (Remote) | Mobile AI, CV, Diffusion Models, AWS**

Model quantization for on-device LLMs, and AI features for mobile apps from research and prototyping to deployment.

<details>
<summary><b>Details</b></summary>

I led the AI initiatives to build next-generation mobile AI applications, from research and prototyping to deployment.

### **Major Deliverables**
- Developed end-to-end AI tools for:
  - Face swapping  
  - Image enhancement  
  - Object detection using YOLO  
  - Image scanning and classification  
  - Text-to-image generation using diffusion models  
- Built scalable cloud inference systems using **AWS Lambda**, **Amazon EKS**, **CI/CD pipelines**.
- Conducted research on **quantization**, enabling high-performance on-device LLMs.
- Reduced cloud API expenses by **migrating to in-house ML models**.
- Mentored developers for AI integration into mobile apps.

</details>

## ⚙️ **Machine Learning Engineer — RevolveAI (Oct 2023 – Oct 2024)**
**Islamabad | NLP, Computer Vision, RAG, Time-Series ML**

Edge-device AI on Raspberry Pi, an LLM-based RAG chatbot, and ML-based vehicle price prediction.

<details>
<summary><b>Details</b></summary>

Worked on multiple domain-specific AI applications, focusing on NLP, CV, and predictive analytics.

### **Key Projects**
- **NolixAI**  
  Edge-device AI (TensorFlow Lite, CNNs, Raspberry Pi) for leak detection and embedded automation.
- **Oddson**  
  NLP + LLM-based RAG chatbot using:
  - FastAPI  
  - Pinecone vector DB  
  - MongoDB + Redis  
  - AWS services  
- **Caroogle**  
  Vehicle data scraping + ML-based price prediction, risk analysis, and recommendation system.

</details>

## 🔬 **AI Research Engineer — DeepChain (Oct 2022 – Nov 2023)**
**Islamabad | Time-Series ML, Forecasting, Industrial AI**

Time-series forecasting and anomaly detection for **Industry 4.0** manufacturing.

<details>
<summary><b>Details</b></summary>

Focused on building AI systems for **Industry 4.0**, especially time-series forecasting and anomaly detection.

### **Models & Techniques**
- DeepAR  
- ARIMA  
- XGBoost  
- TCN  
- Transformer-based models (TFT, Informer)  
- RNN/LSTM-based forecasting  

### **Contributions**
- Built full ML pipelines: data → modeling → deployment  
- Collected and analyzed accelerometer data for anomaly detection  
- Developed forecasting systems for manufacturing supply chains  
- Created generative AI-based reporting pipelines  
- Ensured robustness and optimization of deployed AI models  

</details>

---

# 🧩 **Skills**

- **AI & ML:** federated & split learning, knowledge distillation, LLMs, NLP, generative AI (diffusion models, flow matching, LLM fine-tuning), Vision Transformers, CNNs, Audio Spectrogram Transformers, multimodal AI (audio + vision + text), time-series forecasting (DeepAR, TCN, TFT)
- **Programming & tools:** Python, SQL, PyTorch, TensorFlow, TensorFlow Federated, TensorFlow Lite, Hugging Face, ONNX Runtime, TensorRT, RAG frameworks, prompt engineering
- **Backend & MLOps:** FastAPI, Django, Flask, Docker, Kubernetes, GKE Autopilot, AWS (Lambda, S3, EC2, EKS), GCP (Vertex AI, GKE, Cloud Run), CI/CD, GitHub Actions
- **Data & infrastructure:** Pinecone, Weaviate, FAISS, MongoDB, MySQL, Redis, Ray, Celery, Playwright, Selenium, Scrapy

---

# 🌍 **Connect With Me**
- **Website:** https://iffishells.github.io/iffishells/  
- **CV:** [Muhammad_Iftikhar_CV.pdf](docs/Muhammad_Iftikhar_CV.pdf) — rebuilt from the LaTeX source in [cv/](cv/) by GitHub Actions on every push  
- **LinkedIn:** https://www.linkedin.com/in/iffishells/  
- **Email:** iffishells@gmail.com · m.iftikhar@khu.ac.kr (academic)  
