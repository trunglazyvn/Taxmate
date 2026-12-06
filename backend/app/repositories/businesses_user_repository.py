
from datetime import datetime, timezone

from app.repositories.base_repository import BaseRepository


class BusinessesUserRepository(BaseRepository):

    VALID_ROLES = {"OWNER", "MEMBER", "VIEWER"}

    def __init__(self):
        super().__init__(
            "Businesses_Users",
            "users_id",
            "businesses_id"
        )

    # CREATE: Them nguoi dung vao ho kinh doanh
    def add_member(self, users_id, businesses_id, role="MEMBER"):

        if role not in self.VALID_ROLES:
            raise ValueError("Role khong hop le")

        item = {
            "users_id": users_id,
            "businesses_id": businesses_id,
            "role": role,
            "joined_at": datetime.now(timezone.utc).isoformat()
        }

        return self.create(item)

    # READ: Kiem tra thanh vien
    def get_membership(self, users_id, businesses_id):

        return self.get({
            "users_id": users_id,
            "businesses_id": businesses_id
        })

    # READ: Lay danh sach ho kinh doanh cua user
    def list_businesses_by_user(self, users_id):

        return self.query(users_id)

    # UPDATE: Thay doi role
    def update_role(self, users_id, businesses_id, new_role):

        if new_role not in self.VALID_ROLES:
            raise ValueError("Role khong hop le")

        return self.update(
            {
                "users_id": users_id,
                "businesses_id": businesses_id
            },
            {"role": new_role}
        )

    # DELETE: Xoa thanh vien khoi ho kinh doanh
    def remove_member(self, users_id, businesses_id):

        membership = self.get_membership(
            users_id, businesses_id
        )

        if not membership:
            return False

        if membership["role"] == "OWNER":
            raise ValueError(
                "Khong the xoa OWNER. Can chuyen quyen so huu truoc."
            )

        return self.delete({
            "users_id": users_id,
            "businesses_id": businesses_id
        })

    # CHECK: Kiem tra quyen truy cap
    def has_access(self, users_id, businesses_id):

        return self.get_membership(
            users_id, businesses_id
        ) is not None
