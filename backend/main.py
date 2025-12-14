"""Wiiwowo"""
from flask import Flask


#print("Ayyo")


app = Flask(__name__)

@app.route("/")
def hello_world():
    return "<p>Hello, World!</p>"


#hello_world()