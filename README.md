# SupportAI – AI-Powered Customer Support Automation System

SupportAI is an AI-powered customer support automation system that analyzes customer complaints and generates professional responses automatically.

The application uses Generative AI to identify complaint categories, detect customer sentiment, determine priority levels, and suggest suitable actions.

## Features

- **AI Complaint Analysis:** Analyzes customer complaints using Gemini AI.
- **Category Detection:** Classifies complaints into relevant categories.
- **Sentiment Detection:** Identifies Positive, Neutral, or Negative sentiment.
- **Priority Detection:** Assigns Low, Medium, or High priority.
- **AI-Generated Replies:** Generates professional responses to customer complaints.
- **Complaint History:** Stores and displays previously analyzed complaints.
- **Dashboard:** Provides a simple interface to interact with the system.

## Technologies Used

- Python
- FastAPI
- Google Gemini AI
- SQLite
- HTML
- CSS
- JavaScript

## Project Structure

```text
SupportAI/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── main.py
├── ai_service.py
├── database.py
├── test_ai.py
├── .gitignore
└── README.md
```

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/pravalikachidurala2005-ctrl/Support-AI-Customer-Support-System.git
```

2. Open the project folder:

```bash
cd Support-AI-Customer-Support-System
```

3. Create and activate a virtual environment:

```bash
python -m venv venv
venv\Scripts\activate
```

4. Install the required packages:

```bash
pip install fastapi uvicorn google-genai python-dotenv
```

5. Create a `.env` file and add your Gemini API key:

```text
GEMINI_API_KEY=your_api_key_here
```

6. Start the application:

```bash
python -m uvicorn main:app --reload
```

7. Open the dashboard in your browser:

```text
http://127.0.0.1:8000/dashboard
```

## Future Improvements

- Advanced complaint analytics
- Complaint export functionality
- Improved dashboard visualizations

## Author

**Pravalika Chidurala**

GitHub: [pravalikachidurala2005-ctrl](https://github.com/pravalikachidurala2005-ctrl)
