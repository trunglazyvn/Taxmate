from datetime import datetime, timezone
from uuid import uuid4
from backend.app.repositories.base_repository import BaseRepository

class UserRepository(BaseRepository):
    def __init__(self):
        super().__init__("Users", "users_id")
        
    def create_user(self, full_name, email, phone, users_id = None):
        item = {
            "users_id": users_id or str(uuid4()),
            "full_name": full_name,
            "email": email,
            "phone": phone,
            "created_at": datetime.now(timezone.utc).isoformat()
        }
        
        return self.create(item)
    
    def read_user(self, users_id):
        return self.get({
            "users_id": users_id
        })
        
    def update_user(self, users_id, data):
        return self.update(
            {"users_id": users_id},
            data
        )
        
    def delete_user(self, users_id):
        return self.delete({
            "users_id":users_id
        })
    
    