import { useState, useEffect } from "react";
import Web3 from "web3";
import Voting from "./../abis/Voting.json";

const VoterList = () => {
  const [voters, setVoters] = useState([]);
  //eslint-disable-next-line
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);

  useEffect(() => {
    async function loadWeb3() {
      if (window.ethereum) {
        window.web3 = new Web3(window.ethereum);
        await window.ethereum.enable();
      } else if (window.web3) {
        window.web3 = new Web3(window.web3.currentProvider);
      } else {
        window.alert(
          "Non-Ethereum browser detected. You should consider trying MetaMask!"
        );
      }
    }

    async function loadBlockchainData() {
      const web3 = window.web3;
      const accounts = await web3.eth.getAccounts();
      setAccount(accounts[0]);
      const networkId = await web3.eth.net.getId();
      const networkData = Voting.networks[networkId];
      if (networkData) {
        const votingContract = new web3.eth.Contract(
          Voting.abi,
          networkData.address
        );
        setContract(votingContract);
      } else {
        window.alert("Voting contract not deployed to detected network.");
      }
    }

    loadWeb3();
    loadBlockchainData();
  }, []);

  useEffect(() => {
    if (contract) {
      async function getAllVoters() {
        try {
          const voterAddresses = await contract.methods.getAllVoters().call();
          const voters = await Promise.all(
            voterAddresses.map(async (address) => {
              const voterData = await contract.methods.getVoter(address).call();
              return {
                address,
                name: voterData[0],
                paCandidate: voterData[1],
                naCandidate: voterData[2],
              };
            })
          );
          setVoters(voters); // Update state with the voters' data
        } catch (error) {
          console.error("Error Fetching Voters", error);
        }
      }

      getAllVoters();
    }
  }, [contract]);

  return (
    <div>
      <h1>Voters List</h1>
      <ul>
        {voters.map((voter, index) => (
          <li key={index}>
            <p>Address: {voter.address}</p>
            <p>Name: {voter.name}</p>
            <p>PA Candidate: {voter.paCandidate}</p>
            <p>NA Candidate: {voter.naCandidate}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default VoterList;
