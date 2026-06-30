import logging
import os

from bson import ObjectId
from pymongo import MongoClient
from rest_framework import status
from rest_framework.response import Response
from rest_framework.views import APIView

logger = logging.getLogger(__name__)

_MONGO_URI = "mongodb://{}:{}".format(
    os.environ["MONGO_HOST"], os.environ["MONGO_PORT"]
)


def _get_collection():
    """
    Return the todos collection.
    MongoClient is lazy — it does not actually connect until the first
    operation, so creating it at call-time avoids start-up race conditions
    where the api container resolves 'mongo' before mongod is ready.
    """
    client = MongoClient(_MONGO_URI)
    return client["test_db"]["todos"]


def _serialize_todo(doc: dict) -> dict:
    """Convert a MongoDB document to a JSON-serialisable dict."""
    return {
        "id": str(doc["_id"]),
        "description": doc.get("description", ""),
    }


class TodoListView(APIView):
    """
    GET  /todos/  — Return all todo items.
    POST /todos/  — Create a new todo item.
    """

    def get(self, request):
        try:
            collection = _get_collection()
            todos = [_serialize_todo(doc) for doc in collection.find()]
            return Response(todos, status=status.HTTP_200_OK)
        except Exception:
            logger.exception("Failed to fetch todos")
            return Response(
                {"error": "Failed to fetch todos."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

    def post(self, request):
        description = (request.data.get("description") or "").strip()

        if not description:
            return Response(
                {"error": "description is required and must not be blank."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            collection = _get_collection()
            result = collection.insert_one({"description": description})
            created = collection.find_one({"_id": result.inserted_id})
            return Response(
                _serialize_todo(created), status=status.HTTP_201_CREATED
            )
        except Exception:
            logger.exception("Failed to create todo")
            return Response(
                {"error": "Failed to create todo."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )
