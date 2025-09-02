import React, { useState } from "react";
import ContentRatingBox from "./components/ContentRatingBox";
import WalletConnectButton from "./components/WalletConnectButton";
import AttestationSection from "./components/AttestationSection";

interface RatingInfo {
  runtimeMeasurement: string;
  tlsFingerprint: string;
  attestedBy: string[];
}

const App: React.FC = () => {
  const [rating, setRating] = useState<RatingInfo | null>(null);

  console.log("App component rendering...");

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Background decoration - subtle geometric patterns */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `
          radial-gradient(circle at 20% 80%, rgba(255, 255, 255, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(255, 255, 255, 0.03) 0%, transparent 50%),
          linear-gradient(45deg, transparent 48%, rgba(255, 255, 255, 0.02) 50%, transparent 52%),
          linear-gradient(-45deg, transparent 48%, rgba(255, 255, 255, 0.02) 50%, transparent 52%)
        `,
        pointerEvents: "none"
      }} />
      
      <WalletConnectButton />
      
      <div style={{ 
        position: "relative", 
        zIndex: 1,
        padding: "40px 20px",
        maxWidth: 1400,
        margin: "0 auto"
      }}>
        <h1 style={{ 
          textAlign: "center", 
          color: "white", 
          fontSize: "3rem",
          fontWeight: 900,
          marginBottom: 60,
          textShadow: "0 0 30px rgba(255, 255, 255, 0.3)",
          letterSpacing: "2px",
          textTransform: "uppercase",
          background: "linear-gradient(45deg, #ffffff, #cccccc, #ffffff)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text"
        }}>
          Content Rating & Verification System
        </h1>
        
        <div style={{ 
          display: "flex", 
          justifyContent: "center", 
          gap: 40, 
          alignItems: "flex-start"
        }}>
          <ContentRatingBox onRatingUpdate={setRating} />
          <AttestationSection 
            runtimeMeasurement={rating?.runtimeMeasurement}
            tlsFingerprint={rating?.tlsFingerprint}
            attestedBy={rating?.attestedBy}
          />
        </div>
      </div>
    </div>
  );
};

export default App; 