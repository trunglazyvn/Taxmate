
from app.repositories.businesses_repository import BusinessesRepository


repo = BusinessesRepository()

# CREATE
business = repo.create_businesses(
    business_name="Ho kinh doanh ABC",
    tax_code="0123456789",
    owner_name="Nguyen Van A",
    address="Ha Noi",
    businesses_type="RETAIL",
    annual_revenue=800000000
)

business_id = business["businesses_id"]

print("CREATE:", business)

# READ
print("READ:", repo.get_businesses(business_id))

# UPDATE
updated = repo.update_businesses(
    business_id,
    {"annual_revenue": 950000000}
)

print("UPDATE:", updated)

# DELETE
print("DELETE:", repo.delete_businesses(business_id))

# CHECK
print("CHECK:", repo.get_businesses(business_id))
