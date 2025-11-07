pragma solidity ^0.8.0;

import "hardhat/console.sol";
interface IFallback {
	function count() external;
}
contract Fallback {
	function foo() internal pure {
		console.log("foo");
	}

	fallback() external  payable{
		foo();
		console.log("fallback");
		revert("We should not be here");
	}
}
