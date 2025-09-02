import React from "react";
import { ConnectButton } from "arweave-wallet-kit";

const WalletConnectButton: React.FC = () => {
  return (
    <div style={{ 
      position: "absolute", 
      top: 24, 
      right: 24, 
      zIndex: 1000,
      background: "rgba(0, 0, 0, 0.95)",
      borderRadius: 16,
      padding: "6px",
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1)"
    }}>
      <ConnectButton 
        profileModal={false} 
        showBalance={false}
        accent="#ffffff"
        style={{
          borderRadius: "12px",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          border: "1px solid rgba(255, 255, 255, 0.2)",
          background: "rgba(255, 255, 255, 0.1)",
          color: "#ffffff"
        }}
      />
    </div>
  );
};

export default WalletConnectButton; 