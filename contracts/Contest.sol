// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Contest {
    enum Phase { Reg, Voting, Done }

    struct Contestant {
        uint id;
        string name;
        uint voteCount;
    }

    struct Voter {
        bool isRegistered;
        bool hasVoted;
        uint votedFor;
    }

    address public admin;
    Phase public currentPhase;

    mapping(uint => Contestant) public contestants;
    uint public contestantCount;

    mapping(address => Voter) public voters;

    event PhaseChanged(Phase newPhase);
    event VoteCast(address voter, uint contestantId);

    constructor() {
        admin = msg.sender;
        currentPhase = Phase.Reg;
    }

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin");
        _;
    }

    modifier inPhase(Phase p) {
        require(currentPhase == p, "Wrong phase");
        _;
    }

    function addContestant(string memory name) public onlyAdmin inPhase(Phase.Reg) {
        contestantCount++;
        contestants[contestantCount] = Contestant(contestantCount, name, 0);
    }

    function voterRegisteration(address voter) public onlyAdmin inPhase(Phase.Reg) {
        voters[voter].isRegistered = true;
    }

    function changePhase(Phase p) public onlyAdmin {
        require(uint(p) == uint(currentPhase) + 1, "Can only move forward");
        currentPhase = p;
        emit PhaseChanged(p);
    }

    function vote(uint contestantId) public inPhase(Phase.Voting) {
        require(voters[msg.sender].isRegistered, "Not registered");
        require(!voters[msg.sender].hasVoted, "Already voted");
        require(contestantId > 0 && contestantId <= contestantCount, "Invalid contestant");

        voters[msg.sender].hasVoted = true;
        voters[msg.sender].votedFor = contestantId;
        contestants[contestantId].voteCount++;

        emit VoteCast(msg.sender, contestantId);
    }

    function getContestant(uint id) public view returns (uint, string memory, uint) {
        Contestant memory c = contestants[id];
        return (c.id, c.name, c.voteCount);
    }
}