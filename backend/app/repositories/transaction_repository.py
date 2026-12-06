from uuid import uuid4
from app.repositories.base_repository import BaseRepository

class TransactionRepository(BaseRepository):
    def __init__(self):
        super().__init__(
            "Transactions",
            "businesses_id",
            "transaction_id"
        )
        
    def create_transaction(
        self, 
        businesses_id,
        transaction_type,
        category,
        amount,
        transaction_date,
        source="MANUAL",
        status="PENDING"):
        
            item = {
                "businesses_id": businesses_id,
            "transaction_id": str(uuid4()),
            "transaction_type": transaction_type,
            "category": category,
            "amount": amount,
            "transaction_date": transaction_date,
            "source": source,
            "status": status
            }
        
            return self.create(item)
    
    def get_transaction(self, businesses_id, transaction_id):
        return self.get({
            "businesses_id": businesses_id,
            "transaction_id": transaction_id
        })
        
    def list_transactions(self, businesses_id):
        return self.query(businesses_id)
    
    def update_transaction(
        self, businesses_id, transaction_id, data
    ):

        return self.update(
            {
                "businesses_id": businesses_id,
                "transaction_id": transaction_id
            },
            data
        )

    def delete_transaction(
        self, businesses_id, transaction_id
    ):

        return self.delete({
            "businesses_id": businesses_id,
            "transaction_id": transaction_id
        })