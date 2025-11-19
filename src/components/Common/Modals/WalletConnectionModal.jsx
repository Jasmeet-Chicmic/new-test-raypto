import React, { useContext, useState } from "react";

//model images
import { AppContext } from "../../../AppContext";
import Image from "../../../assets/images/IMAGE.jpg";
import LOGO1 from "../../../assets/images/LOGO.png";
import CloseButtonModal from "../../Modals/CloseButtonModal";
import Modal from "../../Modals/Modal";
import { StyledRegisterModal } from "./StyledRegisterModal";

const WalletConnectionModal = ({ buttonText }) => {
  const { isTabletScreen } = useContext(AppContext);
  const [showModal, setShowModal] = useState(false);

  const openWalletModal = () => {
    setShowModal(true);
  };

  return (
    <StyledRegisterModal>
      <button
        onClick={openWalletModal}
        className="register-button uppercase"
      >
        {buttonText ?? "Connect Wallet"}
      </button>

      <Modal
        maxWidth={720}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      >
        <StyledRegisterModal>
          <div
            style={{
              justifyContent: "space-between",
              position: "fixed",
              flexDirection: isTabletScreen ? "column-reverse" : "row",
              display: "flex",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              backgroundColor: "#1A1D29",
              height: "auto",
              width: isTabletScreen ? "90%" : "55pc",
              borderRadius: "10px",
            }}
          >
            <div style={{ padding: "24px", width: "100%" }}>
              <div style={{ marginBottom: "24px" }}>
                <h2
                  style={{
                    fontSize: "24px",
                    color: "#FFFFC1",
                    fontWeight: "bold",
                    marginBottom: "16px",
                  }}
                >
                  Connect Your Wallet
                </h2>
                <p
                  style={{
                    fontSize: "14px",
                    color: "#B1B6C6",
                    lineHeight: "1.6",
                    marginBottom: "24px",
                  }}
                >
                  Connect your wallet to access all features and start playing.
                </p>
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                <button
                  style={{
                    width: "100%",
                    padding: "14px 24px",
                    backgroundColor: "rgba(203, 215, 255, 0.08)",
                    border: "1px solid rgba(203, 215, 255, 0.2)",
                    borderRadius: "8px",
                    color: "#FFFFC1",
                    fontSize: "16px",
                    fontWeight: "bold",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "rgba(203, 215, 255, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "rgba(203, 215, 255, 0.08)";
                  }}
                >
                  Connect Wallet
                </button>
                <p
                  style={{
                    fontSize: "12px",
                    color: "#879097",
                    textAlign: "center",
                    marginTop: "8px",
                  }}
                >
                  Wallet integration coming soon. You will be able to connect your
                  preferred wallet here.
                </p>
              </div>
            </div>

            {!isTabletScreen ? (
              <div>
                <img
                  src={LOGO1}
                  style={{ position: "absolute", top: "50px", right: "9pc" }}
                  alt="logo"
                />
                <CloseButtonModal onClick={() => setShowModal(false)} />

                <img
                  style={{
                    height: "100%",
                    width: "100%",
                    borderTopRightRadius: "11px",
                    borderBottomRightRadius: "11px",
                  }}
                  src={Image}
                  alt="profile"
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    right: "2.5pc",
                  }}
                >
                  <p style={{ color: "#fff", fontSize: "15px" }}>
                    By accessing the site, I attest that I am at least 18 years{" "}
                  </p>
                  <p
                    style={{
                      color: "#fff",
                      textAlign: "center",
                      fontSize: "15px",
                    }}
                  >
                    old and have read the{" "}
                    <span style={{ cursor: "pointer" }}>
                      Term & Conditions.
                    </span>
                  </p>
                </div>
              </div>
            ) : (
              <CloseButtonModal onClick={() => setShowModal(false)} />
            )}
          </div>
        </StyledRegisterModal>
      </Modal>
    </StyledRegisterModal>
  );
};

export default WalletConnectionModal;

