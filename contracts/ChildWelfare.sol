// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract ChildWelfare {
    address public admin;
    mapping(address => bool) public ngo;
    mapping(address => bool) public government;
    mapping(address => bool) public healthcare;
    mapping(address => bool) public auditor;

    struct Case {
        uint id;
        string status;
        string dataHash;
    }

    uint public caseCount = 0;
    mapping(uint => Case) public cases;

    constructor() {
        admin = msg.sender;
    }

    modifier onlyAdmin() { require(msg.sender == admin, "Not admin"); _; }
    modifier onlyNGO() { require(ngo[msg.sender], "Not NGO"); _; }
    modifier onlyGovernment() { require(government[msg.sender], "Not Government"); _; }
    modifier onlyHealthcare() { require(healthcare[msg.sender], "Not Healthcare"); _; }
    modifier onlyAuditor() { require(auditor[msg.sender], "Not Auditor"); _; }

    function assignRole(string memory role, address user) public onlyAdmin {
        if(keccak256(bytes(role)) == keccak256("NGO")) ngo[user] = true;
        else if(keccak256(bytes(role)) == keccak256("GOVERNMENT")) government[user] = true;
        else if(keccak256(bytes(role)) == keccak256("HEALTHCARE")) healthcare[user] = true;
        else if(keccak256(bytes(role)) == keccak256("AUDITOR")) auditor[user] = true;
    }

    function createCase(string memory dataHash) public onlyNGO {
        caseCount++;
        cases[caseCount] = Case(caseCount, "Open", dataHash);
    }

    function validateCase(uint caseId) public onlyGovernment {
        require(cases[caseId].id != 0, "Case not exist");
        cases[caseId].status = "Validated";
    }

    function updateHealth(uint caseId, string memory healthDataHash) public onlyHealthcare {
        require(cases[caseId].id != 0, "Case not exist");
        cases[caseId].dataHash = healthDataHash;
    }

    function viewCase(uint caseId) public view onlyAuditor returns (string memory, string memory) {
        Case memory c = cases[caseId];
        return (c.status, c.dataHash);
    }
}
