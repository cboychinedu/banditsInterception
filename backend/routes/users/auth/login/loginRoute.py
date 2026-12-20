#!/usr/bin/env python3 

# Importing the necessary modules 
import re
import os 
import jwt 
import json 
import bcrypt
import asyncio
import datetime 
from database.connect import db 
from flask import jsonify, request, Blueprint
from middleware.rateLimiter.rateLimiter import limiter

# Getting the secret key 
secretKey = os.getenv("secretKey")

# Creating the login blueprint route 
login = Blueprint("login", __name__)

# Applying the default limit to all login routes 
limiter.limit("5 per minute")(login)

# Creating the root route for the login 
@login.route("/", methods=["POST"])
@limiter.limit("5 per minute")
async def loginPage(): 
    # using try catch 
    try: 
        # Getting the login data 
        banditsData = request.get_json(); 

        # Getting the email and password data 
        email = banditsData.get("email"); 
        password = banditsData.get("password"); 

        # Checking the email 
        if not email: 
            # Building the response message
            responseMessage = {
                "status": "error", 
                "message": "Email is required.", 
                "statusCode": 400
            } 

            # Sending the response message 
            return jsonify(responseMessage), 400; 

        # Checking the password 
        elif not password: 
            # Building the response message 
            responseMessage = {
                "status": "error", 
                "message": "Password is required.", 
                "statusCode": 400
            }

            # Sending the response message 
            return jsonify(responseMessage), 400; 

        # Else if all conditions were met, execute the block of code below 
        else: 
            # Checking to see if the user is already on the database 
            userData = db.getUserDataForLogin(
                email=email
            )

            # Checking if the user data exists 
            if userData.get("exists"): 
                # Getting the password hash 
                hexString = userData.get("userData").get("password")

                # Removing the trailing character 
                if hexString.startswith("\\x"): 
                    cleanHex = hexString[2:]

                # Else, make the clean hex the hexstring 
                else: 
                    # Clean hex string 
                    cleanHex = hexString

                # Converting the hex value into bytes 
                passwordHash = bytes.fromhex(cleanHex)
                password = password.encode("utf-8")

                # Verifying if the password is correct 
                condition = await asyncio.to_thread(bcrypt.checkpw, password, passwordHash)
                
                # Getting the firstname and lastname 
                firstname = userData.get("userData").get("firstname")
                lastname = userData.get("userData").get("lastname")
                
                # Concating the firstname and lastname to make the fullname 
                fullname = firstname + " " + lastname; 

                # Checking the condition if the password veriication is correct 
                if condition: 
                    # Generate a token for the user and send it back to the client 
                    payload = {
                        "email": email, 
                        "fullname": fullname,
                        "exp": datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(days=31),
                        "isLoggedIn": True
                    }

                    # Encoding the payload 
                    encodedJwt = jwt.encode(
                        payload, 
                        secretKey, 
                        algorithm="HS256"
                    )
                    
                    # Building the response data 
                    responseMessage = {
                        "status": "success", 
                        "message": "User logged in successfully.", 
                        "token": encodedJwt, 
                        "statusCode": 200
                    }
                    
                    # Sending the response message 
                    return jsonify(responseMessage), 200; 
                
                # Else if the user password is not correct, execute 
                # block of code below 
                else: 
                    # Build the response message 
                    responseMessage = {
                        "status": "error", 
                        "message": "Invalid email or password", 
                        "statusCode": 401
                    }
                    
                    # Sending the response message 
                    return jsonify(responseMessage), 401; 

            # Else if the user's data does not exist on the database 
            else: 
                # Building the response message 
                responseMessage = {
                    "status": "error", 
                    "message": "Invalid email or password.", 
                    "statusCode": 401
                }
                
                # Sending the response message 
                return jsonify(responseMessage), 401; 

    # Except exception as error 
    except Exception as error:
        # Building the response message 
        responseMessage = {
            "status": "error", 
            "message": "Error connecting to the server.", 
            "statusCode": 500
        }
        
        # Sending the response message 
        return jsonify(responseMessage), 500; 
        
    