import sqlite3
conn = sqlite3.connect("data/trends.db")
c = conn.cursor()
c.execute("SELECT * FROM trends")
print(c.fetchall())

