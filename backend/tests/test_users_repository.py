from app.repositories.users_repository import UserRepository

repo = UserRepository()




result = repo.read_user( "user1")

print("Read: ", result)

delete = repo.delete_user(
    users_id="user1"
)

print("Delete: ", delete)