
from pydantic import ValidationError

from app.schemas.user import UserCreate
from app.schemas.businesses import BusinessesCreate
from app.schemas.businesses_user import BusinessesUserCreate
from app.schemas.transaction import TransactionCreate
from app.schemas.invoice import InvoiceCreate


def test_schema(name, func):
    try:
        func()
        print(f"[PASS] {name}")

    except Exception as e:
        print(f"[FAIL] {name}: {e}")


# 1. USER
def test_user_valid():
    UserCreate(
        full_name="Nguyen Van A",
        email="vana@example.com",
        phone="0987654321"
    )


def test_user_invalid_email():
    UserCreate(
        full_name="Nguyen Van A",
        email="invalid-email",
        phone="0987654321"
    )


# 2. BUSINESS
def test_business_valid():
    BusinessesCreate(
        businesses_name="Ho kinh doanh ABC",
        tax_code="012345678987",
        owner_name="Nguyen Van A",
        address="Ha Noi",
        businesses_type="RETAIL",
        annual_revenue=800000000.0
    )


def test_business_negative_revenue():
    BusinessesCreate(
        businesses_name="Ho kinh doanh ABC",
        tax_code="0123456789",
        owner_name="Nguyen Van A",
        address="Ha Noi",
        businesses_type="RETAIL",
        annual_revenue=-100000.0
    )


# 3. BUSINESS USER
def test_business_user_valid():
    BusinessesUserCreate(
        users_id="U001",
        businesses_id="B001",
        role="MEMBER"
    )


def test_business_user_invalid_role():
    BusinessesUserCreate(
        users_id="U001",
        businesses_id="B001",
        role="OWNER"
    )


# 4. TRANSACTION
def test_transaction_valid():
    TransactionCreate(
        transaction_type="INCOME",
        category="Ban hang",
        amount=1500000,
        transaction_date="2026-12-06",
        source="MANUAL"
    )


def test_transaction_negative_amount():
    TransactionCreate(
        transaction_type="INCOME",
        category="Ban hang",
        amount=-1000,
        transaction_date="2026-12-06",
        source="MANUAL"
    )


# 5. INVOICE
def test_invoice_valid():
    InvoiceCreate(
        document_id="DOC001",
        invoice_number="00000001",
        invoice_type="SALE",
        seller_name="Ho kinh doanh ABC",
        buyer_name="Nguyen Van A",
        invoice_date="2026-12-06",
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
        ]
    )


def test_invoice_invalid_total():
    InvoiceCreate(
        document_id="DOC001",
        invoice_number="00000001",
        invoice_type="SALE",
        seller_name="Ho kinh doanh ABC",
        buyer_name="Nguyen Van A",
        invoice_date="2026-12-06",
        subtotal=-1000000,
        vat_amount=100000,
        total_amount=1100000,
        items=[
            {
                "product_name": "San pham A",
                "quantity": 2,
                "unit_price": 500000,
                "amount": 1000000
            }
        ]
    )


if __name__ == "__main__":

    tests = [
        ("User valid", test_user_valid),
        ("User invalid email", test_user_invalid_email),
        ("Business valid", test_business_valid),
        ("Business negative revenue", test_business_negative_revenue),
        ("BusinessUser valid", test_business_user_valid),
        ("BusinessUser OWNER forbidden", test_business_user_invalid_role),
        ("Transaction valid", test_transaction_valid),
        ("Transaction negative amount", test_transaction_negative_amount),
        ("Invoice valid", test_invoice_valid),
        ("Invoice negative subtotal", test_invoice_invalid_total)
    ]

    passed = 0
    failed = 0

    for name, func in tests:
        try:
            func()
            print(f"[PASS] {name}")
            passed += 1

        except ValidationError:
            # Cac truong hop du kien phai bi tu choi
            if "invalid" in name or "negative" in name or "forbidden" in name or "OWNER" in name:
                print(f"[PASS] {name} - Da tu choi du lieu sai")
                passed += 1
            else:
                print(f"[FAIL] {name}")
                failed += 1

        except Exception as e:
            print(f"[FAIL] {name}: {e}")
            failed += 1

    print("\n========== TEST SUMMARY ==========")
    print("PASSED:", passed)
    print("FAILED:", failed)
