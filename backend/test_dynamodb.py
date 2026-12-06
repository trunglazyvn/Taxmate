
from app.core.DynamoDB import dynamodb

def test_connection():
    try:
        tables = dynamodb.meta.client.list_tables()

        print("KET NOI DYNAMODB THANH CONG!")
        print("Danh sach bang:")

        for table in tables["TableNames"]:
            print("-", table)

    except Exception as e:
        print("KET NOI THAT BAI!")
        print(e)


if __name__ == "__main__":
    test_connection()
