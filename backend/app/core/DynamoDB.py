import os
import boto3

AWS_REGION = os.getenv(
    "AWS_REGION",
    "ap-southeast-1"
)

DYNAMODB_ENDPOINT = os.getenv(
    "DYNAMODB_ENDPOINT",
    "http://localhost:8000"
)

dynamodb = boto3.resource(
    "dynamodb",
    region_name=AWS_REGION,
    endpoint_url=DYNAMODB_ENDPOINT,
    aws_access_key_id=os.getenv(
        "AWS_ACCESS_KEY_ID", "local"
    ),
    aws_secret_access_key=os.getenv(
        "AWS_SECRET_ACCESS_KEY", "local"
    )
)

def get_table(table_name: str):
    return dynamodb.Table(table_name)
