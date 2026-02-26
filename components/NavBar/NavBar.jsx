import React, { useState, useContext } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiFillLock, AiFillUnlock } from "react-icons/ai";

// INTERNAL IMPORT
import { VotingContext } from "../../context/Voter";
import Style from "./NavBar.module.css";
import loding from "../../loding.gif";

const NavBar = () => {
  const { connectWallet, error, currentAccount } =
    useContext(VotingContext);

  const [openNav, setOpenNav] = useState(false);

  const openNaviagtion = () => {
    setOpenNav(!openNav);
  };

  /* ================= FORMAT WALLET AS BANGLADESH NID STYLE ================= */

  const formatAsNID = (address) => {
    if (!address) return "";

    // Remove 0x
    const clean = address.replace("0x", "");

    // Convert first part of hex to numeric
    const numeric = parseInt(clean.slice(0, 8), 16)
      .toString()
      .slice(0, 17);

    // Add space every 4 digit
    return numeric.match(/.{1,4}/g)?.join(" ");
  };

  return (
    <div className={Style.navbar}>
      {/* ================= ERROR BOX ================= */}
      {error !== "" && (
        <div className={Style.message__Box}>
          <div className={Style.message}>
            <p>{error}</p>
          </div>
        </div>
      )}

      <div className={Style.navbar_box}>
        {/* ================= LOGO ================= */}
        <div className={Style.title}>
          <Link href="/">
            <Image src={loding} alt="logo" width={80} height={80} />
          </Link>
        </div>

        {/* ================= TITLE ================= */}
        <div className={Style.navTitle}>
          <h1>Welcome</h1>
          <h3>Decentralized Electronic Voting System</h3>
        </div>

        {/* ================= CONNECT ================= */}
        <div className={Style.connect}>
          {currentAccount ? (
            <div>
              <div
                onClick={openNaviagtion}
                className={Style.connect_flex}
              >
                <button>
                  {formatAsNID(currentAccount)}
                </button>

                <span>
                  {openNav ? (
                    <AiFillUnlock />
                  ) : (
                    <AiFillLock />
                  )}
                </span>
              </div>

              {openNav && (
                <div className={Style.navigation}>
                  <p>
                    <Link href="/">Home</Link>
                  </p>

                  <p>
                    <Link href="candidate-regisration">
                      Candidate Registration
                    </Link>
                  </p>

                  <p>
                    <Link href="allowed-voters">
                      Voter Registration
                    </Link>
                  </p>

                  <p>
                    <Link href="voterList">
                      Voter List
                    </Link>
                  </p>
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => connectWallet()}>
              Connect Wallet
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavBar;