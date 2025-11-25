from mongodb_operations import MongoDBManager

mdb = MongoDBManager()

# class MyDBManager(MongoDBManager):
#     def __init__(self):
#         super().__init__()
#     def get_chat(self, email):
#         pass

print(mdb.get_chats_by_email("ai.test.musab@test.com"))