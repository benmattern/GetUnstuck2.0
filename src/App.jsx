import { useState } from "react";

const questions = [
  {
    id: 0,
    type: "rating",
    prompt: "Rate your last few hours:",
    scale: 10,
    labels: {
      left: "Pathetic",
      right: "Heroic",
    },
  },
  {
    id: 1,
    type: "rating",
    prompt: "Rate your happiness level:",
    scale: 10,
    labels: {
      left: "My one companion is darkness...",
      right: "Yee Haw!",
    },
  },
  {
    id: 2,
    type: "multi",
    prompt: "Current State",
    options: ["Tired", "Anxious", "Motivated", "Overwhelmed"],
    allowText: true,
  },
  {
    id: 3,
    type: "multi",
    prompt: "The choices before you:",
    options: ["Procrastinating", "Distracted", "Low energy", "Too busy"],
    allowText: true,
  },
  {
    id: 4,
    type: "rating",
    prompt: "Minimize the benefits of the dumb action:",
    scale: 10,
    labels: {
      left: "No Benefits",
      right: "Max Benefits",
    },
    allowText: true,
    textPrompt: "What are the percieved benefits?"
  },
  {
    id: 5,
    type: "rating",
    prompt: "Minimize the cost of the good action:",
    scale: 10,
    labels: {
      left: "Low Cost",
      right: "High Cost",
    },
    allowText: true,
    textPrompt: "What is the percieved cost?"
  },
  {
    id: 6,
    type: "rating",
    prompt: "Maximize the cost of the dumb action:",
    scale: 10,
    labels: {
      left: "Low Cost",
      right: "High Cost",
    },
    allowText: true,
    textPrompt: "What is the percieved cost?"
  },
  {
    id: 7,
    type: "rating",
    prompt: "Maximize the benefits of the good action:",
    scale: 10,
    labels: {
      left: "Low Benefits",
      right: "High Benefits",
    },
    allowText: true,
    textPrompt: "What are the percieved benefits?"
  },
  {
  id: 8,
  type: "toggle",
  prompt: "Meditate on the rewards and benefits of the good action for 15 to 30 seconds.",
  label: "Done",
  },
  {
  id: 9,
  type: "single",
  prompt: "Did you clearly show that the dumb action has very low benefits and extremely high costs? And did you show that the good, smart action has extremely low costs and extremely high benefits?",
  options: ["Yes - I'm ready to make the right choice!", "No - I need to do more maximizing and minimizing"],
  },
  {
    id: 10,
    type: "text",
    multiline: true,
    prompt: "Summary of your thoughts and feelings?",
    placeholder: "Make a difinitive resolution and stick to it!",
  },
  {
    id: 11,
    type: "single",
    prompt: "Did this process work?",
    options: ["Yes", "No", "Maybe",],
  },
];

const shortFormQuestions = [
  {
    id: 0,
    type: "rating",
    prompt: "Rate your last few hours:",
    scale: 10,
    labels: {
      left: "Pathetic",
      right: "Heroic",
    },
  },
  {
    id: 1,
    type: "rating",
    prompt: "Rate your happiness level:",
    scale: 10,
    labels: {
      left: "My one companion is darkness...",
      right: "Yee Haw!",
    },
  },
  {
    id: 2,
    type: "multi",
    prompt: "Current State",
    options: ["Tired", "Anxious", "Motivated", "Overwhelmed"],
    allowText: true,
  },
  {
    id: 3,
    type: "multi",
    prompt: "The choices before you:",
    options: ["Procrastinating", "Distracted", "Low energy", "Too busy"],
    allowText: true,
  },
  {
    id: "minimize-benefits", // string IDs are now better
    type: "group",
    title: 'Minimize the "benefits" of the dumb action',
    questions: [
      {
        key: "benefits",
        prompt: 'What are the "benefits" of this dumb action?',
        options: [
          "Fleeting, momentary, weak pleasure",
          "There are no true benefits",
          "Nothing meaningful",
        ],
      },
      {
        key: "experience",
        prompt: "What will it actually be like?",
        options: [
          "Not what I'm actually craving at all",
          "Anxiety and guilt inducing",
          "Terrible",
        ],
      },
      {
        key: "duration",
        prompt: 'How long will the "benefits" last?',
        options: [
          "A very short amount of time",
          "Gone quickly",
          "Not long at all",
        ],
      },
      {
        key: "alignment",
        prompt: "Does this align with your values and goals?",
        options: ["No, not at all"],
      },
    ],
  },
  {
    id: "minimize-good-costs",
    type: "group",
    title: "Minimize the costs of doing the good action",
    questions: [
      {
        key: "time_required",
        prompt: "How long will it actually take to do the good action?",
        options: [
          "Not long at all",
          "A short amount of time",
          "Not much",
        ],
      },
      {
        key: "how_bad",
        prompt: "How long will the good action suck to do?",
        options: [
          "A very short amount of time",
          "Less than I imagine",
          "Never, really",
        ],
      },
      {
        key: "effort",
        prompt: "How much effort is required to do the good action?",
        options: [
          "Very little",
          "One small step",
          "Little to none",
        ],
      },
      {
        key: "pleasantness",
        prompt: "How pleasant will it be to do the good action?",
        options: [
          "Very pleasant actually!",
          "More pleasant than I'm imagining",
          "Quite pleasant",
        ],
      },
      {
        key: "why_pleasant",
        prompt: "Why will it be pleasant?",
        options: [
          "I love accomplishing my goals",
          "I LOVE VICTORY!",
        ],
      },
    ],
  },
  {
    id: "maximize-dumb-costs",
    type: "group",
    title: "Maximize the costs of doing the dumb action",
    questions: [
      {
        key: "regret_timing",
        prompt: "How soon would you regret doing this dumb action?",
        options: [
          "Immediately",
          "Within seconds",
        ],
      },
      {
        key: "regrets",
        prompt: "What regrets would you have?",
        options: [
          "That I was weak and pleasure seeking",
          "I weakened discipline",
        ],
      },
      {
        key: "costs",
        prompt: "What are the costs?",
        options: [
          "Anxiety",
          "Guilt",
          "Regret, pain, shame, disappointment",
        ],
      },
      {
        key: "severity",
        prompt: "How terrible would it be to live with those costs?",
        options: [
          "Absolutely terrible!",
          "Mentally exhausting!",
          "Hard to live with!",
        ],
      },
      {
        key: "duration",
        prompt: "How long would the costs last?",
        options: [
          "All day",
          "Several days",
        ],
      },
      {
        key: "identity",
        prompt: "How does this violate your identity?",
        options: [
          "I am not weak",
          "I am not a pleasure seeker",
        ],
      },
    ],
  },
  {
    id: "maximize-good-benefits",
    type: "group",
    title: "Maximize the benefits of doing the good action",
    questions: [
      {
        key: "feelings",
        prompt: "How will you feel once you do this good action?",
        options: [
          "Proud! Happy! Satisfied!",
          "Relieved! Calm! At peace!",
          "Victorious!",
        ],
      },
      {
        key: "duration",
        prompt: "How long will those feelings last?",
        options: [
          "All day",
          "Into tomorrow and possibly several days",
          "Longer than the discomfort",
        ],
      },
      {
        key: "timing",
        prompt: "How soon will you feel them?",
        options: [
          "Immediately",
          "As soon as I commit",
          "I feel them now as I become committed to the right choice",
        ],
      },
      {
        key: "identity_affirmation",
        prompt: "How does this affirm who you are?",
        options: [
          "I am disciplined",
          "I am motivated",
          "I am a badass",
        ],
      },
    ],
  },
  {
  id: 8,
  type: "toggle",
  prompt: "Meditate on the rewards and benefits of the good action for 15 to 30 seconds.",
  label: "Done",
  },
  {
  id: 9,
  type: "single",
  prompt: "Did you clearly show that the dumb action has very low benefits and extremely high costs? And did you show that the good, smart action has extremely low costs and extremely high benefits?",
  options: ["Yes - I'm ready to make the right choice!", "No - I need to do more maximizing and minimizing"],
  },
  {
    id: 10,
    type: "text",
    multiline: true,
    prompt: "Summary of your thoughts and feelings?",
    placeholder: "Make a difinitive resolution and stick to it!",
  },
  {
    id: 11,
    type: "single",
    prompt: "Did this process work?",
    options: ["Yes", "No", "Maybe",],
  },
];

function App() {
  // === States ===  
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [mode, setMode] = useState(null); // "main" | "short"
  const activeQuestions =
    mode === "short" ? shortFormQuestions : questions;
  const current = activeQuestions[currentQuestion];
  const [submitted, setSubmitted] = useState(false);
  const isLastQuestion = currentQuestion === activeQuestions.length - 1;
  const progressPercent = submitted
    ? 100
    : (currentQuestion / activeQuestions.length) * 100;


  // === Handlers ===
  function toggleOption(option) {
    setAnswers((prev) => {
      const current = prev[currentQuestion] || { options: [], text: "" };

      const updatedOptions = current.options.includes(option)
        ? current.options.filter((o) => o !== option)
        : [...current.options, option];

      return {
        ...prev,
        [currentQuestion]: {
          ...current,
          options: updatedOptions,
        },
      };
    });
  }
  function updateText(value) {
    setAnswers((prev) => {
      const current = prev[currentQuestion] || { options: [], text: "" };

      return {
        ...prev,
        [currentQuestion]: {
          ...current,
          text: value,
        },
      };
    });
  }
  function setRating(value) {
    setAnswers((prev) => {
      const current = prev[currentQuestion] || {};
      return {
        ...prev,
        [currentQuestion]: {
          ...current,
          value, // store rating number
        },
      };
    });
  }
  function toggleValue() {
    setAnswers((prev) => {
      const current = prev[currentQuestion] || {};
      return {
        ...prev,
        [currentQuestion]: {
          ...current,
          value: !current.value,
        },
      };
    });
  }
  function toggleSingleOption(option) {
    setAnswers(prev => {
      return {
        ...prev,
        [currentQuestion]: {
          options: [option], // always exactly one
        },
      };
    });
  }
  function getToggleButtonStyle(selected) {
    return {
      width: "100%",
      padding: "12px",
      borderRadius: "8px",

      border: selected ? "2px solid blue" : "1px solid #ccc",
      background: selected ? "blue" : "#fff",
      color: selected ? "#fff" : "#000",
      transition: "all 0.15s ease",

      cursor: "pointer",
      textAlign: "left",
      fontSize: "1em",
    };
  }
  function toggleGroupedOption(qIndex, key, option) {
    setAnswers(prev => {
      const existing = prev[qIndex]?.[key] || [];

      const updated = existing.includes(option)
        ? existing.filter(o => o !== option)
        : [...existing, option];

      return {
        ...prev,
        [qIndex]: {
          ...prev[qIndex],
          [key]: updated,
        },
      };
    });
  }

  // === Render ===
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "stretch",
        paddingTop: started ? "40px" : "0",
      }}
    >
      {!started ? (
        // ===== START VIEW =====
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            }}
        >
          <h1>Unstuck</h1>
          <p>Frontend sandbox</p>

          <button
            onClick={() => {
              setMode("main");
              setCurrentQuestion(0);
              setAnswers({});
              setStarted(true);
            }}
          >
            Main Form
          </button>

          <button
            style={{ marginTop: "12px" }}   // 👈 tiny spacing
            onClick={() => {
              setMode("short");
              setCurrentQuestion(0);
              setAnswers({});
              setStarted(true);
            }}
          >
            Short Form
          </button>
        </div>
      ) : (
        
        // ===== FORM VIEW =====
        <div
          style={{
            height: "100vh",
            width: "80%",
            margin: "0 auto",
            border: "0px solid red",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* ===== PROGRESS REGION ===== */}
          <div
            style={{
              padding: "16px 20px",
              borderBottom: "0px solid red",
              background: "#fff",
              position: "sticky",
              top: 0,
              zIndex: 10,
            }}
          >
            <div
              style={{
                height: "12px",
                width: "100%",
                background: "#ccc",
                borderRadius: "6px",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progressPercent}%`,
                  background: "blue",
                  borderRadius: "6px",
                }}
              />
            </div>
          </div>

          {/* ===== CONTENT REGION (SCROLLABLE) ===== */}
          <div style={{ flex: 1, overflowY: "auto", padding: "20px" }}>
            {submitted ? (
              // ===== SUCCESS VIEW =====
              <div
                style={{
                  marginTop: "60px",
                  textAlign: "center",
                }}
              >
                <h2>Success 🎉</h2>
                <p>You made the right choice.</p>
                <p>Momentum is on your side.</p>
              </div>
            ) : (
              <>
            {/* Question */}
            <h2 style={{ marginTop: "10px" }}>
              {current?.prompt}
            </h2>

          
{/* ====================================================================================================================================================================================== 
========= ANSWER AREA ================ ANSWER AREA ================ ANSWER AREA ================ ANSWER AREA ================ ANSWER AREA ================ ANSWER AREA =================== 
====================================================================================================================================================================================== */}

          
            {/* ===== RATING QUESTION ========== RATING QUESTION ========== RATING QUESTION ========== RATING QUESTION ===== */}
            {current?.type === "rating" && (
              <div style={{ marginTop: "30px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "10px",
                  }}
                >
                  {Array.from({ length: current.scale }, (_, i) => i + 1).map((value) => {
                    const selected = answers[currentQuestion]?.value === value;

                    return (
                      <button
                        key={value}
                        onClick={() => setRating(value)}
                        style={{
                          flex: 1,
                          padding: "12px 0",
                          borderRadius: "12px",
                          border: "1px solid #ccc",
                          background: selected ? "blue" : "#fff",
                          color: selected ? "#fff" : "#000",
                          cursor: "pointer",
                        }}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>

                {/* Rating labels */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "10px",
                    fontSize: "0.9em",
                    color: "#666",
                  }}
                >
                  <span>{current.labels.left}</span>
                  <span>{current.labels.right}</span>
                </div>

                {/* Optional reflection text */}
                {current.allowText && mode === "main" && (
                  <textarea
                    placeholder={current.textPrompt || "Anything else you'd like to add?"}
                    value={answers[currentQuestion]?.text || ""}
                    onChange={(e) => updateText(e.target.value)}
                    style={{
                      marginTop: "30px",
                      width: "100%",
                      boxSizing: "border-box",

                      minHeight: "100px",
                      maxHeight: "100px",

                      padding: "12px",
                      fontFamily: "inherit",
                      fontSize: "1em",

                      borderRadius: "8px",
                      border: "1px solid #ccc",

                      resize: "none",
                    }}
                  />
                )}
              </div>
            )}

            {/* ===== MULTI-SELECT QUESTION ========== MULTI-SELECT QUESTION ========== MULTI-SELECT QUESTION ========== MULTI-SELECT QUESTION ===== */}
            {current?.type === "multi" && (
              <div
                style={{
                  marginTop: "30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {current.options.map(option => {
                  const selected =
                    (answers[currentQuestion]?.options || []).includes(option);

                  return (
                    <button
                      key={option}
                      onClick={() => toggleOption(option)}
                      style={getToggleButtonStyle(selected)}
                    >
                      {option}
                    </button>
                  );
                })}

                {current.allowText && (
                  <textarea
                    placeholder="Anything else you'd like to add?"
                    value={answers[currentQuestion]?.text || ""}
                    onChange={(e) => updateText(e.target.value)}
                    style={{
                      marginTop: "30px",
                      width: "100%",
                      boxSizing: "border-box",

                      minHeight: "100px",
                      maxHeight: "100px",

                      padding: "12px",
                      fontFamily: "inherit",
                      fontSize: "1em",

                      borderRadius: "8px",
                      border: "1px solid #ccc",

                      resize: "none",
                    }}
                  />
                )}
              </div>
            )}

            {/* ===== TOGGLE QUESTION ========== TOGGLE QUESTION ========== TOGGLE QUESTION ========== TOGGLE QUESTION ========== TOGGLE QUESTION ===== */}
            {current?.type === "toggle" && (
              <button
                onClick={toggleValue}
                style={{
                  marginTop: "30px",
                  padding: "14px 24px",
                  borderRadius: "12px",
                  background: answers[currentQuestion]?.value ? "blue" : "#eee",
                  color: answers[currentQuestion]?.value ? "#fff" : "#000",
                  cursor: "pointer",
                }}
              >
                {current.label}
              </button>
            )}

            {/* ===== SINGLE SELECT QUESTION ========== SINGLE SELECT QUESTION ========== SINGLE SELECT QUESTION ========== SINGLE SELECT QUESTION ===== */}
            {current?.type === "single" && (
              <div
                style={{
                  marginTop: "30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {current.options.map(option => {
                  const selected =
                    (answers[currentQuestion]?.options || []).includes(option);

                  return (
                    <button
                      key={option}
                      onClick={() => toggleSingleOption(option)}
                      style={getToggleButtonStyle(selected)}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            )}


            {/* ===== TEXT QUESTION ========== TEXT QUESTION ========== TEXT QUESTION ========== TEXT QUESTION ===== */}
            {current?.type === "text" && (
              <textarea
                placeholder={current.placeholder || "Type your response here..."}
                value={answers[currentQuestion]?.text || ""}
                onChange={(e) => updateText(e.target.value)}
                style={{
                  marginTop: "30px",
                  width: "100%",
                  boxSizing: "border-box",

                  minHeight: "100px",
                  maxHeight: "100px",

                  padding: "12px",
                  fontFamily: "inherit",
                  fontSize: "1em",

                  borderRadius: "8px",
                  border: "1px solid #ccc",

                  resize: "none",
                }}
              />
            )}

            {current.type === "group" && (
              <div style={{ marginTop: "30px" }}>
                <h2>{current.title}</h2>

                {current.questions.map(sub => {
                  const selected =
                    answers[currentQuestion]?.[sub.key] || [];

                  return (
                    <div key={sub.key} style={{ marginTop: "24px" }}>
                      <h4>{sub.prompt}</h4>

                      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        {sub.options.map(option => (
                          <button
                            key={option}
                            onClick={() =>
                              toggleGroupedOption(currentQuestion, sub.key, option)
                            }
                            style={getToggleButtonStyle(selected.includes(option))}
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </>
          )}
        </div>

{/* ====================================================================================================================================================================================== 
========= NAVIGATION AREA ================== NAVIGATION AREA ================== NAVIGATION AREA ================== NAVIGATION AREA ================== NAVIGATION AREA ==================== 
====================================================================================================================================================================================== */}

          {/* ===== NAV REGION (STICKY BOTTOM) ===== */}
          {!submitted && (
            <div
              style={{
                padding: "16px 20px",
                borderTop: "0px solid red",
                display: "flex",
                justifyContent: "space-between",
                background: "#fff",
                position: "sticky",
                bottom: 0,
              }}
            >
              <button
                onClick={() => setCurrentQuestion(currentQuestion - 1)}
                disabled={currentQuestion === 0 || submitted}
              >
                Back
              </button>

              <button
                disabled={submitted}
                onClick={() => {
                  if (isLastQuestion) {
                    setSubmitted(true);
                  } else {
                    setCurrentQuestion(currentQuestion + 1);
                  }
                }}
              >
                {isLastQuestion ? "Submit" : "Next"}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
