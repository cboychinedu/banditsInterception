#!/usr/bin/env python3 

# Importing the necessary modules 
from flask import Blueprint
from .login.loginRoute import login 

# Getting the users blueprint route 
users = Blueprint("users", __name__)

# Register the users blueprint 
users.register_blueprint(login, url_prefix="/login")