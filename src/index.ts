import {ethers} from "ethers";

async function getEth(){
	//@ts-ignore
	const eth  = window.ethereum;
	if (!eth) {
		throw new Error("need metamask tho");
	}
	return eth;
}
async function hasAccounts() {
	const eth = await getEth();
	const accounts = await eth.request({method: "eth_accounts"}) as string[];

	return accounts && accounts.length;

}

async function ethRquestAccounts() {
	const eth = await getEth();
	const accounts = await eth.request({method: "eth_accounts"}) as string[];

	return accounts && accounts.length;

}
