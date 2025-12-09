const hre = require("hardhat");

async function main() {
    const SocialPlatform = await hre.ethers.getContractFactory("SocialPlatform");
    const socialPlatform = await SocialPlatform.deploy();

    await socialPlatform.waitForDeployment();

    console.log("SocialPlatform deployed to:", await socialPlatform.getAddress());
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
