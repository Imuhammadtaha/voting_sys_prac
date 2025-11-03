import Layout from "../components/Layout/Layout";
import { useState, useEffect } from "react";
import { BsGrid3X3 } from "react-icons/bs";
import Web3 from "web3";
import Voting from "./../abis/Voting.json";
import toast from "react-hot-toast";
import { useAuth } from "../context/auth";

const VotingPage = () => {
  const paCandidates = [
    {
      party: "Pakistan Tehreek-e-Insaf",
      candidate: "Dr Yasmin Rashid",
      src: "/images/bat.png",
    },
    { party: "Jamat-e-Islami", candidate: "Ali Hassan", src: "/images/ji.png" },
    {
      party: "Jamiat ulma-e- Islam",
      candidate: "Muhammad Usman",
      src: "/images/jui.png",
    },
    {
      party: "Jamiat ulma-e- Islam Pakistan",
      candidate: "Saifullah Khan",
      src: "/images/juip.png",
    },
    { party: "Kissan Itehad", candidate: "Rehmat Khan", src: "/images/ki.png" },
    {
      party: "Khadmeen-e-Sindh",
      candidate: "Shahbaz Ahmed",
      src: "/images/ks.png",
    },
    {
      party: "First Democratic Front",
      candidate: "Nadia Tariq",
      src: "/images/fdf.png",
    },
    {
      party: "Balochistan National Party",
      candidate: "Abdullah Baloch",
      src: "/images/bpn.png",
    },
    {
      party: "Awami Workers Party",
      candidate: "Iqbal Hussain",
      src: "/images/awp.png",
    },
    {
      party: "All Pakistan Muslim League (Jinnah)",
      candidate: "Faisal Jinnah",
      src: "/images/apml.png",
    },
    {
      party: "Pasban Democratic Party",
      candidate: "Salma Asif",
      src: "/images/pdp.png",
    },
    { party: "Pak League", candidate: "Farooq Sattar", src: "/images/pl.png" },
    {
      party: "Pakistan Muslim League Noon",
      candidate: "Ahsan Iqbal",
      src: "/images/pmln.png",
    },
    {
      party: "Pakistan National Reformist Party",
      candidate: "Kashif Nadeem",
      src: "/images/pnfp.png",
    },
    {
      party: "Pakistan Peoples Party Parliamentarians",
      candidate: "Bilawal Bhutto",
      src: "/images/ppp.png",
    },

    {
      party: "Tehreek-e-Difa-e-Pakistan",
      candidate: "Feroz Khan",
      src: "/images/tdp.png",
    },
    {
      party: "Tehreek-e-Labaik Pakistan",
      candidate: "Khadim Hussain Rizvi",
      src: "/images/tlp.png",
    },
    {
      party: "Tehreek-e-Tarraqi-o-Kamal",
      candidate: "Kamran Akhtar",
      src: "/images/ttk.png",
    },
  ];
  const naCandidates = [
    {
      party: "Pakistan Tehreek-e-Insaf",
      candidate: "Imran Khan",
      src: "/images/bat.png",
    },
    { party: "Jamat-e-Islami", candidate: "Ali Hassan", src: "/images/ji.png" },
    {
      party: "Jamiat ulma-e- Islam",
      candidate: "Muhammad Usman",
      src: "/images/jui.png",
    },
    {
      party: "Jamiat ulma-e- Islam Pakistan",
      candidate: "Saifullah Khan",
      src: "/images/juip.png",
    },
    { party: "Kissan Itehad", candidate: "Rehmat Khan", src: "/images/ki.png" },
    {
      party: "Khadmeen-e-Sindh",
      candidate: "Shahbaz Ahmed",
      src: "/images/ks.png",
    },
    {
      party: "First Democratic Front",
      candidate: "Nadia Tariq",
      src: "/images/fdf.png",
    },
    {
      party: "Balochistan National Party",
      candidate: "Abdullah Baloch",
      src: "/images/bpn.png",
    },
    {
      party: "Awami Workers Party",
      candidate: "Iqbal Hussain",
      src: "/images/awp.png",
    },
    {
      party: "All Pakistan Muslim League (Jinnah)",
      candidate: "Faisal Jinnah",
      src: "/images/apml.png",
    },
    {
      party: "Pasban Democratic Party",
      candidate: "Salma Asif",
      src: "/images/pdp.png",
    },
    { party: "Pak League", candidate: "Farooq Sattar", src: "/images/pl.png" },
    {
      party: "Pakistan Muslim League Noon",
      candidate: "Ahsan Iqbal",
      src: "/images/pmln.png",
    },
    {
      party: "Pakistan National Reformist Party",
      candidate: "Kashif Nadeem",
      src: "/images/pnfp.png",
    },
    {
      party: "Pakistan Peoples Party Parliamentarians",
      candidate: "Bilawal Bhutto",
      src: "/images/ppp.png",
    },

    {
      party: "Tehreek-e-Difa-e-Pakistan",
      candidate: "Feroz Khan",
      src: "/images/tdp.png",
    },
    {
      party: "Tehreek-e-Labaik Pakistan",
      candidate: "Khadim Hussain Rizvi",
      src: "/images/tlp.png",
    },
    {
      party: "Tehreek-e-Tarraqi-o-Kamal",
      candidate: "Kamran Akhtar",
      src: "/images/ttk.png",
    },
  ];
  const [auth] = useAuth();
  const [account, setAccount] = useState("");
  const [contract, setContract] = useState(null);
  const [paCandidate, setPaCandidate] = useState(
    localStorage.getItem("Provincial Assebly Candidate") || ""
  );
  const [naCandidate, setNaCandidate] = useState(
    localStorage.getItem("National Assembly Candidate") || ""
  );
  const [hasVotedPA, setHasVotedPA] = useState(() => {
    const savedHasVotedPA = localStorage.getItem("hasVotedPA");
    return savedHasVotedPA ? JSON.parse(savedHasVotedPA) : false;
  });

  const [hasVotedNA, setHasVotedNA] = useState(() => {
    const savedHasVotedNA = localStorage.getItem("hasVotedNA");
    return savedHasVotedNA ? JSON.parse(savedHasVotedNA) : false;
  });

  const handlePaVote = (index) => {
    if (hasVotedPA) return;

    const selectedCandidate = paCandidates[index].candidate;
    setPaCandidate(selectedCandidate);
    setHasVotedPA(true);
    localStorage.setItem("Provincial Assebly Candidate", selectedCandidate);
    localStorage.setItem("hasVotedPA", JSON.stringify(true));
  };

  const handleNaVote = (index) => {
    if (hasVotedNA) return;

    const selectedCandidate = naCandidates[index].candidate;
    setNaCandidate(selectedCandidate);
    setHasVotedNA(true);
    localStorage.setItem("National Assembly Candidate", selectedCandidate);
    localStorage.setItem("hasVotedNA", JSON.stringify(true));
  };

  useEffect(() => {
    console.log("Contract: ", contract);

    if (hasVotedPA && hasVotedNA && contract) {
      (async () => {
        try {
          // Check if the user has already voted
          const hasAlreadyVoted = await contract.methods
            .hasVoted(account)
            .call();

          if (hasAlreadyVoted) {
            toast.error("You have already voted.");
            return;
          }

          await contract.methods
            .castVote(auth.user.name, paCandidate, naCandidate)
            .send({ from: account });

          toast.success("Vote successfully cast!");
        } catch (error) {
          console.error("Error casting vote", error);
          toast.error(`Error casting vote: ${error.message}`);
        }
      })();
    }
  }, [
    hasVotedPA,
    hasVotedNA,
    paCandidate,
    naCandidate,
    contract,
    account,
    auth?.user?.name,
  ]);

  useEffect(() => {
    async function loadWeb3() {
      if (window.ethereum) {
        const web3 = new Web3(window.ethereum);
        await window.ethereum.request({ method: "eth_requestAccounts" });
        const accounts = await web3.eth.getAccounts();
        setAccount(accounts[0]);

        const networkId = await web3.eth.net.getId();
        const networkData = Voting.networks[networkId];
        if (networkData) {
          const contract = new web3.eth.Contract(
            Voting.abi,
            networkData.address
          );
          setContract(contract);
        } else {
          toast.error("Smart Contract Not Deployed");
        }
      } else {
        toast.loading("Please Install MetaMask");
      }
    }
    loadWeb3();
  }, []);

  return (
    <Layout>
      <div className="container-fluid p-4 bg-lime-100">
        <div className="row m-0">
          <div className="col-md-6 bg-white shadow-lg min-h-screen">
            <div className="row m-0 p-0 relative">
              {paCandidates.map((pa, index) => (
                <div
                  key={index}
                  className="col-md-4 overflow-hidden p-2"
                  style={{ border: "1px solid black" }}
                >
                  <div
                    onClick={() => handlePaVote(index)}
                    className={`d-flex flex-column items-center justify-center cursor-pointer transform transition duration-300 hover:scale-105 ${
                      hasVotedPA ? "pointer-events-none" : ""
                    }`}
                  >
                    <img src={pa.src} className="w-50" alt={pa.candidate} />
                    {paCandidate === pa.candidate && (
                      <BsGrid3X3 className="absolute text-red-700" size={50} />
                    )}
                    <h1 className="font-bold text-center">{pa.candidate}</h1>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-md-6 bg-lime-300 shadow-lg min-h-screen">
            <div className="container-fluid p-0">
              <div className="row m-0 p-0">
                {naCandidates.map((na, index) => (
                  <div
                    key={index}
                    className="col-md-4 overflow-hidden p-2"
                    style={{ border: "1px solid black" }}
                  >
                    <div
                      onClick={() => handleNaVote(index)}
                      className={`d-flex flex-column items-center justify-center cursor-pointer transform transition duration-300 hover:scale-105 ${
                        hasVotedNA ? "pointer-events-none" : ""
                      }`}
                    >
                      <img src={na.src} className="w-50" alt={na.candidate} />
                      {naCandidate === na.candidate && (
                        <BsGrid3X3
                          className="absolute text-red-700"
                          size={50}
                        />
                      )}
                      <h1 className="font-bold text-center">{na.candidate}</h1>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default VotingPage;
