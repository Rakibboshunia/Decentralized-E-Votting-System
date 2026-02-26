import { useState, useEffect, useCallback, useContext } from "react";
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

const allowedVoters = () => {
  const [fileUrl, setFileUrl] = useState(null);
  const [formInput, setFormInput] = useState({
    name: "",
    address: "",
    position: "",
  });

  const router = useRouter();

  const { uploadToIPFS, createVoter, getNewCandidate, voterArray, loader } =
    useContext(VotingContext);

  const onDrop = useCallback(async (acceptedFile) => {
    const url = await uploadToIPFS(acceptedFile[0]);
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
            <h4>Create Candidate For Voting</h4>
            <p>
              Blockchain voting organization providing secure Ethereum based
              election system.
            </p>
            <p className={Style.sideInfo_para}>
              Contract Candidate List
            </p>
          </div>

          <div className={Style.car}>
            {voterArray
              ?.map((el, i) => (
                <div key={i + 1} className={Style.card_box}>
                  <div className={Style.image}>
                    <img src={el?.image} alt="Profile" />
                  </div>
                  <div className={Style.card_info}>
                    <p>{el?.name} #{el?.voterID}</p>
                    <p>Address: {el?.address.slice(0, 10)}..</p>
                  </div>
                </div>
              ))
              .slice(0, )}
          </div>
        </div>
      </div>

      {/* ================= CENTER ================= */}
      <div className={Style.voter}>
        <h1>Create New Voter</h1>

        <div className={Style.statsBar}>
          <div>
            <p>Total Registered</p>
            <h3>{voterArray?.length}</h3>
          </div>
          <div>
            <p>Network</p>
            <h3 className={Style.active}>Ethereum</h3>
          </div>
          <div>
            <p>Status</p>
            <h3 className={Style.secure}>Secure</h3>
          </div>
        </div>

        {/* 🔥 Upload OR Preview (Same Position) */}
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
                Name: <span>{formInput.name || "Enter name"}</span>
              </p>

              <p>
                Address:{" "}
                <span>
                  {formInput.address
                    ? formInput.address.slice(0, 20)
                    : "Enter address"}
                </span>
              </p>

              <p>
                Position:{" "}
                <span>
                  {formInput.position || "Enter position"}
                </span>
              </p>

              <div className={Style.verified}>
                ✔ Identity Preview
              </div>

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
            placeholder="Voter Name"
            handleClick={(e) =>
              setFormInput({ ...formInput, name: e.target.value })
            }
          />

          <Input
            inputType="text"
            title="Address"
            placeholder="Wallet Address"
            handleClick={(e) =>
              setFormInput({ ...formInput, address: e.target.value })
            }
          />

          <Input
            inputType="text"
            title="Position"
            placeholder="Voter Position"
            handleClick={(e) =>
              setFormInput({ ...formInput, position: e.target.value })
            }
          />

          <div className={Style.Button}>
            <Button
              btnName="Authorized Voter"
              handleClick={() =>
                createVoter(formInput, fileUrl, router)
              }
            />
          </div>
        </div>
      </div>

      {/* ================= RIGHT SIDE ================= */}
      <div className={Style.createdVorter}>
        <div className={Style.createdVorter__info}>
          <Image src={images.banner} alt="banner" />
          <p>Notice</p>
          <p>
            Organizer <span>E-Votting..</span>
          </p>
          <p>
            Only organizer of the voting contract can create voter and
            candidate for voting election.
          </p>

          <div className={Style.securityBox}>
            <h4>🔐 Security Protocol</h4>
            <p>
              All voter data is encrypted and stored on IPFS. Only
              contract organizer can authorize verified voters.
            </p>
          </div>
        </div>
      </div>

      {loader && <Loader />}
    </div>
  );
};

export default allowedVoters;