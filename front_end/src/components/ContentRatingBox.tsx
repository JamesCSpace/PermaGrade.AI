import React, { useState, useRef, useEffect } from "react";
import { Input, Button, message as antdMessage, Select, Card, Tag } from "antd";
import { useWallet } from "../contexts/WalletContext";
import { message as aoMessage, dryrun, createDataItemSigner } from '@permaweb/aoconnect';
import { config } from "../config";
import { parseRatingData, extractContentPreview, getGradeColor } from "../utils/ratingDataParser";

const { TextArea } = Input;
const { Option } = Select;

interface RatingResult {
  grade: "Safe" | "Warning" | "Blocked";
  reason: string;
  timestamp: number;
  content: string;
}

interface RatingInfo {
  runtimeMeasurement: string;
  tlsFingerprint: string;
  attestedBy: string[];
}

interface ContentRatingBoxProps {
  onRatingUpdate?: (rating: RatingInfo) => void;
}

const DEFAULT_RATING_HISTORY: RatingResult[] = [
  {
    grade: "Safe",
    reason: "Welcome to the Content Rating System! Enter your content below to get started.",
    timestamp: Date.now(),
    content: "System Welcome Message"
  },
];

const processId = config.aoProcessId;
const apusHyperbeamNodeUrl = config.apusHyperbeamNodeUrl;

const payApusToken = async () => {
  // TODO: Call backend/contract to pay 1 Apus Token
  return Promise.resolve();
};

// Poll for rating result using aoconnect - based on original ChatBox logic
const pollForRatingResult = async (reference: string): Promise<{ data: any; attestation?: any; reference?: string; status?: string }> => {
  try {
    console.log("Polling for rating result with reference:", reference);
    
    const res = await dryrun({
      process: processId,
      tags: [
        { name: 'Action', value: 'GetInferResponse' },
        { name: 'X-Reference', value: reference },
      ],
    });

    const raw = res?.Messages?.[0]?.Data;
    let parsed: any;
    try {
      parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    } catch {
      parsed = raw;
    }

    console.log("Received rating response:", parsed);

    // Handle different response structures - based on original logic
    const status = parsed?.status ?? 'success';
    if (status === 'processing') {
      console.log("Rating still processing, waiting...");
      await new Promise(resolve => setTimeout(resolve, 20000)); // Reduced from 40000 to 20000
      return pollForRatingResult(reference);
    }
    if (status === 'failed') {
      const msg = parsed?.error_message || 'Rating failed';
      throw new Error(msg);
    }

    // Parse inner response - based on original ChatBox logic
    let inner: any = undefined;
    try {
      inner = parsed?.response
        ? (typeof parsed.response === 'string' ? JSON.parse(parsed.response) : parsed.response)
        : undefined;
    } catch {
      inner = undefined;
    }

    // Extract rating data using the same logic as original ChatBox
    const ratingData = (inner?.result ?? inner?.data ?? inner)
      ?? (parsed?.result ?? parsed?.data)
      ?? parsed;

    const attestation = inner?.attestation ?? parsed?.attestation;
    const resolvedRef = parsed?.reference ?? reference;

    console.log("Extracted rating data:", ratingData);

    return {
      data: ratingData,
      attestation,
      reference: resolvedRef,
      status: 'success',
    };
  } catch (error) {
    console.error("Error polling for rating result:", error);
    throw new Error('Failed to get rating result: ' + (error instanceof Error ? error.message : String(error)));
  }
};

const ContentRatingBox: React.FC<ContentRatingBoxProps> = ({ onRatingUpdate }) => {
  const { checkLogin } = useWallet();
  const [ratingHistory, setRatingHistory] = useState<RatingResult[]>(DEFAULT_RATING_HISTORY);
  const [content, setContent] = useState("");
  const [contentType, setContentType] = useState<string>("text");
  const [loading, setLoading] = useState(false);
  const [requestReference, setRequestReference] = useState<string>('');
  const historyListRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when ratingHistory changes
  useEffect(() => {
    if (historyListRef.current) {
      historyListRef.current.scrollTop = historyListRef.current.scrollHeight;
    }
  }, [ratingHistory]);

  const handleAnalyze = async () => {
    if (!checkLogin()) return;
    if (!content.trim()) {
      antdMessage.warning("Please enter content to analyze");
      return;
    }
    
    setLoading(true);
    try {
      console.log("Starting content rating analysis...");
      await payApusToken();
      
      // Generate unique reference for tracking
      const ref = Date.now().toString();
      setRequestReference(ref);
      
      setRatingHistory((prev) => [
        ...prev,
        { 
          grade: "Safe", 
          reason: "Analyzing content... Please wait for the rating result.", 
          timestamp: Date.now(),
          content: extractContentPreview(content, 50)
        },
      ]);
      
      const currentContent = content;
      setContent("");

      // Create wallet signer for AO network
      const signer = createDataItemSigner((window as any).arweaveWallet);

      console.log("Sending rating request to AO process:", processId);

      // Send rating request to AO process - using RateContent action
      const mid = await aoMessage({
        process: processId,
        tags: [
          { name: 'Action', value: 'Infer' },
          { name: 'X-Reference', value: ref },
        ],
        data: currentContent,
        signer,
      });

      console.log("Rating request sent, message ID:", mid);

      // Poll for rating result
      const ratingResult = await pollForRatingResult(ref);
      
      console.log("Rating result received:", ratingResult);
      
      // Parse rating data using utility function
      let grade: "Safe" | "Warning" | "Blocked" = "Safe";
      let reason = "Content analyzed successfully";
      
      if (ratingResult.data) {
        try {
          const parsedRating = parseRatingData(ratingResult.data);
          grade = parsedRating.grade;
          reason = parsedRating.reason;
        } catch (e) {
          console.error("Failed to parse rating data:", e);
          console.log("Raw rating data:", ratingResult.data);
          grade = "Safe";
          reason = "Failed to parse rating result";
        }
      }

      // Update rating history with result
      setRatingHistory((prev) => [
        ...prev.slice(0, -1),
        { 
          grade, 
          reason, 
          timestamp: Date.now(),
          content: extractContentPreview(currentContent, 50)
        }
      ]);

      // Update attestation if available - based on original ChatBox logic
      if (ratingResult.attestation) {
        console.log("Updating attestation with rating result");
        
        let attestationData = ratingResult.attestation;
        let attestationJWT = '';
        
        if (Array.isArray(attestationData) && attestationData.length > 0) {
          for (const item of attestationData) {
            if (Array.isArray(item) && item.length === 2 && item[0] === 'JWT') {
              attestationJWT = item[1];
              break;
            }
          }
        }
        
        const newRating = {
          runtimeMeasurement: attestationJWT || JSON.stringify(attestationData),
          tlsFingerprint: ratingResult.reference || "N/A",
          attestedBy: [...config.defaultAttestedBy]
        };
        onRatingUpdate?.(newRating);
      }
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : "Failed to analyze content";
      console.error("Content rating error:", e);
      antdMessage.error(errorMessage);
      setRatingHistory((prev) => prev.slice(0, -1));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fade-in-up" style={{ 
      width: 600, 
      background: "rgba(0, 0, 0, 0.95)", 
      borderRadius: 20, 
      boxShadow: "0 20px 60px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255, 255, 255, 0.1)", 
      padding: 32,
      backdropFilter: "blur(20px)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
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
      
      {/* Content Input Section */}
      <div style={{ marginBottom: 32 }}>
        <h3 className="gradient-text" style={{ 
          marginBottom: 20, 
          color: "#ffffff", 
          fontWeight: 700,
          fontSize: "20px",
          textTransform: "uppercase",
          letterSpacing: "1px",
          textShadow: "0 0 20px rgba(255, 255, 255, 0.5)"
        }}>
          Content Analysis
        </h3>
        
        <div style={{ marginBottom: 20 }}>
          <Select
            value={contentType}
            onChange={setContentType}
            className="input-focus"
            style={{ 
              width: "100%", 
              marginBottom: 16,
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "12px"
            }}
            placeholder="Select content type"
            dropdownStyle={{
              backgroundColor: "#000000",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "12px"
            }}
          >
            <Option value="text">Text Content</Option>
            <Option value="description">Image/Video Description</Option>
            <Option value="comment">User Comment</Option>
            <Option value="review">Product Review</Option>
          </Select>
          
          <TextArea
            value={content}
            onChange={e => setContent(e.target.value)}
            placeholder="Enter your content here for analysis..."
            autoSize={{ minRows: 4, maxRows: 8 }}
            disabled={loading}
            className="input-focus"
            style={{
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "12px",
              fontSize: "14px",
              resize: "none",
              backgroundColor: "rgba(255, 255, 255, 0.05)",
              color: "#ffffff",
              padding: "16px"
            }}
          />
          
          <div style={{ 
            display: "flex", 
            justifyContent: "space-between", 
            alignItems: "center",
            marginTop: 12 
          }}>
            <span style={{ fontSize: "12px", color: "rgba(255, 255, 255, 0.6)" }}>
              {content.length} characters
            </span>
            <Button 
              type="primary" 
              onClick={handleAnalyze} 
              loading={loading} 
              disabled={loading || !content.trim()}
              className="btn-hover"
              style={{
                background: "linear-gradient(45deg, #ffffff, #f0f0f0)",
                color: "#000000",
                border: "none",
                borderRadius: "12px",
                height: "44px",
                padding: "0 28px",
                fontWeight: 700,
                boxShadow: "0 8px 25px rgba(255, 255, 255, 0.3)",
                textTransform: "uppercase",
                letterSpacing: "0.5px"
              }}
            >
              Analyze Content
            </Button>
          </div>
        </div>
      </div>

      {/* Rating History Section */}
      <div>
        <h3 className="gradient-text" style={{ 
          marginBottom: 20, 
          color: "#ffffff", 
          fontWeight: 700,
          fontSize: "20px",
          textTransform: "uppercase",
          letterSpacing: "1px",
          textShadow: "0 0 20px rgba(255, 255, 255, 0.5)"
        }}>
          Rating History
        </h3>
        
        <div
          ref={historyListRef}
          style={{
            height: 320,
            overflowY: "auto",
            padding: "8px 0",
            background: "transparent"
          }}
        >
          {ratingHistory.map((item, idx) => (
            <Card 
              key={idx} 
              size="small" 
              className="card-hover"
              style={{ 
                marginBottom: 16,
                border: `1px solid ${getGradeColor(item.grade)}40`,
                borderRadius: "16px",
                backgroundColor: "rgba(0, 0, 0, 0.8)",
                backdropFilter: "blur(10px)",
                boxShadow: `0 8px 25px ${getGradeColor(item.grade)}20`
              }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                <Tag 
                  color={getGradeColor(item.grade)} 
                  className="tag-hover"
                  style={{ 
                    fontWeight: 700,
                    minWidth: "70px",
                    textAlign: "center",
                    fontSize: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    border: "none",
                    borderRadius: "8px"
                  }}
                >
                  {item.grade}
                </Tag>
                <div style={{ flex: 1 }}>
                  <div style={{ 
                    fontSize: "12px", 
                    color: "rgba(255, 255, 255, 0.7)", 
                    marginBottom: "6px",
                    fontStyle: "italic"
                  }}>
                    {item.content}
                  </div>
                  <div style={{ 
                    fontSize: "14px", 
                    color: "#ffffff",
                    lineHeight: "1.5"
                  }}>
                    {item.reason}
                  </div>
                  <div style={{ 
                    fontSize: "11px", 
                    color: "rgba(255, 255, 255, 0.5)", 
                    marginTop: "10px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px"
                  }}>
                    {new Date(item.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      
      {/* Request Reference Display */}
      {requestReference && (
        <div className="glow-effect" style={{ 
          marginTop: 20, 
          padding: "12px 16px", 
          background: "rgba(255, 255, 255, 0.05)", 
          borderRadius: "12px",
          fontSize: "12px",
          color: "rgba(255, 255, 255, 0.7)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          textAlign: "center"
        }}>
          <strong>Request Reference:</strong> {requestReference}
        </div>
      )}
    </div>
  );
};

export default ContentRatingBox; 