const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("SocialPlatform", function () {
    let SocialPlatform;
    let socialPlatform;
    let owner;
    let addr1;
    let addr2;

    beforeEach(async function () {
        [owner, addr1, addr2] = await ethers.getSigners();
        SocialPlatform = await ethers.getContractFactory("SocialPlatform");
        socialPlatform = await SocialPlatform.deploy();
    });

    it("Should create a post", async function () {
        const contentHash = "QmTestHash";
        await expect(socialPlatform.connect(addr1).createPost(contentHash))
            .to.emit(socialPlatform, "PostCreated")
            .withArgs(1, addr1.address, contentHash, await time.latest()); // Note: time.latest() needs helper or ignore timestamp check

        const post = await socialPlatform.posts(1);
        expect(post.author).to.equal(addr1.address);
        expect(post.contentHash).to.equal(contentHash);
    });

    it("Should update a post", async function () {
        const contentHash = "QmTestHash";
        await socialPlatform.connect(addr1).createPost(contentHash);

        const newContentHash = "QmNewHash";
        await socialPlatform.connect(addr1).updatePost(1, newContentHash);

        const post = await socialPlatform.posts(1);
        expect(post.contentHash).to.equal(newContentHash);
    });

    it("Should fail if non-author updates post", async function () {
        const contentHash = "QmTestHash";
        await socialPlatform.connect(addr1).createPost(contentHash);

        const newContentHash = "QmNewHash";
        await expect(
            socialPlatform.connect(addr2).updatePost(1, newContentHash)
        ).to.be.revertedWith("Not the author");
    });
});
