import type { ToolInfo } from "../types";

export const TOOLS: ToolInfo[] = [
  {
    id: "brightspace",
    name: "Brightspace",
    category: "LMS",
    description:
      "Radboud's central learning management system for course content, communication, and assessment.",
    useCases: [
      "Organise course materials and modules",
      "Manage the gradebook and track student progress",
      "Run online discussions and announcements",
    ],
  },
  {
    id: "brightspace-assignments",
    name: "Brightspace Assignments",
    category: "Assessment",
    description:
      "Digital submission tool within Brightspace supporting file uploads, rubrics, and inline feedback.",
    useCases: [
      "Collect written reports and other file submissions",
      "Grade with structured rubrics and provide inline feedback",
      "Set up group submissions",
    ],
  },
  {
    id: "brightspace-quizzes",
    name: "Brightspace Quizzes",
    category: "Assessment",
    description:
      "Formative and summative quizzes within Brightspace with question pools and auto-grading.",
    useCases: [
      "Create knowledge checks and practice tests",
      "Use question pools for randomised assessments",
      "Auto-grade multiple-choice and true/false questions",
    ],
  },
  {
    id: "h5p",
    name: "H5P in Brightspace",
    category: "Engagement",
    description:
      "Interactive HTML5 content types embedded directly in Brightspace, including interactive video and drag-and-drop exercises.",
    useCases: [
      "Add quiz questions inside lecture videos",
      "Create drag-and-drop labelling activities",
      "Build branching scenario exercises",
    ],
  },
  {
    id: "kaltura",
    name: "Kaltura",
    category: "Video",
    description:
      "Video platform integrated with Brightspace for lecture capture, video assignments, and media management.",
    useCases: [
      "Record and share lecture videos",
      "Set up video assignment submissions",
      "Stream recorded Weblectures to students",
    ],
  },
  {
    id: "brightspace-discussions",
    name: "Brightspace Discussions",
    category: "LMS",
    description:
      "Asynchronous threaded discussion boards inside Brightspace for peer-to-peer and faculty–student dialogue.",
    useCases: [
      "Run structured debate or reflection exercises",
      "Support peer feedback threads",
      "Create a Q&A space for each module",
    ],
  },
  {
    id: "portflow",
    name: "Portflow",
    category: "ePortfolio",
    description:
      "ePortfolio platform for students to collect evidence, reflect on competencies, and share their learning journey.",
    useCases: [
      "Track competency development over time",
      "Enable reflective learning portfolios",
      "Share professional portfolios with external stakeholders",
    ],
  },
  {
    id: "pitch2peer",
    name: "Pitch2Peer",
    category: "Assessment",
    description:
      "Peer feedback platform specifically designed for presentations and pitches, with structured rubrics.",
    useCases: [
      "Organise structured peer review of student presentations",
      "Collect quantitative and qualitative feedback from peers",
      "Support iterative improvement of pitch skills",
    ],
  },
  {
    id: "traintool",
    name: "TrainTool",
    category: "Skills Training",
    description:
      "Video-based skills training platform for scenario-based learning and professional skills assessment.",
    useCases: [
      "Practice communication or clinical skills via video scenarios",
      "Collect peer and coach feedback on recorded performances",
      "Track progress across skills training cycles",
    ],
  },
  {
    id: "virtual-classroom",
    name: "Brightspace Virtual Classroom",
    category: "LMS",
    description:
      "Integrated live online session tool within Brightspace supporting breakout rooms, polls, and screen sharing.",
    useCases: [
      "Host synchronous online lectures and tutorials",
      "Use breakout rooms for small-group activities",
      "Record sessions for students who cannot attend live",
    ],
  },
  {
    id: "ans",
    name: "Ans",
    category: "Assessment",
    description:
      "Digital testing platform for high-stakes exams with support for open questions, auto-grading, and anti-plagiarism.",
    useCases: [
      "Conduct digital written exams with open questions",
      "Auto-grade structured answers and provide instant feedback",
      "Detect plagiarism in student submissions",
    ],
  },
  {
    id: "sowiso",
    name: "SOWISO",
    category: "Adaptive Practice",
    description:
      "Adaptive math and statistics practice platform with randomised exercises and step-by-step feedback.",
    useCases: [
      "Provide adaptive practice for mathematics or statistics courses",
      "Offer immediate step-by-step hints",
      "Track individual student mastery over time",
    ],
  },
  {
    id: "grasple",
    name: "Grasple",
    category: "Adaptive Practice",
    description:
      "Adaptive exercise platform for mathematics with worked examples, hints, and personalised learning paths.",
    useCases: [
      "Create adaptive maths exercise sets",
      "Provide worked examples and scaffolded hints",
      "Monitor class progress and identify struggling students",
    ],
  },
  {
    id: "wooclap",
    name: "Wooclap",
    category: "Engagement",
    description:
      "Interactive audience response system for live polls, word clouds, quizzes, and Q&A during lectures.",
    useCases: [
      "Run live polls and quizzes during lectures",
      "Generate word clouds to gauge student understanding",
      "Collect anonymous questions from large groups",
    ],
  },
  {
    id: "evalytics",
    name: "Evalytics",
    category: "Survey",
    description:
      "Course evaluation platform for collecting anonymous student feedback at the end of a course or module.",
    useCases: [
      "Run mid-term or end-of-course evaluations",
      "Collect anonymous qualitative and quantitative feedback",
      "Compare results across cohorts and years",
    ],
  },
  {
    id: "qualtrics",
    name: "Qualtrics",
    category: "Survey",
    description:
      "Advanced survey platform for research and complex data collection with sophisticated branching logic.",
    useCases: [
      "Design research-grade surveys with complex skip logic",
      "Collect and analyse quantitative research data",
      "Build multi-page forms with conditional questions",
    ],
  },
  {
    id: "limesurvey",
    name: "LimeSurvey",
    category: "Survey",
    description:
      "Open-source survey tool for straightforward questionnaires and data collection.",
    useCases: [
      "Create simple student or staff questionnaires",
      "Collect feedback without requiring a Radboud account",
      "Export results to Excel for analysis",
    ],
  },
  {
    id: "weblectures",
    name: "Weblectures",
    category: "Video",
    description:
      "Radboud's lecture recording portal offering searchable transcripts, chapter markers, and Brightspace integration.",
    useCases: [
      "Publish recorded lectures for asynchronous viewing",
      "Allow students to search within lecture transcripts",
      "Embed recordings directly into Brightspace courses",
    ],
  },
];
