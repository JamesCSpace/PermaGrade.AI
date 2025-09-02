import React from "react";
import { Card, Typography } from "antd";
import { CheckCircleFilled } from "@ant-design/icons";
import { config } from "../config";

const { Title, Text } = Typography;

interface AttestationSectionProps {
  runtimeMeasurement?: string;
  tlsFingerprint?: string;
  attestedBy?: string[];
}

const AttestationSection: React.FC<AttestationSectionProps> = ({
  runtimeMeasurement,
  attestedBy = [...config.defaultAttestedBy]
}) => {
  // Format long strings for display, showing fixed characters per line
  const formatLongString = (str: string, charsPerLine: number = 20) => {
    if (!str) return "No attestation data available";
    
    const chunks = [];
    for (let i = 0; i < str.length; i += charsPerLine) {
      chunks.push(str.slice(i, i + charsPerLine));
    }
    return chunks.join('\n');
  };

  return (
    <div className="fade-in-up" style={{ 
      width: 320, 
      padding: 24, 
      background: "rgba(0, 0, 0, 0.95)", 
      borderRadius: 20, 
      backdropFilter: "blur(20px)", 
      border: "1px solid rgba(255, 255, 255, 0.1)",
      boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1)",
      position: "relative",
      overflow: "hidden"
    }}>
      {/* Subtle glow effect */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)",
        boxShadow: "0 0 20px rgba(255, 255, 255, 0.3)"
      }} />
      
      <div style={{ display: "flex", alignItems: "center", marginBottom: 28 }}>
        <Title level={4} className="gradient-text" style={{ 
          margin: 0, 
          color: "#ffffff", 
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "1px",
          textShadow: "0 0 20px rgba(255, 255, 255, 0.5)"
        }}>
          Content Verification
        </Title>
        <CheckCircleFilled style={{ 
          marginLeft: 12, 
          fontSize: 24, 
          color: "#52c41a",
          filter: "drop-shadow(0 0 10px rgba(82, 196, 26, 0.5))"
        }} />
      </div>
      
      {/* Runtime Measurement Section */}
      <div style={{ marginBottom: 28 }}>
        <Title level={5} className="gradient-text" style={{ 
          marginBottom: 12, 
          color: "#ffffff", 
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.5px"
        }}>
          Runtime Measurement
        </Title>
        <Text type="secondary" style={{ 
          fontSize: 12, 
          display: "block", 
          marginBottom: 16, 
          color: "rgba(255, 255, 255, 0.7)",
          lineHeight: "1.4"
        }}>
          Received from the trusted execution environment (TEE).
        </Text>
        <Card 
          size="small" 
          className="card-hover"
          style={{ 
            border: "1px solid rgba(82, 196, 26, 0.3)", 
            borderRadius: 16,
            backgroundColor: "rgba(0, 0, 0, 0.8)",
            backdropFilter: "blur(10px)",
            boxShadow: "0 8px 25px rgba(82, 196, 26, 0.2)"
          }}
        >
          <div style={{ 
            fontFamily: "monospace", 
            fontSize: 10, 
            color: "#ffffff",
            wordBreak: "break-all",
            lineHeight: 1.4,
            padding: "12px 0",
            maxHeight: "120px",
            overflowY: "auto"
          }}>
            {formatLongString(runtimeMeasurement || "No attestation data available")}
          </div>
          <div style={{ 
            display: "flex", 
            justifyContent: "flex-end", 
            marginTop: 12,
            gap: 8
          }}>
            <span style={{ fontSize: 14, color: "rgba(255, 255, 255, 0.6)" }}>🔒</span>
            <span style={{ fontSize: 14, color: "rgba(255, 255, 255, 0.6)" }}>+</span>
            <span style={{ fontSize: 14, color: "rgba(255, 255, 255, 0.6)" }}>🖥️</span>
          </div>
        </Card>
      </div>

      {/* Content Rating attested by Section */}
      <div>
        <Title level={5} className="gradient-text" style={{ 
          marginBottom: 16, 
          color: "#ffffff",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          padding: "8px 16px",
          borderRadius: 12,
          display: "inline-block",
          fontWeight: 600,
          textTransform: "uppercase",
          letterSpacing: "0.5px",
          border: "1px solid rgba(255, 255, 255, 0.2)"
        }}>
          Rating verified by:
        </Title>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {attestedBy.map((company, index) => (
            <Card 
              key={index}
              size="small" 
              className="card-hover"
              style={{ 
                width: 75, 
                height: 55, 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: 12,
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 4px 15px rgba(0, 0, 0, 0.3)"
              }}
            >
              <Text style={{ 
                fontSize: 11, 
                fontWeight: 700, 
                color: "#ffffff",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}>
                {company}
              </Text>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AttestationSection; 