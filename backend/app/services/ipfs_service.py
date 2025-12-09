import hashlib

class IPFSService:
    def __init__(self):
        pass

    async def upload_json(self, data: dict) -> str:
        # Mock IPFS upload - returns a hash of the content
        content = str(data).encode('utf-8')
        return hashlib.sha256(content).hexdigest()

    async def get_json(self, cid: str) -> dict:
        # Mock IPFS retrieve
        return {"content": "Mock content from IPFS"}

ipfs_service = IPFSService()
