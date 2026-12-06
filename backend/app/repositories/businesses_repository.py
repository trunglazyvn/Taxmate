from datetime import datetime, timezone
from uuid import uuid4
from app.repositories.base_repository import BaseRepository

class BusinessesRepository(BaseRepository):
    
    def __init__(self):
        super().__init__("Businesses", "businesses_id")
        
        
    def create_businesses(
        self,
        business_name,
        tax_code,
        owner_name,
        address,
        businesses_type,
        annual_revenue=0
    ):
        item = {
            "businesses_id": str(uuid4()),
            "business_name": business_name,
            "tax_code": tax_code,
            "owner_name": owner_name,
            "address": address,
            "businesses_type": businesses_type,
            "annual_revenue": annual_revenue,
            "created-at": datetime.now(timezone.utc).isoformat()
        }
        return self.create(item)
    
    def get_businesses(self, businesses_id):
        return self.get({
            "businesses_id": businesses_id
        })
        
    def update_businesses(self, businesses_id, data):
        return self.update(
            {"businesses_id": businesses_id},
            data
        )
    
    def delete_businesses(self, businesses_id):
        return self.delete({
            "businesses_id": businesses_id
        })