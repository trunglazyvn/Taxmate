
from app.repositories.businesses_user_repository import (
    BusinessesUserRepository
)


class BusinessesAccessService:

    PERMISSIONS = {
        "OWNER": {
            "view",
            "create",
            "update",
            "delete",
            "manage_members",
            "transfer_ownership"
        },

        "MEMBER": {
            "view",
            "create"
        },

        "VIEWER": {
            "view"
        }
    }

    def __init__(self):
        self.repository = BusinessesUserRepository()

    # KIEM TRA QUYEN
    def check_permission(
        self,
        users_id,
        businesses_id,
        action
    ):

        membership = self.repository.get_membership(
            users_id,
            businesses_id
        )

        if not membership:
            return False

        role = membership["role"]

        allowed_actions = self.PERMISSIONS.get(role, set())

        return action in allowed_actions

    # BAT BUOC PHAI CO QUYEN
    def require_permission(
        self,
        users_id,
        businesses_id,
        action
    ):

        if not self.check_permission(
            users_id,
            businesses_id,
            action
        ):
            raise PermissionError(
                "Ban khong co quyen thuc hien hanh dong nay"
            )

        return True

    # THEM THANH VIEN
    def add_member(
        self,
        actor_id,
        new_user_id,
        businesses_id,
        role="MEMBER"
    ):

        self.require_permission(
            actor_id,
            businesses_id,
            "manage_members"
        )

        if role not in {"MEMBER", "VIEWER"}:
            raise ValueError(
                "Chi OWNER moi duoc tao va cap quyen MEMBER hoac VIEWER"
            )

        return self.repository.add_member(
            new_user_id,
            businesses_id,
            role
        )

    # THAY DOI QUYEN
    def change_role(
        self,
        actor_id,
        target_user_id,
        businesses_id,
        new_role
    ):

        self.require_permission(
            actor_id,
            businesses_id,
            "manage_members"
        )

        if new_role not in {"MEMBER", "VIEWER"}:
            raise ValueError("Role khong hop le")

        target = self.repository.get_membership(
            target_user_id,
            businesses_id
        )

        if not target:
            raise ValueError("Thanh vien khong ton tai")

        if target["role"] == "OWNER":
            raise PermissionError(
                "Khong the thay doi quyen cua OWNER"
            )

        return self.repository.update_role(
            target_user_id,
            businesses_id,
            new_role
        )

    # XOA THANH VIEN
    def remove_member(
        self,
        actor_id,
        target_user_id,
        businesses_id
    ):

        self.require_permission(
            actor_id,
            businesses_id,
            "manage_members"
        )

        target = self.repository.get_membership(
            target_user_id,
            businesses_id
        )

        if not target:
            return False

        if target["role"] == "OWNER":
            raise PermissionError(
                "Khong the xoa OWNER"
            )

        return self.repository.remove_member(
            target_user_id,
            businesses_id
        )
