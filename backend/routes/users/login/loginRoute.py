#!/usr/bin/env python3 

# Importing the necessary modules 
import re
import os 
import jwt 
import json 
import bcrypt
import datetime 
from flask import jsonify, request, Blueprint

# Creating the login blueprint route 
login = Blueprint("login", __name__)

# Creating the root route for the login 
@login.route("/", methods=["POST"])
def loginPage(): 
    # using try catch 
    try: 
        # Getting the login data 
        banditsData = request.get_json(); 
        email = banditsData.get("email"); 
        password = banditsData.get("password"); 

        print("email: ", email); 
        print("password: ", password); 

        return jsonify({
            "status": "success", 
            "message": "data gotten"
        }), 200
        

    # Except 
    except Exception as error:
        print(error); 

        return jsonify({
            "status": "error", 
            "message": str(error)
        }), 500; 
        
    