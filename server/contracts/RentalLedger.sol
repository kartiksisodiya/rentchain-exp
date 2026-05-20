// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

contract RentalLedger {
    address public admin;
    event PaymentRecorded(bytes32 indexed bookingId, address tenant, address landlord, uint256 amountPaise, uint256 timestamp, string paymentRef);
    event DisputeRaised(bytes32 indexed bookingId, address raisedBy, string reason, uint256 timestamp);
    event ResolutionRecorded(bytes32 indexed bookingId, address admin, string resolutionJson, uint256 timestamp);

    constructor(address _admin) {
        admin = _admin;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "only admin");
        _;
    }

    function recordPayment(bytes32 bookingId, address tenant, address landlord, uint256 amountPaise, string calldata paymentRef) external {
        emit PaymentRecorded(bookingId, tenant, landlord, amountPaise, block.timestamp, paymentRef);
    }

    function raiseDispute(bytes32 bookingId, string calldata reason) external {
        emit DisputeRaised(bookingId, msg.sender, reason, block.timestamp);
    }

    function recordResolution(bytes32 bookingId, string calldata resolutionJson) external onlyAdmin {
        emit ResolutionRecorded(bookingId, msg.sender, resolutionJson, block.timestamp);
    }

    function changeAdmin(address newAdmin) external onlyAdmin {
        admin = newAdmin;
    }
}
