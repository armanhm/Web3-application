// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title SocialPlatform
 * @dev Smart contract for a decentralized social media platform.
 * Stores content hashes on-chain and emits events for indexing.
 */
contract SocialPlatform is Ownable {
    struct Post {
        uint256 id;
        address author;
        string contentHash; // IPFS CID
        uint256 timestamp;
        bool isDeleted;
    }

    uint256 private _postIds;
    mapping(uint256 => Post) public posts;

    event PostCreated(uint256 indexed postId, address indexed author, string contentHash, uint256 timestamp);
    event PostUpdated(uint256 indexed postId, string newContentHash, uint256 timestamp);
    event PostDeleted(uint256 indexed postId);

    constructor() Ownable(msg.sender) {}

    /**
     * @dev Create a new post
     * @param _contentHash The IPFS CID of the post content
     */
    function createPost(string memory _contentHash) external {
        _postIds++;
        uint256 newPostId = _postIds;

        posts[newPostId] = Post({
            id: newPostId,
            author: msg.sender,
            contentHash: _contentHash,
            timestamp: block.timestamp,
            isDeleted: false
        });

        emit PostCreated(newPostId, msg.sender, _contentHash, block.timestamp);
    }

    /**
     * @dev Update an existing post. Only the author can update.
     * @param _postId The ID of the post to update
     * @param _newContentHash The new IPFS CID
     */
    function updatePost(uint256 _postId, string memory _newContentHash) external {
        Post storage post = posts[_postId];
        require(post.author == msg.sender, "Not the author");
        require(!post.isDeleted, "Post is deleted");

        post.contentHash = _newContentHash;
        emit PostUpdated(_postId, _newContentHash, block.timestamp);
    }

    /**
     * @dev Delete a post (soft delete). Only the author or owner can delete.
     * @param _postId The ID of the post to delete
     */
    function deletePost(uint256 _postId) external {
        Post storage post = posts[_postId];
        require(post.author == msg.sender || msg.sender == owner(), "Not authorized");
        require(!post.isDeleted, "Post already deleted");

        post.isDeleted = true;
        emit PostDeleted(_postId);
    }

    /**
     * @dev Get total number of posts created
     */
    function getTotalPosts() external view returns (uint256) {
        return _postIds;
    }
}
