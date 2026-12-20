#!/usr/bin/env python3 

# Importing the necessary modules 
import os 
import logging 
from flask_cors import CORS
from datetime import timedelta
from dotenv import load_dotenv, find_dotenv
from socketModule.socketModule import socketio
from middleware.rateLimiter.rateLimiter import limiter
from logFormatter.logFormatter import YellowConsoleFormatter
from flask import Flask, url_for, session, request, redirect, jsonify 

# Loading the environment variables 
load_dotenv(find_dotenv(), verbose=True)

# Importing the necessary routes 
from routes.users.usersRoute import users 

# Creating the flask application 
app = Flask(__name__, static_folder=None, template_folder=None)
app.url_map.strict_slashes = False 
app.config["TEMPLATES_AUTO_RELOAD"] = True 
app.config['SEND_FILE_MAX_AGE_DEFAULT'] = 0
app.secret_key = os.getenv("secretKey")
app.permanent_session_lifetime = timedelta(days=10)

# Enable CORS configuration 
CORS(app)

# Allowing cross origin for the socketio instance 
socketio.init_app(app, cors_allowed_origins="*")

# Set up the path to the logs directory and file 
logsDir = os.path.join("logs")
logFilePath = os.path.join(logsDir, "requests.log")
os.makedirs(logsDir, exist_ok=True) 

# Set up logging to both file and console
logger = logging.getLogger()
logger.setLevel(logging.DEBUG)
logging.getLogger('pymongo').setLevel(logging.WARNING)

# Clear existing handlers to prevent duplicate messages
if logger.hasHandlers():
    logger.handlers.clear()

# File handler for loggin 
fileHandler = logging.FileHandler(logFilePath)
fileHandler.setLevel(logging.DEBUG)
fileFormatter = logging.Formatter(
    "%(asctime)s - %(levelname)s - %(message)s", datefmt="%Y-%m-%d %H:%M:%S"
)

# Set the file handler format
fileHandler.setFormatter(fileFormatter)

# Console handler
consoleHandler = logging.StreamHandler()
consoleHandler.setLevel(logging.DEBUG)

# Apply the yellow formatter to the console handler 
consoleHandler.setFormatter(YellowConsoleFormatter())

# Add handlers to the logger
logger.addHandler(fileHandler)
logger.addHandler(consoleHandler)

# 404 ERROR HANDLER 
@app.errorhandler(404)
def page_not_found(e):
    # Log the invalid access attempt
    logger.warning(f"404 Error: User tried to access {request.path}")
    
    # Returning the error message as a JSON object 
    return jsonify({
        "status": "error",
        "statusCode": 404,
        "message": "The requested resource/route was not found on this server.",
        "requested_path": request.path
    }), 404

# Middleware to log every request
@app.before_request
def logRequestInfo():
    logger.info(f"Request: {request.method} {request.path} - IP: {request.remote_addr}")

@app.before_request
def clear_trailing():
    rp = request.path 
    if rp != '/' and rp.endswith('/'):
        return redirect(rp[:-1])

# Adding the session configurations
@app.before_request
def make_session_permanent():
    # Setting the server message
    session.permanent = True
    app.permanent_session_lifetime = timedelta(hours=45)


# Creating a function called dated url for tracking the changes made
def dated_url_for(endpoint, **values):
    if endpoint == 'static':
        filename = values.get('filename', None)
        if filename:
            file_path = os.path.join(app.root_path,
                                 endpoint, filename)
            values['q'] = int(os.stat(file_path).st_mtime)
    return url_for(endpoint, **values)

# Adding functions for updating the web application on reload
@app.context_processor
def override_url_for():
    return dict(url_for=dated_url_for) 

# Return an error message if the limit is exceeded 
@app.errorhandler(429)
def rateLimitHandler(error): 
    # Building the error message 
    errorMessage = {
        "status": "error",
        "message": "Rate limit exceeded.", 
        "statusCode": 429
    }

    # Sending the error message 
    return jsonify(errorMessage), 429; 

# Initialize the limiter with the app 
limiter.init_app(app)

# Registering the blueprint for normal users 
app.register_blueprint(users, url_prefix="/")

# Running the backend server 
if __name__ == "__main__": 
    # app.run(host="0.0.0.0", port=3001, debug=True)
    socketio.run(app, host="0.0.0.0", port=3001, debug=True)
