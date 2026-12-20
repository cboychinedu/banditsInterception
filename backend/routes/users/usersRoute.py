#!/usr/bin/env python3 

# Importing the necessary modules 
from flask import Blueprint
from .auth.authRoute import auth

# Getting the users blueprint route 
users = Blueprint("users", __name__)

# Register the users blueprint 
users.register_blueprint(auth, url_prefix="/auth")