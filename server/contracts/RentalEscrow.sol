// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract RentalEscrow {
    address public tenant;
    address public landlord;
    address public admin;
    uint256 public totalDeposit;
    bool public landlordApproved;
    bool public tenantApproved;
    bool public paymentReleased;

    event Deposited(address indexed from, uint256 amount);
    event Approved(address indexed who);
    event Released(uint256 landlordAmount, uint256 tenantAmount);

    constructor(address _tenant, address _landlord) {
        tenant = _tenant;
        landlord = _landlord;
        admin = msg.sender;
    }

    // Tenant deposits funds to the contract (escrow)
    function deposit() external payable {
        require(msg.sender == tenant, "Only tenant can deposit");
        require(totalDeposit == 0, "Already deposited");
        require(msg.value > 0, "Deposit must be > 0");
        totalDeposit = msg.value;
        emit Deposited(msg.sender, msg.value);
    }

    // Either party can approve
    function approve() external {
        if (msg.sender == tenant) tenantApproved = true;
        if (msg.sender == landlord) landlordApproved = true;
        emit Approved(msg.sender);
    }

    // Once both approve, anyone can call releasePayment to split funds
    // landlordShare is percentage (0-100) of total that goes to landlord
    function releasePayment(uint256 landlordShare) external {
        require(tenantApproved && landlordApproved, "Both must approve");
        require(!paymentReleased, "Already released");
        require(landlordShare <= 100, "Invalid share percentage");

        uint256 landlordAmount = (totalDeposit * landlordShare) / 100;
        uint256 tenantAmount = totalDeposit - landlordAmount;

        // Protect from reentrancy with checks-effects-interactions done by updating state first
        paymentReleased = true;

        // Transfers
        (bool s1, ) = payable(landlord).call{value: landlordAmount}("");
        require(s1, "Landlord transfer failed");

        (bool s2, ) = payable(tenant).call{value: tenantAmount}("");
        require(s2, "Tenant transfer failed");

        emit Released(landlordAmount, tenantAmount);
    }

    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }
}
