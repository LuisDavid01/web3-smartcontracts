import "@nomiclabs/hardhat-ethers";
import { ethers } from "hardhat";


async function deploy(name, ...args) {
	const Fallback = await ethers.getContractFactory(name);
	const fallback = await Fallback.deploy(...args);
	await fallback.deployed();

	return fallback;
}

async function fallback() {
	const a = await deploy("A");
	const b = await deploy("B", a.address);

	console.log("a  ", await a.getA());
	console.log("b ", await b.getB());
	console.log("----------mutaing the thing--")
	await a.setA(42);
	console.log("a  ", await a.getA());
	console.log("b ", await b.getB());
	console.log("-----------------------------")

	await b.setB(69420);
	console.log("a  ", await a.getA());
	console.log("b ", await b.getB());
	console.log("-----------------------------")
}
fallback();
