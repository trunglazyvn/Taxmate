
from uuid import uuid4

from app.repositories.businesses_user_repository import (
    BusinessesUserRepository
)

from app.services.businesses_access_service import (
    BusinessesAccessService
)


# KHOI TAO
repo = BusinessesUserRepository()
access = BusinessesAccessService()


# TAO ID KIEM THU RIENG
business_id = "TEST-" + str(uuid4())

owner_id = "OWNER-" + str(uuid4())
member_id = "MEMBER-" + str(uuid4())
viewer_id = "VIEWER-" + str(uuid4())


# 1. CREATE: THEM THANH VIEN
print("1. CREATE")

repo.add_member(owner_id, business_id, "OWNER")
repo.add_member(member_id, business_id, "MEMBER")
repo.add_member(viewer_id, business_id, "VIEWER")

print("Da tao 3 thanh vien thanh cong!")


# 2. READ: LAY THONG TIN THANH VIEN
print("\n2. READ")

print("OWNER:", repo.get_membership(owner_id, business_id))
print("MEMBER:", repo.get_membership(member_id, business_id))
print("VIEWER:", repo.get_membership(viewer_id, business_id))


# 3. QUERY: LAY DANH SACH HO KINH DOANH CUA USER
print("\n3. QUERY")

print(
    "Danh sach cua OWNER:",
    repo.list_businesses_by_user(owner_id)
)


# 4. CHECK PERMISSION: KIEM TRA QUYEN
print("\n4. CHECK PERMISSION")

print(
    "OWNER DELETE:",
    access.check_permission(
        owner_id, business_id, "delete"
    )
)

print(
    "MEMBER CREATE:",
    access.check_permission(
        member_id, business_id, "create"
    )
)

print(
    "MEMBER DELETE:",
    access.check_permission(
        member_id, business_id, "delete"
    )
)

print(
    "VIEWER VIEW:",
    access.check_permission(
        viewer_id, business_id, "view"
    )
)

print(
    "VIEWER CREATE:",
    access.check_permission(
        viewer_id, business_id, "create"
    )
)


# 5. ADD MEMBER: OWNER THEM THANH VIEN MOI
print("\n5. ADD MEMBER")

new_user_id = "NEW-" + str(uuid4())

access.add_member(
    actor_id=owner_id,
    new_user_id=new_user_id,
    businesses_id=business_id,
    role="MEMBER"
)

print(
    "Thanh vien moi:",
    repo.get_membership(new_user_id, business_id)
)


# 6. TEST: MEMBER KHONG DUOC XOA DU LIEU
print("\n6. TEST MEMBER DELETE")

try:
    access.require_permission(
        member_id,
        business_id,
        "delete"
    )

    print("ERROR: MEMBER KHONG DUOC PHEP XOA")

except PermissionError as e:
    print("TU CHOI TRUY CAP:", e)


# 7. UPDATE ROLE: DOI MEMBER THANH VIEWER
print("\n7. UPDATE ROLE")

access.change_role(
    actor_id=owner_id,
    target_user_id=member_id,
    businesses_id=business_id,
    new_role="VIEWER"
)

print(
    "Role moi cua MEMBER:",
    repo.get_membership(member_id, business_id)
)


# 8. DELETE: OWNER XOA THANH VIEN
print("\n8. DELETE MEMBER")

result = access.remove_member(
    actor_id=owner_id,
    target_user_id=new_user_id,
    businesses_id=business_id
)

print("Xoa thanh cong:", result)


# 9. TEST: KHONG DUOC XOA OWNER
print("\n9. TEST DELETE OWNER")

try:
    access.remove_member(
        actor_id=owner_id,
        target_user_id=owner_id,
        businesses_id=business_id
    )

    print("ERROR: KHONG DUOC PHEP XOA OWNER")

except PermissionError as e:
    print("TU CHOI:", e)


# 10. TEST: VIEWER KHONG DUOC THEM THANH VIEN
print("\n10. TEST VIEWER ADD MEMBER")

try:
    access.add_member(
        actor_id=viewer_id,
        new_user_id="ANOTHER-" + str(uuid4()),
        businesses_id=business_id,
        role="MEMBER"
    )

    print("ERROR: VIEWER KHONG DUOC THEM THANH VIEN")

except PermissionError as e:
    print("TU CHOI:", e)



