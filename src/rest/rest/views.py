from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
import json, logging, os
from pymongo import MongoClient

mongo_uri = 'mongodb://' + os.environ["MONGO_HOST"] + ':' + os.environ["MONGO_PORT"]
db = MongoClient(mongo_uri)['test_db']

class TodoListView(APIView):

    def get(self, request):
        try:
            todos_collection = db['todos']
            todos = list(todos_collection.find())
            
            # Convert MongoDB ObjectId to string for JSON serialization
            for todo in todos:
                todo['id'] = str(todo.pop('_id'))
            
            return Response(todos, status=status.HTTP_200_OK)
        except Exception as e:
            logging.error(f"Error fetching todos: {str(e)}")
            return Response(
                {"error": "Failed to fetch todos"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )
        
    def post(self, request):
        try:
            description = request.data.get('description')
            
            # Validate description
            if not description or not description.strip():
                return Response(
                    {"error": "Description is required"},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Create TODO document
            from datetime import datetime
            todo_doc = {
                'description': description.strip(),
                'created_at': datetime.utcnow().isoformat()
            }
            
            # Insert into MongoDB
            todos_collection = db['todos']
            result = todos_collection.insert_one(todo_doc)
            
            # Return created TODO with id
            todo_doc['id'] = str(result.inserted_id)
            todo_doc.pop('_id', None)
            
            return Response(todo_doc, status=status.HTTP_201_CREATED)
        except Exception as e:
            logging.error(f"Error creating todo: {str(e)}")
            return Response(
                {"error": "Failed to create todo"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

