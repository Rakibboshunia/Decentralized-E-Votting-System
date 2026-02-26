import React, { useEffect, useContext } from "react";
import Image from "next/image";
import Countdown from "react-countdown";

//INTERNAL IMPORT
import { VotingContext } from "../context/Voter";
import Style from "../styles/index.module.css";
import Card from "../components/card/card";

const index = () => {
  const {
    getNewCandidate,
    candidateArray,
    giveVote,
    checkIfWalletIsConnected,
    candidateLength,
    getAllVoterData,
    currentAccount,
    voterLength,
  } = useContext(VotingContext);

  useEffect(() => {
    getNewCandidate();
    getAllVoterData();
  }, [currentAccount]);

  return (
    <div className={Style.home}>
      {currentAccount && (
        <div className={Style.dashboardHeader}>
          <h2>🗳 Decentralized Election Dashboard</h2>
          <p>
            Connected Wallet:{" "}
            <span>
              {currentAccount.slice(0, 6)}...
              {currentAccount.slice(-4)}
            </span>
          </p>
        </div>
      )}

      {currentAccount && (
        <div className={Style.winner}>
          <div className={Style.winner_info}>
            <div className={Style.candidate_list}>
              <p>Total Candidates</p>
              <span>{candidateLength}</span>
            </div>

            <div className={Style.candidate_list}>
              <p>Total Voters</p>
              <span>{voterLength}</span>
            </div>

            <div className={Style.candidate_list}>
              <p>Network</p>
              <span className={Style.network}>Ethereum</span>
            </div>
          </div>

          <div className={Style.winner_message}>
            <h3>⏳ Election Countdown</h3>
            <small>
              <Countdown date={Date.now() + 1000000000} />
            </small>
          </div>
        </div>
      )}

      {/* Candidate Cards */}
      <Card candidateArray={candidateArray} giveVote={giveVote} />
    </div>
  );
};

export default index;