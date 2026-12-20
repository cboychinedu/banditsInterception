#!/usr/bin/env python3 

# Creating a class to handle the login database 
class LoginDatabase: 
    # Creating a method to get the data for the login data 
    def getUserDataForLogin(self, email): 
        # Creating the sql statement 
        sqlStatement = """
            SELECT id, firstname, lastname, email, password FROM banditApp WHERE email = %s; 
        """

        # Using try catch block to make the connection to the database 
        try: 
            # Checking if the database is connected 
            if self.cursor: 
                # Execute the sql statement 
                self.cursor.execute(sqlStatement, (email,))

                # Fetch just one data 
                userData = self.cursor.fetchone()

                # Checking if the user data is not empty
                if (userData): 
                    # If the user data is not empty, execute the block of code below 
                    responseData = {
                        "status": "success", 
                        "exists": True, 
                        "message": "User data found.", 
                        "userData": userData
                    }

                    # Returning the user data 
                    return responseData
                
                # Else if the user data is empty, execute the block of code below 
                else: 
                    # Build the response data 
                    responseData = {
                        "status": "error", 
                        "exist": False, 
                        "message": "User data not found.", 
                        "userData": []
                    }

                    # Returning the responseData object 
                    return responseData; 

            # Else if there is no connection 
            else: 
                # Building the response data object 
                responseData = {
                    "status": "error", 
                    "message": "Database not connected.", 
                    "exist": False, 
                    "userData": []
                }

                # Returning the response data  
                return responseData; 

        # On error generated, display the error message 
        except Exception as error: 
            # Rollback the changes 
            if self.conn: 
                self.conn.rollback() 

            # Creating the response data 
            responseData = {
                "status": "error", 
                "message": str(error), 
                "exist": False, 
                "userData": []
            }

            # Sending the responseData to the route 
            return responseData