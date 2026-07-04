MedVision AI: Intelligent Medical Diagnostic Assistant

🏥 Overview

MedVision AI is an integrated full-stack healthcare platform designed to streamline diagnostic workflows. The system bridges the gap between raw medical data and actionable insights by combining AI-powered image analysis with intelligent clinical report summarization.

🚀 Key Features

Pneumonia Diagnostic Engine: Uses a ResNet18-based PyTorch model to analyze chest X-rays for automated pneumonia detection.

Medical Report Summarizer: Simplifies complex clinical jargon into patient-friendly language using advanced NLP techniques and LLMs (via Groq API).

Interactive Chat Assistant: Enables patients to ask follow-up questions about their reports, improving health literacy.

Role-Based Interface: Provides separate, intuitive views for patients and medical professionals.

🛠 Tech Stack

Frontend: React.js (Vite), Tailwind CSS

Backend: FastAPI (Python)

AI/ML: PyTorch (ResNet18), Ollama, Groq API, NLP Transformers

Integration: RESTful API architecture

🏗 System Architecture

Imaging Module: Processes medical imagery to classify conditions.

NLP Module: Performs extractive and abstractive summarization of unstructured clinical text.

Deployment: Designed for scalable integration with existing Electronic Health Record (EHR) systems.

📈 Model Performance

Our Pneumonia Classifier was trained on a standardized chest X-ray dataset.

Methodology: Utilized transfer learning (ResNet18) with data augmentation and early stopping to ensure high robustness.

⚠️ Disclaimer

MedVision AI is a research prototype. It is designed to assist in summarizing and triaging information and should not be used as a replacement for professional medical advice, diagnosis, or treatment.


 
