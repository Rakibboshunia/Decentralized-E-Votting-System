import { useState, useCallback, useContext, useEffect } from "react";
import { useRouter } from "next/router";
import { useDropzone } from "react-dropzone";
import Image from "next/image";

// INTERNAL IMPORT
import { VotingContext } from "../context/Voter";
import Style from "../styles/allowedVoter.module.css";
import images from "../assets";
import Button from "../components/Button/Button";
import Input from "../components/Input/Input";
import Loader from "../components/Loader";

const candidateRegisration = () => {
  const [fileUrl, setFileUrl] = useState(null);

  const {
    uploadToIPFSCandidate,
    setCandidate,
    getNewCandidate,
    candidateArray,
    loader,
  } = useContext(VotingContext);

  const [candidateForm, setCandidateForm] = useState({
    name: "",
    address: "",
    age: "",
  });

  const router = useRouter();

  const onDrop = useCallback(async (acceptedFile) => {
    const url = await uploadToIPFSCandidate(acceptedFile[0]);
    setFileUrl(url);
  }, []);

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: "image/*",
    maxSize: 5000000,
  });

  useEffect(() => {
    getNewCandidate();
  }, []);

  return (
    <div className={Style.createVoter}>
      {/* ================= LEFT SIDE ================= */}
      <div>
        <div className={Style.sideInfo}>
          <div className={Style.sideInfo_box}>
            <h4>Candidate Registration Panel</h4>
            <p>
              Ethereum based decentralized election system for secure and
              transparent candidate onboarding.
            </p>
            <p className={Style.sideInfo_para}>
              Smart Contract Candidate List
            </p>
          </div>

          <div className={Style.car}>
            {candidateArray
              ?.map((el, i) => (
                <div key={i + 1} className={Style.card_box}>
                  <div className={Style.image}>
                    <img src={el?.image} alt="Profile" />
                  </div>

                  <div className={Style.card_info}>
                    <p>Age: {el?.age}</p>
                    <p>ID: #{el?.candidateID}</p>
                    <p>
                      Address: {el?.address.slice(0, 7)}..
                    </p>
                  </div>
                </div>
              ))
              .slice(0, 8)}
          </div>
        </div>
      </div>

      {/* ================= CENTER PANEL ================= */}
      <div className={Style.voter}>
        <h1>Register New Candidate</h1>

        {/* Stats */}
        <div className={Style.statsBar}>
          <div>
            <p>Total Candidates</p>
            <h3>{candidateArray?.length}</h3>
          </div>
          <div>
            <p>Network</p>
            <h3 className={Style.active}>Ethereum</h3>
          </div>
          <div>
            <p>Status</p>
            <h3 className={Style.secure}>Verified</h3>
          </div>
        </div>

        {/* ================= UPLOAD OR PREVIEW (SAME POSITION) ================= */}

        {!fileUrl ? (
          <div className={Style.voter__container__box}>
            <div {...getRootProps()}>
              <input {...getInputProps()} />

              <div className={Style.voter__container__box__div_info}>
                <p>Upload File: JPG, PNG, GIF MAX 5MB</p>

                <div className={Style.voter__container__box__div__image}>
                  <Image
                    src={images.upload}
                    width={120}
                    height={120}
                    objectFit="contain"
                    alt="file upload"
                  />
                </div>

                <p>Drag & Drop File</p>
                <p>or Browse media on your device</p>

                <p className={Style.guideline}>
                  Upload official candidate profile photo for public visibility.
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className={Style.previewCard}>
            <div className={Style.previewImageWrapper}>
              <img src={fileUrl} alt="preview" />
            </div>

            <div className={Style.previewContent}>
              <p>
                Name: <span>{candidateForm.name || "Enter name"}</span>
              </p>

              <p>
                Address:{" "}
                <span>
                  {candidateForm.address
                    ? candidateForm.address.slice(0, 20)
                    : "Enter address"}
                </span>
              </p>

              <p>
                Age: <span>{candidateForm.age || "Enter age"}</span>
              </p>

              <div className={Style.verified}>
                ✔ Candidate Profile Preview
              </div>

              {/* Change Image Option */}
              <div
                className={Style.changeImage}
                onClick={() => setFileUrl(null)}
              >
                Change Image
              </div>
            </div>
          </div>
        )}

        {/* ================= INPUTS ================= */}
        <div className={Style.input__container}>
          <Input
            inputType="text"
            title="Name"
            placeholder="Candidate Name"
            handleClick={(e) =>
              setCandidateForm({
                ...candidateForm,
                name: e.target.value,
              })
            }
          />

          <Input
            inputType="text"
            title="Wallet Address"
            placeholder="Ethereum Address"
            handleClick={(e) =>
              setCandidateForm({
                ...candidateForm,
                address: e.target.value,
              })
            }
          />

          <Input
            inputType="number"
            title="Age"
            placeholder="Candidate Age"
            handleClick={(e) =>
              setCandidateForm({
                ...candidateForm,
                age: e.target.value,
              })
            }
          />

          <div className={Style.Button}>
            <Button
              btnName="Authorize Candidate"
              handleClick={() =>
                setCandidate(candidateForm, fileUrl, router)
              }
            />
          </div>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className={Style.createdVorter}>
        <div className={Style.createdVorter__info}>
          <Image src={images.banner} alt="creator" />
          <p>Notice</p>
          <p>
            Organizer <span>E-Votting..</span>
          </p>
          <p>
            Only contract organizer can authorize new candidates
            for election.
          </p>

          <div className={Style.securityBox}>
            <h4>🔐 Blockchain Governance Rule</h4>
            <p>
              Candidate identity is permanently stored on IPFS and linked
              with smart contract. Any unauthorized change is not allowed.
            </p>
          </div>
        </div>
      </div>

      {loader && <Loader />}
    </div>
  );
};

export default candidateRegisration;