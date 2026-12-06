from uuid import uuid4
from app.repositories.base_repository import BaseRepository

class InvoiceRepository(BaseRepository):
    def __init__(self):
        super().__init__(
            "Invoices",
            "businesses_id",
            "invoice_id"
        )
        
    def create_invoice(
        self,
        businesses_id,
        document_id,
        invoice_number,
        invoice_type,
        seller_name,
        buyer_name,
        invoice_date,
        subtotal,
        vat_amount,
        total_amount,
        items,
        verification_status="PENDING"
    ):
         item = {
            "businesses_id": businesses_id,
            "invoice_id": str(uuid4()),
            "document_id": document_id,
            "invoice_number": invoice_number,
            "invoice_type": invoice_type,
            "seller_name": seller_name,
            "buyer_name": buyer_name,
            "invoice_date": invoice_date,
            "subtotal": subtotal,
            "vat_amount": vat_amount,
            "total_amount": total_amount,
            "items": items,
            "verification_status": verification_status
        }
         
         return self.create(item)

    def get_invoice(self, businesses_id, invoice_id):
        return self.get({
            "businesses_id": businesses_id,
            "invoice_id": invoice_id
        })
        
    def list_invoices(self, businesses_id):
        return self.query(
            businesses_id
        )
        
    def update_invoice(self, businesses_id, invoice_id, data):
        return self.update(
            {
                "businesses_id": businesses_id,
                "invoice_id": invoice_id
            },
            data
        )
        
    def delete_invoice(self, businesses_id, invoice_id):
        return self.delete({
            "businesses_id": businesses_id,
            "invoice_id": invoice_id
        })