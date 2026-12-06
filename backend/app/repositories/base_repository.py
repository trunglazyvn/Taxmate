from boto3.dynamodb.conditions import Key
from app.core.DynamoDB import get_table

class BaseRepository:
    
    def __init__(self, table_name, partition_key, sort_key = None):
        self.table = get_table(table_name)
        self.partition_key = partition_key
        self.sort_key = sort_key
        
    def create(self, item):
        names = {"#pk": self.partition_key}
        
        condition = "attribute_not_exists(#pk)"
        
        if self.sort_key:
            names["#sk"] = self.sort_key
            condition += " AND attribute_not_exists(#sk)"
        
        self.table.put_item(
            Item=item,
            #Kiểm tra xem đã tồn tại pk này chưa
            ConditionExpression=condition,
            ExpressionAttributeNames=names
        )
        return item
    
    def get(self, key):
        response = self.table.get_item(Key = key)
        return response.get("Item")
    
    def update(self, key, data):
        key_fields = {self.partition_key, self.sort_key}
        
        if self.sort_key:
            key_fields.add(self.sort_key)
        
        if not data:
            raise ValueError("ko co du lieu update")
        
        if key_fields.intersection(data):
            raise ValueError("ko duoc thay doi PK")
        
        update_parts = []
        names = {"#pk": self.partition_key}
        values = {}
        
        for i, (field, value) in enumerate(data.items()):
            update_parts.append(f"#f{i} = :v{i}")
            names[f"#f{i}"] = field
            values[f":v{i}"] = value
        
        condition = "attribute_exists(#pk)"
        
        if self.sort_key:
            names["#sk"] = self.sort_key
            condition += " AND attribute_exists(#sk)"
        
        response = self.table.update_item(
            Key = key,
            UpdateExpression = "SET " + ", ".join(update_parts),
            ExpressionAttributeNames=names,
            ExpressionAttributeValues=values,
            #UPDATE phải đúng với pk
            ConditionExpression=condition,
            ReturnValues="ALL_NEW"
        )
        
        return response["Attributes"]
    
    def delete(self, key):
        response = self.table.delete_item(
            Key = key,
            ReturnValues ="ALL_OLD"
        )
        
        return response.get("Attributes") is not None
    
    #Lay co cung partition_key
    def query(self, partition_value):
        params = {
            "KeyConditionExpression":
                Key(self.partition_key).eq(partition_value)
        }
        
        item = []
        
        while True:
            response = self.table.query(**params)
            item.extend(response.get("Items", []))
            
            if "LastEvaluatedKey" not in response:
                break
            
            params["ExclusiveStartKey"] = (
                response["LastEvaluatedKey"]
            )
            
        return item
