// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract VotingSystem {
    struct Voter {
        string name;
        string paCandidate;
        string naCandidate;
    }

    address[] public voterAddresses; // Array to store voter addresses
    mapping(address => Voter) public voters;
    mapping(address => bool) public hasVoted;

    event VoteCast(
        address voter,
        string name,
        string paCandidate,
        string naCandidate
    );

    function castVote(
        string memory _name,
        string memory _paCandidate,
        string memory _naCandidate
    ) public {
        require(!hasVoted[msg.sender], "You have already voted");

        voters[msg.sender] = Voter({
            name: _name,
            paCandidate: _paCandidate,
            naCandidate: _naCandidate
        });

        voterAddresses.push(msg.sender); // Store voter address
        hasVoted[msg.sender] = true;

        emit VoteCast(msg.sender, _name, _paCandidate, _naCandidate);
    }

    function getVoter(
        address _voter
    ) public view returns (string memory, string memory, string memory) {
        require(hasVoted[_voter], "This voter has not voted yet");
        Voter memory voter = voters[_voter];
        return (voter.name, voter.paCandidate, voter.naCandidate);
    }

    function getAllVoters() public view returns (address[] memory) {
        return voterAddresses;
    }
}
