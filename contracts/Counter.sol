// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;
import "hardhat/console.sol";

contract Counter {
    uint counter;

	event CounterInc(uint counter);

    function count() public {
        counter++;
        console.log("counter  is  now", counter);
		emit CounterInc(counter);
    }

    function getCounter() public view returns (uint) {
        return counter;
    }
}
