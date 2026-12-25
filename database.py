import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "complaints.db"


def create_table():
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        CREATE TABLE IF NOT EXISTS complaints (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            message TEXT NOT NULL,
            category TEXT,
            sentiment TEXT,
            priority TEXT,
            suggested_action TEXT,
            reply TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )
    """)

    conn.commit()
    conn.close()


def save_complaint(message, analysis):
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()

    cursor.execute("""
        INSERT INTO complaints
        (message, category, sentiment, priority,
         suggested_action, reply)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        message,
        analysis.get("category", ""),
        analysis.get("sentiment", ""),
        analysis.get("priority", ""),
        analysis.get("suggested_action", ""),
        analysis.get("reply", "")
    ))

    conn.commit()
    conn.close()


def get_complaints():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()

    cursor.execute("""
        SELECT * FROM complaints
        ORDER BY id DESC
    """)

    complaints = [dict(row) for row in cursor.fetchall()]

    conn.close()
    return complaints


create_table()
