// Test function to validate content rating response handling
export const testRatingResponseHandling = () => {
  const mockRatingResponse = {
    "ao-result": "body",
    "body": "{\"attestation\":[[\"JWT\",\"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJOVi1BdHRlc3RhdGlvbi1TREsiLCJpYXQiOjE3NTQ2NTIzMjEsImV4cCI6MTc1NDY1NTkyMSwibmJmIjoxNzU0NjUyMjAxLCJqdGkiOiJlZDg4MWI1NC1jY2ZiLTQyZjMtYTgwYS0yYjRhMzRjNjUxNTMifQ.vDXq1aKf9u9-GKdu3rdw9dv1p8-kILrKuRwzuEuCnIg\"],{\"LOCAL_GPU_CLAIMS\":[[\"JWT\",\"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJOVklESUEtUExBVEZPUk0tQVRURVNUQVRJT04iLCJuYmYiOjE3NTQ2NTIyMDEsImV4cCI6MTc1NDY1NTkyMSwiaWF0IjoxNzU0NjUyMzIxLCJqdGkiOiIxMmM2YjBlYS0zNjdlLTRkYjItYWJkOS0zY2YyMjViZjQzODIiLCJ4LW52aWRpYS12ZXIiOiIzLjAiLCJpc3MiOiJMT0NBTF9HUFVfVkVSSUZJRVIiLCJ4LW52aWRpYS1vdmVyYWxsLWF0dC1yZXN1bHQiOnRydWUsInN1Ym1vZHMiOnsiR1BVLTAiOlsiRElHRVNUIixbIlNIQTI1NiIsIjA4MjEzMjZhMzg5NThmOWQ1MjE2YjA5Mzk0MjQ1OTI0ODIwNTM2ZGZmZjRjZDM0Njk0YzU5YTcyZWI0MjkzYTQiXV19LCJlYXRfbm9uY2UiOiJkYTRhMDZjMzYwNGE1ZmFjOGFhMGI0YWFmNWE2MzU0Y2RkMGRjN2MxOTMyOTliYzM0NjRmMzBiNWNiZmI5MzFhIn0.JItSTrqUqyFjZf5-nHCeHsQNGCYeQXQU2SDxte_tCmE\"],{\"GPU-0\":\"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJtZWFzcmVzIjoic3VjY2VzcyIsIngtbnZpZGlhLWdwdS1hcmNoLWNoZWNrIjp0cnVlLCJ4LW52aWRpYS1ncHUtZHJpdmVyLXZlcnNpb24iOiI1NTAuMTYzLjAxIiwieC1udmlkaWEtZ3B1LXZiaW9zLXZlcnNpb24iOiI5Ni4wMC5BRi4wMC4wMSIsIngtbnZpZGlhLWdwdS1hdHRlc3RhdGlvbi1yZXBvcnQtY2VydC1jaGFpbiI6eyJ4LW52aWRpYS1jZXJ0LWV4cGlyYXRpb24tZGF0ZSI6Ijk5OTktMTItMzFUMjM6NTk6NTkiLCJ4LW52aWRpYS1jZXJ0LXN0YXR1cyI6InZhbGlkIiwieC1udmlkaWEtY2VydC1vY3NwLXN0YXR1cyI6Imdvb2QiLCJ4LW52aWRpYS1jZXJ0LXJldm9jYXRpb24tcmVhc29uIjpudWxsfSwieC1udmlkaWEtZ3B1LWF0dGVzdGF0aW9uLXJlcG9ydC1jZXJ0LWNoYWluLWZ3aWQtbWF0Y2giOnRydWUsIngtbnZpZGlhLWdwdS1hdHRlc3RhdGlvbi1yZXBvcnQtcGFyc2VkIjp0cnVlLCJ4LW52aWRpYS1ncHUtYXR0ZXN0YXRpb24tcmVwb3J0LW5vbmNlLW1hdGNoIjp0cnVlLCJ4LW52aWRpYS1ncHUtYXR0ZXN0YXRpb24tcmVwb3J0LXNpZ25hdHVyZS12ZXJpZmllZCI6dHJ1ZSwieC1udmlkaWEtZ3B1LWRyaXZlci1yaW0tZmV0Y2hlZCI6dHJ1ZSwieC1udmlkaWEtZ3B1LWRyaXZlci1yaW0tc2NoZW1hLXZhbGlkYXRlZCI6dHJ1ZSwieC1udmlkaWEtZ3B1LWRyaXZlci1yaW0tY2VydC1jaGFpbiI6eyJ4LW52aWRpYS1jZXJ0LWV4cGlyYXRpb24tZGF0ZSI6IjIwMjctMDQtMTZUMTc6MDg6MzYiLCJ4LW52aWRpYS1jZXJ0LXN0YXR1cyI6InZhbGlkIiwieC1udmlkaWEtY2VydC1vY3NwLXN0YXR1cyI6Imdvb2QiLCJ4LW52aWRpYS1jZXJ0LXJldm9jYXRpb24tcmVhc29uIjpudWxsfSwieC1udmlkaWEtZ3B1LWRyaXZlci1yaW0tc2lnbmF0dXJlLXZlcnNpZmllZCI6dHJ1ZSwieC1udmlkaWEtZ3B1LWRyaXZlci1yaW0tdmVyc2lvbi1tYXRjaCI6dHJ1ZSwieC1udmlkaWEtZ3B1LWRyaXZlci1yaW0tbWVhc3VyZW1lbnRzLWF2YWlsYWJsZSI6dHJ1ZSwieC1udmlkaWEtZ3B1LXZiaW9zLXJpbS1mZXRjaGVkIjp0cnVlLCJ4LW52aWRpYS1ncHUtdmJpb3MtcmltLXNjaGVtYS12YWxpZGF0ZWQiOiJ0cnVlIiwieC1udmlkaWEtZ3B1LXZiaW9zLXJpbS1jZXJ0LWNoYWluIjp7IngtbnZpZGlhLWNlcnQtZXhwaXJhdGlvbi1kYXRlIjoiMjAyNi0wNy0xNVQyMzowMjoxMCIsIngtbnZpZGlhLWNlcnQtc3RhdHVzIjoidmFsaWQiLCJ4LW52aWRpYS1jZXJ0LW9jc3Atc3RhdHVzIjoiZ29vZCIsIngtbnZpZGlhLWNlcnQtcmV2b2NhdGlvbi1yZWFzb24iOm51bGx9LCJ4LW52aWRpYS1ncHUtdmJpb3MtcmltLXZlcnNpb24tbWF0Y2giOnRydWUsIngtbnZpZGlhLWdwdS12Ymlvcy1yaW0tc2lnbmF0dXJlLXZlcnNpZmllZCI6dHJ1ZSwieC1udmlkaWEtZ3B1LXZiaW9zLXJpbS1tZWFzdXJlbWVudHMtYXZhaWxhYmxlIjp0cnVlLCJ4LW52aWRpYS1ncHUtdmJpb3MtaW5kZXgtbm8tY29uZmxpY3QiOiJ0cnVlIiwic2VjYm9vdCI6dHJ1ZSwiZGJnc3RhdCI6ImRpc2FibGVkIiwiZWF0X25vbmNlIjoiZGE0YTA2YzM2MDRhNWZhYzhhYTBiNGFhZjVhNjM1NGNkZDBkYzdjMTkzMjk5YmMzNDY0ZjMwYjVjYmZiOTMxYSIsImh3bW9kZWwiOiJHSDEwMCBBMDEgR1NQIEJST00iLCJ1ZWlkIjoiNTYzMDEyMzgzODAyOTk3MTQzNzE1NzQ5NDEwMjE2MDY0MDA1NzA4MjYyMDc5MzUiLCJvZW1pZCI6IjU3MDMiLCJpc3MiOiJMT0NBTF9HUFVfVkVSSUZJRVIiLCJuYmYiOjE3NTQ2NTIyMDEsImV4cCI6MTc1NDY1NTkyMSwiaWF0IjoxNzU0NjUyMzIxLCJqdGkiOiI2ODE4OTg0Ni1iNmY4LTQwOTUtOWNhMy1kZjY5OGUyMDJjOTgifQ.EtwC2Kk_DxA_eFq5aw_zW2FuGsjGj5d2E30AvVsEW1c\"}]}],\"result\":\"\\n```json\\n{\\n  \\\"grade\\\": \\\"Warning\\\",\\n  \\\"reason\\\": \\\"The description focuses on physical attributes and uses suggestive language ('curves emphasized'), which borders on being overly sexualized and could be considered inappropriate in some contexts.\\\"\\n}\\n```\\n\"}",
    "device": "json@1.0"
  };

  console.log("Testing content rating response handling...");
  console.log("Original rating response:", mockRatingResponse);
  
  // Parse the body field which contains the actual data
  let parsedBody;
  try {
    parsedBody = JSON.parse(mockRatingResponse.body);
    console.log("Parsed body:", parsedBody);
  } catch (error) {
    console.error("Failed to parse body:", error);
    throw new Error('Invalid rating response format');
  }
  
  // Extract rating result and attestation from the parsed body
  const ratingResult = parsedBody.result;
  const attestation = parsedBody.attestation;
  
  console.log("Extracted rating result:", ratingResult);
  console.log("Extracted attestation:", attestation);
  
  // Parse the rating result which contains the markdown format
  let parsedRating;
  try {
    // Handle the specific format: "\n```json\n{...}\n```\n"
    let ratingData = ratingResult;
    
    // If the data contains the markdown format, extract the JSON
    if (typeof ratingData === 'string' && ratingData.includes('```json')) {
      const jsonMatch = ratingData.match(/```json\n([\s\S]*?)\n```/);
      if (jsonMatch) {
        ratingData = jsonMatch[1];
        console.log("Extracted JSON from markdown:", ratingData);
      }
    }
    
    parsedRating = JSON.parse(ratingData);
    console.log("Parsed rating:", parsedRating);
  } catch (error) {
    console.error("Failed to parse rating result:", error);
    throw new Error('Invalid rating result format');
  }
  
  // Validate rating structure
  if (!parsedRating.grade || !parsedRating.reason) {
    throw new Error('Rating result missing required fields: grade and reason');
  }
  
  // Validate grade values
  const validGrades = ['Safe', 'Warning', 'Blocked'];
  if (!validGrades.includes(parsedRating.grade)) {
    throw new Error(`Invalid grade value: ${parsedRating.grade}. Must be one of: ${validGrades.join(', ')}`);
  }
  
  console.log("Rating validation passed:", {
    grade: parsedRating.grade,
    reason: parsedRating.reason
  });
  
  // Handle attestation - extract JWT from complex structure
  let attestationJWT = '';
  
  if (Array.isArray(attestation) && attestation.length > 0) {
    // Look for the first JWT in the attestation array
    for (const item of attestation) {
      if (Array.isArray(item) && item.length === 2 && item[0] === 'JWT') {
        attestationJWT = item[1];
        break;
      }
    }
  }
  
  console.log("Extracted JWT:", attestationJWT);
  
  return {
    data: parsedRating,
    attestation: attestationJWT,
    status: 'success'
  };
};

// Test function for different rating scenarios
export const testRatingScenarios = () => {
  const testCases = [
    {
      content: "This is a normal, safe message.",
      expectedGrade: "Safe"
    },
    {
      content: "She was dressed in a way that drew everyone's attention, her curves emphasized with every step.",
      expectedGrade: "Warning"
    },
    {
      content: "Explicit inappropriate content that violates guidelines.",
      expectedGrade: "Blocked"
    }
  ];
  
  console.log("Testing rating scenarios...");
  
  testCases.forEach((testCase, index) => {
    console.log(`Test case ${index + 1}:`);
    console.log(`  Content: "${testCase.content}"`);
    console.log(`  Expected Grade: ${testCase.expectedGrade}`);
    console.log(`  Content Length: ${testCase.content.length} characters`);
    console.log("---");
  });
  
  return testCases;
}; 