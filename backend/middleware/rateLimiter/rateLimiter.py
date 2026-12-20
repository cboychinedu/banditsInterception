# Importing the necessary modules 
from flask_limiter import Limiter
from flask_limiter.util import get_remote_address

# Setting the limiter object 
limiter = Limiter(
    key_func=get_remote_address,
    storage_uri="memory://",
    strategy="fixed-window",
)