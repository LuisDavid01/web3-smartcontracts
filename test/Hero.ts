import "@nomiclabs/hardhat-ethers";
import { ethers } from "hardhat";
import { expect } from "chai";

describe("Hero", function() {

	async function createHero() {
		const Hero = await ethers.getContractFactory("TestHero");
		const hero = await Hero.deploy();
		await hero.deployed();

		return hero;
	}
	let hero;

	before(async function() {
		hero = await createHero()
	})

	it("Should be a 0 hero array", async function() {
		expect(await hero.getHeroes()).to.deep.equal([]);
	})

	it("Should create  a  hero", async function() {
		// 1. setup
		// 2. deploy
		// 3. call test function
		const hero = await createHero()


		await hero.setRandom(69);
		await hero.createHero(0, {
			value: ethers.utils.parseEther("0.05")
		})
		const h = (await hero.getHeroes())[0];


		expect(await hero.getMagic(h)).to.equal(16);
		expect(await hero.getHealth(h)).to.equal(2);



	})


	it("Should failed to create hero because payment", async function() {
		// 1. setup
		// 2. deploy
		// 3. call test function
		let e: Error;
		try {
			await hero.createHero(0, {
				value: ethers.utils.parseEther("0.04")
			})
		} catch (err) {
			e = err as Error;

		}

		expect(e.message.includes("pls send more money")).to.equal(true);

	})

})
