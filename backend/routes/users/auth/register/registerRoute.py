#!/usr/bin/env python3 

# Importing the necessary modules 
import os 
import jwt 
import json 
import bcrypt 
import asyncio
from datetime import datetime
from database.connect import db
from flask import jsonify, request, Blueprint
from clearance.clearance import ClearanceCodeDecryption

# Creating the register blueprint route 
register = Blueprint("register", __name__)

# Creating an instance of the clearance code decryption 
clearance = ClearanceCodeDecryption()

# Creating the root route for the register route 
@register.route("/", methods=["POST"])
async def registerPage():
    # Using try except block to execute the whole code 
    try: 
        # Getting the user data 
        userData = request.get_json()

        # Getting the data on seperate terms 
        firstname = userData.get("firstname")
        lastname = userData.get("lastname")
        email = userData.get("email")
        securityClearanceCode = userData.get("securityClearanceCode")
        password = userData.get("password")

        # Checking the firstname 
        if not firstname: 
            # Building the response message 
            responseMessage = {
                "status": "error", 
                "message": "Firstname is required.", 
                "statusCode": 400
            }

            # Sending the response message 
            return jsonify(responseMessage), 400; 

        # Checking the lastname 
        elif not lastname: 
            # Building the response message 
            responseMessage = {
                "status": "error", 
                "message": "Lastname is required.", 
                "statusCode": 400
            }

            # Sending the response message 
            return jsonify(responseMessage), 400; 

        # Checking the email 
        elif not email: 
            # Building the response message 
            responseMessage = {
                "status": "error", 
                "message": "Email address is required.", 
                "statusCode": 400
            }

            # Sending the response message 
            return jsonify(responseMessage), 400; 

        # Checking the securityClearanceCode
        elif not securityClearanceCode: 
            # Building the response message 
            responseMessage = {
                "status": "error", 
                "message": "Security clearance code is required.", 
                "statusCode": 400
            }

            # Sending the response message 
            return jsonify(responseMessage), 400; 

        # Checking the password 
        elif not password: 
            # Building the response message 
            responseMessage = {
                "status": "error", 
                "message": "Password is required.", 
                "statusCode": 400
            }

            # Sending the response message 
            return jsonify(responseMessage), 400; 

        # Else if all checks are complete, execute the lines of code below 
        else: 
            # Checking to see if the user is already registered on the database 
            userData = db.getUserDataForRegistration(
                email=email
            )

            # Checking if the userdata exists 
            if userData.get("exists"): 
                # Build the response message 
                responseMessage = {
                    "status": "error", 
                    "message": "User already exists on the database.", 
                    "statusCode": 301
                }

                # Sending the response message 
                return jsonify(responseMessage), 301; 

            # Else check the clearance code 
            else:
                # Checking the clearance code 
                resultsOfTheClearanceDecryption = clearance.decryptClearanceCode(
                    clearanceCode=securityClearanceCode
                )

                # Checking the result of the clearance decryption 
                if (resultsOfTheClearanceDecryption.get("status") == "success"): 
                    # Hashing the user password 
                    password = bytes(password.encode("utf-8"))
                    passwordHash = await asyncio.to_thread(bcrypt.hashpw, password, bcrypt.gensalt(10))

                    # Getting the clearance status 
                    clearanceStatus = resultsOfTheClearanceDecryption.get("clearanceData")
                    clearanceStatus = clearanceStatus.get("level")

                    # Getting the time 
                    createdAt = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

                    # Saving the user details into the database 
                    responseMessage = db.insertNewUser(
                        firstname=firstname, 
                        lastname=lastname, 
                        email=email, 
                        password=passwordHash, 
                        clearanceStatus=clearanceStatus,
                        createdAt=createdAt
                    )

                    # Returning the responseMessage 
                    return jsonify(responseMessage), responseMessage.get("statusCode"); 
                    
                # Else if the clearance decryption was not successful, 
                # Execute the block of code below 
                else: 
                    # Sending the error message 
                    return jsonify(resultsOfTheClearanceDecryption), resultsOfTheClearanceDecryption.get("statusCode"); 
                    

    # Except exception as error 
    except Exception as error: 
        # Buiding the error response message 
        responseMessage = {
            "status": "error", 
            "message": "Server encountered an error.", 
            "statusCode": 500
        }

        # Sending the error response 
        return jsonify(responseMessage), 500; 
        