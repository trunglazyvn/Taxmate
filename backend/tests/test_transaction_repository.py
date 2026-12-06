
from uuid import uuid4
from app.repositories.transaction_repository import (
    TransactionRepository
)


repo = TransactionRepository()

business_id = "TEST-" + str(uuid4())

# CREATE
transaction = repo.create_transaction(
    businesses_id=business_id,
    transaction_type="INCOME",
    category="Ban hang",
    amount=1500000,
    transaction_date="2026-12-05",
    source="MANUAL",
    status="PENDING"
)

transaction_id = transaction["transaction_id"]

print("CREATE:", transaction)

# READ
print("READ:", repo.get_transaction(
    business_id, transaction_id
))

# UPDATE
updated = repo.update_transaction(
    business_id,
    transaction_id,
    {
        "amount": 2000000,
        "status": "CONFIRMED"
    }
)

print("UPDATE:", updated)

# QUERY
print("LIST:", repo.list_transactions(business_id))

# DELETE
print("DELETE:", repo.delete_transaction(
    business_id, transaction_id
))

# CHECK
print("CHECK:", repo.get_transaction(
    business_id, transaction_id
))
