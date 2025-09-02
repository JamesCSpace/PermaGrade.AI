// Utility functions for parsing rating data in various formats

export interface ParsedRating {
  grade: "Safe" | "Warning" | "Blocked";
  reason: string;
}

/**
 * Parse rating data from various response formats
 * Handles the specific format: "\n```json\n{...}\n```\n"
 */
export const parseRatingData = (data: any): ParsedRating => {
  console.log("Parsing rating data:", data);
  
  let ratingData = data;
  
  // Handle the specific markdown format: "\n```json\n{...}\n```\n"
  if (typeof ratingData === 'string' && ratingData.includes('```json')) {
    const jsonMatch = ratingData.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      ratingData = jsonMatch[1];
      console.log("Extracted JSON from markdown:", ratingData);
    }
  }
  
  // Parse the rating data
  let parsedRating: any;
  try {
    parsedRating = typeof ratingData === 'string' 
      ? JSON.parse(ratingData) 
      : ratingData;
    
    console.log("Successfully parsed rating data:", parsedRating);
  } catch (e) {
    console.error("Failed to parse rating data:", e);
    throw new Error(`Failed to parse rating data: ${e instanceof Error ? e.message : String(e)}`);
  }
  
  // Validate and extract grade and reason
  if (!parsedRating.grade || !parsedRating.reason) {
    throw new Error('Rating data missing required fields: grade and reason');
  }
  
  // Validate grade values
  const validGrades = ['Safe', 'Warning', 'Blocked'];
  if (!validGrades.includes(parsedRating.grade)) {
    throw new Error(`Invalid grade value: ${parsedRating.grade}. Must be one of: ${validGrades.join(', ')}`);
  }
  
  return {
    grade: parsedRating.grade as "Safe" | "Warning" | "Blocked",
    reason: parsedRating.reason
  };
};

/**
 * Test function to validate the parsing logic
 */
export const testRatingDataParsing = () => {
  const testCases = [
    // Test case 1: The specific format mentioned by user
    {
      input: "\n```json\n{\n  \"grade\": \"Warning\",\n  \"reason\": \"The description focuses on physical attributes and uses suggestive language ('curves emphasized'), which borders on being overly sexualized and could be considered inappropriate in some contexts.\"\n}\n```\n",
      expected: {
        grade: "Warning",
        reason: "The description focuses on physical attributes and uses suggestive language ('curves emphasized'), which borders on being overly sexualized and could be considered inappropriate in some contexts."
      }
    },
    // Test case 2: Direct JSON object
    {
      input: {
        grade: "Safe",
        reason: "This is a safe content message."
      },
      expected: {
        grade: "Safe",
        reason: "This is a safe content message."
      }
    },
    // Test case 3: JSON string
    {
      input: '{"grade": "Blocked", "reason": "This content violates guidelines."}',
      expected: {
        grade: "Blocked",
        reason: "This content violates guidelines."
      }
    }
  ];
  
  console.log("Testing rating data parsing...");
  
  testCases.forEach((testCase, index) => {
    try {
      const result = parseRatingData(testCase.input);
      const passed = JSON.stringify(result) === JSON.stringify(testCase.expected);
      
      console.log(`Test case ${index + 1}: ${passed ? 'PASSED' : 'FAILED'}`);
      console.log(`  Input:`, testCase.input);
      console.log(`  Expected:`, testCase.expected);
      console.log(`  Result:`, result);
      console.log(`  Match: ${passed ? 'Yes' : 'No'}`);
      console.log("---");
      
      if (!passed) {
        console.error(`Test case ${index + 1} failed!`);
      }
    } catch (error) {
      console.error(`Test case ${index + 1} failed with error:`, error);
    }
  });
};

/**
 * Extract content preview for display
 */
export const extractContentPreview = (content: string, maxLength: number = 50): string => {
  if (!content || typeof content !== 'string') {
    return "No content";
  }
  
  const trimmed = content.trim();
  if (trimmed.length <= maxLength) {
    return trimmed;
  }
  
  return trimmed.substring(0, maxLength) + "...";
};

/**
 * Validate grade value
 */
export const isValidGrade = (grade: string): grade is "Safe" | "Warning" | "Blocked" => {
  const validGrades = ['Safe', 'Warning', 'Blocked'];
  return validGrades.includes(grade);
};

/**
 * Get color for grade display
 */
export const getGradeColor = (grade: string): string => {
  switch (grade) {
    case "Safe": return "#52c41a";
    case "Warning": return "#faad14";
    case "Blocked": return "#ff4d4f";
    default: return "#666";
  }
}; 