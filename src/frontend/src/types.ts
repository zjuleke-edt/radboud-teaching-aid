export type MessageRole = "user" | "assistant";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

export type ToolCategory =
  | "LMS"
  | "Assessment"
  | "Engagement"
  | "Video"
  | "Survey"
  | "ePortfolio"
  | "Adaptive Practice"
  | "Skills Training";

export interface ToolInfo {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  useCases: string[];
}
