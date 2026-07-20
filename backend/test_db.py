import pymysql

conn = pymysql.connect(
    host="localhost",
    port=3306,
    user="root",
    password="YOUR_PASSWORD",
    database="user_management",
)

print("Connected successfully!")
conn.close()