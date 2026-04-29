const TIP_RESPONSE =
  "That's a great question! For needs not covered by our current official tools, I recommend contacting the **Teaching Information Point (TIP)** at Radboud University. They can help you find the right solution or explore new tools that may be adopted in the future.";

interface ResponseRule {
  keywords: string[];
  response: string;
}

const RULES: ResponseRule[] = [
  {
    keywords: [
      "peer feedback",
      "peer review",
      "pitch",
      "presentation feedback",
    ],
    response:
      "For **peer feedback on presentations and pitches**, Radboud uses **Pitch2Peer**. It provides structured rubrics so students give consistent, constructive feedback on each other's work. You can configure criteria in advance and students receive both quantitative ratings and open comments.\n\nIf you want asynchronous written peer feedback on documents, consider **Brightspace Assignments** with a peer review setup — students can exchange and comment on each other's submissions directly in Brightspace.",
  },
  {
    keywords: [
      "digital test",
      "auto-grading",
      "autograding",
      "auto grade",
      "written exam",
      "exam",
      "digital exam",
      "online exam",
      "plagiarism",
      "anti-plagiarism",
    ],
    response:
      "For **digital testing and auto-grading**, Radboud offers two main tools:\n\n- **Ans** is ideal for high-stakes digital exams with open questions. It includes automatic grading for structured answers and built-in plagiarism detection. Great for formal assessments.\n- **Brightspace Quizzes** is better suited for formative tests, knowledge checks, and practice quizzes. It supports multiple-choice, true/false, and short-answer questions with automatic marking.\n\nFor math or statistics assessments with randomised exercises, consider **SOWISO** or **Grasple**, which both offer adaptive practice and track individual mastery.",
  },
  {
    keywords: [
      "interactive video",
      "interactive lecture",
      "h5p",
      "interactive content",
      "quiz in video",
      "questions in video",
    ],
    response:
      "To add **interactive elements to lecture recordings**, Radboud recommends **H5P** integrated in Brightspace. You can embed questions, hotspots, and branching scenarios directly inside a video. Students watch the lecture and answer questions at key moments.\n\nFor the video hosting itself, use **Kaltura** (for recordings you upload) or **Weblectures** (for lecture-room recordings). Both integrate with Brightspace so you can embed them in your course.",
  },
  {
    keywords: [
      "poll",
      "live quiz",
      "audience response",
      "wooclap",
      "student response",
      "word cloud",
      "live question",
      "clicker",
    ],
    response:
      "For **live polls and audience response** during lectures, Radboud uses **Wooclap**. You can run multiple-choice polls, word clouds, open questions, and image-based questions in real time. Students respond on their phones or laptops.\n\nWooclap is great for activating large groups and checking understanding during lectures. Results are displayed instantly and you can discuss them with the class.",
  },
  {
    keywords: [
      "anonymous feedback",
      "course evaluation",
      "student feedback",
      "evalytics",
      "course eval",
      "evaluation",
    ],
    response:
      "For **anonymous student feedback and course evaluations**, Radboud uses **Evalytics**. It allows you to set up standardised or custom questionnaires at mid-term or end of course. Responses are fully anonymous and results can be compared across cohorts.\n\nIf you need a quick ad-hoc anonymous survey, **LimeSurvey** is also available for simple questionnaires without requiring students to log in with their Radboud account.",
  },
  {
    keywords: [
      "group assignment",
      "group work",
      "group submission",
      "collaboration",
      "group feedback",
    ],
    response:
      "For **group assignments and feedback**, Brightspace offers several options:\n\n- **Brightspace Assignments** supports group submission, so all group members are linked to a single submission and can receive shared feedback.\n- **Brightspace Discussions** can be set up with group-specific boards for collaborative discussion and peer interaction.\n- For feedback specifically on group presentations, **Pitch2Peer** allows peers to evaluate each group's pitch using a structured rubric.",
  },
  {
    keywords: [
      "portfolio",
      "eportfolio",
      "portflow",
      "competency",
      "reflection",
      "reflective",
    ],
    response:
      "For **ePortfolios and competency tracking**, Radboud uses **Portflow**. Students collect evidence of their learning, write reflections, and link these to programme competencies. You can view and provide feedback on student portfolios directly in Portflow.\n\nPortflow is particularly useful in programmes with competency-based assessment or where reflective learning is a core part of the curriculum.",
  },
  {
    keywords: [
      "video assignment",
      "video submission",
      "kaltura",
      "record video",
      "student video",
    ],
    response:
      "For **video assignments and lecture recording**, Radboud uses **Kaltura** integrated with Brightspace. You can:\n\n- Ask students to record and submit video assignments via Kaltura in Brightspace\n- Record your own lectures and share them in your course\n- Stream videos with captions and analytics\n\nFor lecture-room recordings that are automatically published, see **Weblectures** — it integrates with Kaltura and provides searchable transcripts.",
  },
  {
    keywords: [
      "weblectures",
      "lecture recording",
      "recorded lecture",
      "transcript",
      "recording portal",
    ],
    response:
      "**Weblectures** is Radboud's portal for lecture recordings made in equipped classrooms. Key features:\n\n- Searchable transcripts so students can jump to specific topics\n- Chapter markers for easy navigation\n- Direct embedding into Brightspace courses\n\nRecordings are automatically available after your lecture if the room has recording facilities. You can also upload recordings manually via Kaltura.",
  },
  {
    keywords: [
      "adaptive",
      "adaptive exercise",
      "math",
      "mathematics",
      "statistics",
      "sowiso",
      "grasple",
      "practice exercise",
    ],
    response:
      "For **adaptive mathematics and statistics practice**, Radboud offers two tools:\n\n- **SOWISO** — ideal for statistics and quantitative reasoning courses. Randomised exercises with step-by-step feedback and progress tracking.\n- **Grasple** — focused on mathematics with worked examples, hints, and personalised learning paths. Good for courses where students need scaffolded support.\n\nBoth integrate with Brightspace and allow you to monitor individual student progress and identify who needs extra support.",
  },
  {
    keywords: [
      "survey",
      "questionnaire",
      "qualtrics",
      "limesurvey",
      "research survey",
      "data collection",
    ],
    response:
      "For **surveys and questionnaires**, Radboud provides two options:\n\n- **Qualtrics** — for research-grade surveys with complex branching logic, advanced reporting, and multi-page forms. Ideal for research data collection.\n- **LimeSurvey** — for simpler questionnaires where you need a quick, straightforward form. Students do not need to log in with their Radboud account.\n\nFor end-of-course feedback specifically, use **Evalytics** which is the official course evaluation system.",
  },
  {
    keywords: [
      "skills training",
      "traintool",
      "scenario",
      "video feedback",
      "professional skills",
      "communication skills",
    ],
    response:
      "For **scenario-based skills training**, Radboud uses **TrainTool**. Students record themselves performing a skill (e.g., a consultation, interview, or presentation) and receive structured feedback from peers and coaches via video.\n\nTrainTool is especially popular in health sciences, law, and communication programmes where professional skill development is central to the curriculum.",
  },
  {
    keywords: [
      "virtual classroom",
      "online session",
      "breakout room",
      "live online",
      "synchronous",
      "online meeting",
    ],
    response:
      "For **live online sessions**, Radboud uses the **Brightspace Virtual Classroom**. It is integrated directly into Brightspace and supports:\n\n- Screen sharing and presentation tools\n- Breakout rooms for small-group activities\n- Live polls and reactions\n- Session recording for later viewing\n\nThis is the official tool for synchronous online teaching at Radboud.",
  },
  {
    keywords: [
      "brightspace",
      "lms",
      "course",
      "gradebook",
      "content",
      "module",
      "learning management",
    ],
    response:
      "**Brightspace** is Radboud's central Learning Management System. Everything starts here — you can:\n\n- Organise course content into modules and units\n- Manage deadlines and the gradebook\n- Communicate with students via announcements and discussions\n- Link to all other Radboud tools (Ans, Kaltura, H5P, Wooclap, etc.)\n\nIf you are new to Brightspace, the Teaching Information Point (TIP) offers training sessions and self-service documentation.",
  },
  {
    keywords: [
      "discussion",
      "forum",
      "asynchronous",
      "online discussion",
      "debate",
    ],
    response:
      "For **asynchronous online discussion**, use **Brightspace Discussions**. You can create threaded forums where students respond to prompts, debate topics, or ask questions. Features include:\n\n- Group-specific boards\n- Subscription notifications for new posts\n- Grading discussions and providing feedback\n\nFor live Q&A during lectures, **Wooclap** lets students submit questions anonymously in real time.",
  },
];

export function getSimulatedResponse(userMessage: string): string {
  const lower = userMessage.toLowerCase();
  for (const rule of RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return rule.response;
    }
  }
  return TIP_RESPONSE;
}

export const PROMPT_STARTERS = [
  "How can I set up peer feedback for my students?",
  "What tool supports digital testing with auto-grading?",
  "How do I add interactive elements to my lecture recordings?",
  "Which tool is best for student polls and live quizzes?",
  "How can I collect anonymous student feedback?",
  "What options exist for group assignments and feedback?",
];
