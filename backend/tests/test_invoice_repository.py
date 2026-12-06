from uuid import uuid4
from app.repositories.invoice_repository import InvoiceRepository

repo = InvoiceRepository()

business_id = "TEST-" + str(uuid4())

# CREATE
invoice = repo.create_invoice(
    businesses_id=business_id,
    document_id="DOC001",
    invoice_number="000001",
    invoice_type="SALE",
    seller_name="Ho kinh doanh ABC",
    buyer_name="Nguyen Van A",
    invoice_date="2026-12-05",
    subtotal=1000000,
    vat_amount=100000,
    total_amount=1100000,
    items=[
        {
            "product_name": "San pham A",
            "quantity": 2,
            "unit_price": 500000,
            "amount": 1000000
        }
    ],
    verification_status="PENDING"
)

invoice_id = invoice["invoice_id"]

print("CREATE:", invoice)

# READ
print("READ:", repo.get_invoice(
    business_id, invoice_id
))

# UPDATE
updated = repo.update_invoice(
    business_id,
    invoice_id,
    {"verification_status": "VERIFIED"}
)

print("UPDATE:", updated)

# QUERY
print("LIST:", repo.list_invoices(business_id))

# DELETE
print("DELETE:", repo.delete_invoice(
    business_id, invoice_id
))

# CHECK
print("CHECK:", repo.get_invoice(
    business_id, invoice_id
))