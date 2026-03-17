import { ethers } from "ethers";

export const contractAddress = "0xYourContractAddress";

export const abi = [
  "function claim() public",
  "function claimed(address) view returns (bool)"
];

export const getContract = (signer: any) => {
  return new ethers.Contract(contractAddress, abi, signer);
};
