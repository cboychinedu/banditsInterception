#!/usr/bin/env python3 

# Importing the necessary modules 
from flask import Blueprint
from .login.loginRoute import login 
from .register.registerRoute import register

# Getting the users blueprint route 
auth = Blueprint("auth", __name__)

# Register the users blueprint 
auth.register_blueprint(login, url_prefix="/login")
auth.register_blueprint(register, url_prefix="/register")