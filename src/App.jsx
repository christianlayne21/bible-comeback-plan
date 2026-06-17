import { useState } from "react";

const TRANSLATIONS = {
  "simple": { name: "NLT", reason: "It reads like a conversation, not a lecture. That's exactly what you need right now." },
  "balanced": { name: "NIV", reason: "It's clear and accurate without feeling stiff. Easy to read daily without losing meaning." },
  "accurate": { name: "CSB", reason: "It's word-for-word accurate but still readable — a strong balance for someone rebuilding." },
  "wordforword": { name: "ESV", reason: "It stays close to the original text. Good if you want to study carefully as you rebuild." },
  "traditional": { name: "NKJV", reason: "The literary quality of the King James without the archaic language barrier." }
};

const BOOKS = {
  "gospels": {
    name: "The Gospel of John",
    start: "John 1:1–5",
    reason: "Start with John. Read it as someone who needs to re-meet Jesus — not just remember facts about Him. Pay attention to how He responds to people who are failing, hiding, or caught in something they can't fix. That's the evidence you're looking for."
  },
  "psalms": {
    name: "Psalms",
    start: "Psalm 34",
    reason: "Start with Psalm 34. Read one psalm at a time — slowly. Psalms are prayers written by people who felt exactly where you feel right now. You're not going to learn information. You're going to find out you're not alone in this."
  },
  "acts": {
    name: "Acts",
    start: "Acts 1",
    reason: "Start at Acts 1. Read it like a story with momentum. The early church was built by people who had recently failed, doubted, and hidden. Watch what God does with them anyway."
  },
  "ecclesiastes": {
    name: "Ecclesiastes",
    start: "Ecclesiastes 1",
    reason: "This is the most honest book in the Bible about what life actually feels like when God feels distant. You're allowed to sit with these questions. That's what the book is for."
  },
  "epistles": {
    name: "Romans 8",
    start: "Romans 8:1",
    reason: "Start with Romans 8 — not chapter 1. You need to know what's already true about you before anything else lands. Read it slowly. Read verse 1 out loud first. 'No condemnation.' Let that land."
  }
};

const SHAME_STATEMENTS = {
  "over_a_year_shame": "You've been away a long time. But the Spirit didn't leave when you did — He's described as a permanent seal, not a visitor who comes and goes based on your performance. Psalm 139:7 asks, 'Where can I go from your Spirit?' The answer is nowhere. He's present. The return isn't a negotiation — it's a step. The Prodigal Son didn't write an apology letter before he started walking home. He just turned around. This plan is your first step.",
  "over_a_year_start": "You've been away a long time — and the longer you've been gone, the heavier coming back feels. But here's the thing: the Spirit is still there. He's described as a permanent seal. The distance you feel isn't God stepping back. It's you being out of sync with where He already is. This plan is how you close that gap — one small step at a time.",
  "recent_shame": "You haven't been gone long — but shame has made it feel longer than it is. The Spirit didn't leave. He's described as a permanent seal. Romans 8:1 says there is no condemnation for those in Christ — not 'no condemnation for those who feel close.' The feeling follows the return, not the other way around.",
  "feeling_nothing": "That numbness isn't a verdict on your faith. It's what happens when shame has been running the show. Romans 8:1 says there is no condemnation for those in Christ Jesus — not 'no condemnation for those who feel spiritual.' The Spirit isn't pacing in heaven with a clipboard. He's present. Start anyway. The feeling follows the action.",
  "miss_quit": "One missed day isn't failure. It's the second missed day where the spiral starts — 'I already broke it, so what's the point.' This plan has a built-in rule for exactly that moment — and it's the most important part of your whole system. Decide the recovery plan now, before you need it.",
  "phone_wins": "Your phone has been winning — not because it's more powerful than God, but because it's faster relief. Every time you thought about opening your Bible, your brain ran a quick calculation: face how long it's been, or scroll and feel nothing. The scroll won every time. This plan changes the arena, not just the intention.",
  "busy_no_start": "You didn't drift because you stopped loving God. Life filled the time and you never rebuilt around it. And now the longer you wait, the harder starting feels. That's exactly what this plan solves. You don't need a perfect setup. You need three decisions made tonight so tomorrow morning there's nothing left to figure out.",
  "default": "You're not here because you have it together. You're here because something in you knows it's time to turn around. That's already the most important step. The Spirit hasn't gone anywhere. The return isn't a long road back — it's just opening the door."
};

const PHONE_WARNINGS = {
  "wake_up": "Your phone is getting your first attention every morning — which means it's been spending down your willpower before you've even opened your Bible. Your anchor has to happen before your phone enters the picture. The plan below is built around that.",
  "morning_routine": "Your phone is getting your attention right when your brain is most open. That window — right after waking up — was designed for you to receive Scripture, not notifications. Your anchor needs to happen before the first scroll.",
  "throughout_day": "Your phone has become your default response to discomfort — boredom, anxiety, guilt. That's not a character flaw. That's a trained response. The system below replaces the trigger, not just the behavior.",
  "evening": "Your phone is getting your evening wind-down time — which means it's competing directly with the reading anchor you're about to set. The plan below gives you something to protect that window with.",
  "before_bed": "Your phone is getting your last attention every night — which means it's what your mind is anchored to when you fall asleep. The plan below gives you something different to end the day with."
};

const SUCCESS_LINES = {
  "showed_up": "That's your only metric this week. Not how it felt. Not how much you got out of it. Whether you showed up. That's it.",
  "felt_something": "That's a valid goal — and it happens more often than you'd expect when the system is running. But don't chase the feeling. Let it find you while you show up.",
  "didnt_quit": "That's the most important win you can get this week. Use the never-miss-twice rule. That's what this week is actually for.",
  "looking_forward": "That's what this whole system is designed to build. It won't happen on day one. It might happen on day five or day twelve. Keep going until it does."
};

const MICRO_PLANS = {
  "one_verse": [
    { day: 1, task: "Read your starting verse out loud. That's it." },
    { day: 2, task: "Read it again. Notice one word you didn't before." },
    { day: 3, task: "Read the next verse. You're building now." },
    { day: 4, task: "Read a short paragraph slowly." },
    { day: 5, task: "Before you read, pray one sentence: \"Open my eyes.\"" },
    { day: 6, task: "Write one thing down after you read. One line." },
    { day: 7, task: "You've been back for a week. Don't stop." }
  ],
  "few_minutes": [
    { day: 1, task: "Read for five minutes. Stop at five even if you want more." },
    { day: 2, task: "Same. Same spot. Same time." },
    { day: 3, task: "Add one sentence of prayer before you start." },
    { day: 4, task: "Write one thing that stood out afterward." },
    { day: 5, task: "Read until something stops you. Sit with it." },
    { day: 6, task: "Notice what's changing — peace, reactions, anything. Write it down." },
    { day: 7, task: "You have a week. Now protect it." }
  ],
  "chapter": [
    { day: 1, task: "Read one chapter. Notice how God responds to people in it." },
    { day: 2, task: "Read the same chapter again. You'll see something you missed." },
    { day: 3, task: "Move forward. Read the next chapter slowly." },
    { day: 4, task: "Before you read, pray: \"Show me what's true about You today.\"" },
    { day: 5, task: "Write down one thing that exposed something in you. That's the Bible working." },
    { day: 6, task: "Read for evidence, not inspiration. Look for God's posture toward people who fail." },
    { day: 7, task: "One week. Keep going." }
  ]
};

const SHAME_OVERRIDES = [
  "You don't have to feel ready. The Prodigal Son was still a mess when he started walking. The feeling catches up after the decision, not before it.",
  "God doesn't want the version of you with a 305-day streak. He's calling the version of you who is hiding to turn around and come home. Open the book.",
  "The enemy doesn't need you to walk away completely. He just needs you to wait one more day. Don't give him day two.",
  "Peter denied Jesus three times. Jesus went looking for him. He's not waiting for you to clean up first. He's already there.",
  "If it feels boring right now — that's not Scripture being dead. That's your brain coming down from constant stimulation. Stay for your minimum. Then stop. That counts."
];

const questions = [
  {
    id: "howLong",
    question: "How long has it been since you read your Bible consistently?",
    options: [
      { value: "recent", label: "Less than a month" },
      { value: "few_months", label: "1–6 months" },
      { value: "under_year", label: "6 months to a year" },
      { value: "over_a_year", label: "Over a year" },
      { value: "cant_remember", label: "I honestly can't remember" }
    ]
  },
  {
    id: "causedDrift",
    question: "What do you think caused the drift?",
    options: [
      { value: "sin_shame", label: "Sin crept in and shame made me hide" },
      { value: "life_busy", label: "Life just got busier and I never rebuilt" },
      { value: "lost_community", label: "I lost my community and motivation followed" },
      { value: "no_habit", label: "I never really had a consistent habit to begin with" },
      { value: "dont_know", label: "I honestly don't know" }
    ]
  },
  {
    id: "biggestObstacle",
    question: "What's your biggest obstacle right now?",
    options: [
      { value: "shame", label: "Shame about how long it's been" },
      { value: "where_to_start", label: "I don't know where to start" },
      { value: "phone_wins", label: "My phone always wins" },
      { value: "too_busy", label: "Life is too busy" },
      { value: "miss_quit", label: "I start and then miss a day and quit" },
      { value: "feel_nothing", label: "I read but feel nothing" }
    ]
  },
  {
    id: "readingCapacity",
    question: "How much reading feels realistic right now?",
    options: [
      { value: "one_verse", label: "One verse" },
      { value: "few_minutes", label: "A few minutes" },
      { value: "paragraph", label: "One paragraph" },
      { value: "chapter", label: "One chapter" },
      { value: "dont_know", label: "I honestly don't know" }
    ]
  },
  {
    id: "readingStyle",
    question: "Which reading style feels easiest for you right now?",
    options: [
      { value: "simple", label: "Simple and clear" },
      { value: "balanced", label: "Balanced and readable" },
      { value: "accurate", label: "Accurate but accessible" },
      { value: "wordforword", label: "More word-for-word" },
      { value: "traditional", label: "Traditional and literary" }
    ]
  },
  {
    id: "interest",
    question: "Which sounds most interesting to you right now? Be honest, not spiritual.",
    options: [
      { value: "gospels", label: "Re-meeting Jesus — Gospels" },
      { value: "psalms", label: "Raw honest prayers from people who felt far from God — Psalms" },
      { value: "acts", label: "The courage of the early church — Acts" },
      { value: "ecclesiastes", label: "Honest questions about meaning and life — Ecclesiastes" },
      { value: "epistles", label: "Paul's letters on grace, identity, and the Christian life — Epistles" }
    ]
  },
  {
    id: "phoneTime",
    question: "When do you usually reach for your phone first?",
    options: [
      { value: "wake_up", label: "First thing when I wake up — before I even get up" },
      { value: "morning_routine", label: "During my morning routine — coffee, breakfast" },
      { value: "throughout_day", label: "Throughout the day whenever I'm bored or anxious" },
      { value: "evening", label: "In the evening after work" },
      { value: "before_bed", label: "Before bed" }
    ]
  },
  {
    id: "readingWindow",
    question: "When do you have the most realistic window to read?",
    options: [
      { value: "early_morning", label: "First thing in the morning before anything else" },
      { value: "morning_routine", label: "During my morning routine — coffee, breakfast" },
      { value: "lunch", label: "Lunch break" },
      { value: "after_work", label: "After work or early evening" },
      { value: "before_bed", label: "Before bed" },
      { value: "dont_know", label: "I genuinely don't know" }
    ]
  },
  {
    id: "successMetric",
    question: "What would convince you this is working after 7 days?",
    options: [
      { value: "showed_up", label: "I read every day even when I didn't feel like it" },
      { value: "felt_something", label: "I felt something — even once" },
      { value: "didnt_quit", label: "I didn't quit after missing a day" },
      { value: "looking_forward", label: "I started looking forward to it" }
    ]
  }
];

const READING_WINDOW_LABELS = {
  "early_morning": "first thing in the morning",
  "morning_routine": "during your morning routine",
  "lunch": "at lunch",
  "after_work": "after work",
  "before_bed": "before bed",
  "dont_know": "at a consistent time each day"
};

function getShameKey(answers) {
  const { howLong, biggestObstacle } = answers;
  if ((howLong === "over_a_year" || howLong === "cant_remember") && biggestObstacle === "shame") return "over_a_year_shame";
  if ((howLong === "over_a_year" || howLong === "cant_remember") && biggestObstacle === "where_to_start") return "over_a_year_start";
  if (biggestObstacle === "feel_nothing") return "feeling_nothing";
  if (biggestObstacle === "miss_quit") return "miss_quit";
  if (biggestObstacle === "phone_wins") return "phone_wins";
  if ((howLong === "recent" || howLong === "few_months") && biggestObstacle === "shame") return "recent_shame";
  if (biggestObstacle === "too_busy" || biggestObstacle === "where_to_start") return "busy_no_start";
  return "default";
}

function getMicroPlan(capacity) {
  if (capacity === "one_verse" || capacity === "paragraph") return "one_verse";
  if (capacity === "chapter") return "chapter";
  return "few_minutes";
}

function getCapacityLabel(capacity) {
  const labels = {
    "one_verse": "one verse",
    "few_minutes": "5 minutes",
    "paragraph": "one paragraph",
    "chapter": "one chapter",
    "dont_know": "one verse"
  };
  return labels[capacity] || "one verse";
}

export default function BibleComebackPlan() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [email, setEmail] = useState("");
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const [shameIndex, setShameIndex] = useState(0);
  const [copied, setCopied] = useState(false);
async function handleEmailSubmit() {
  if (!email) return;
  try {
    await fetch("https://api.convertkit.com/v3/forms/9577836/subscribe", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        api_key: "rgRkrn8ysl9J_yZVloSs4w",
        email: email,
        fields: {
          biggest_obstacle: answers.biggestObstacle,
          interest: answers.interest,
          how_long: answers.howLong
        }
      })
    });
    setEmailSubmitted(true);
  } catch (error) {
    setEmailSubmitted(true);
  }
}
  const [planGenerated, setPlanGenerated] = useState(false);

  const currentQuestion = questions[step];
  const totalSteps = questions.length;
  const isLastQuestion = step === totalSteps - 1;

  function handleAnswer(value) {
    const newAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(newAnswers);
    if (isLastQuestion) {
      setPlanGenerated(true);
    } else {
      setStep(step + 1);
    }
  }

  function handleBack() {
    if (step > 0) setStep(step - 1);
  }

  function nextShameOverride() {
    setShameIndex((shameIndex + 1) % SHAME_OVERRIDES.length);
  }

  function handleCopy() {
    const plan = generatePlanText();
    navigator.clipboard.writeText(plan).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  function generatePlanText() {
    const translation = TRANSLATIONS[answers.readingStyle];
    const book = BOOKS[answers.interest];
    const window = READING_WINDOW_LABELS[answers.readingWindow];
    const capacity = getCapacityLabel(answers.readingCapacity);
    return `MY BIBLE COMEBACK PLAN
———————————————
Translation: ${translation?.name || "NLT"}
Book: ${book?.name || "Gospel of John"}
Starting verse: ${book?.start || "John 1:1"}
My anchor: ${window}
My phone rule: Out of the room — not silenced, not face-down. Out.
Normal day: Read ${capacity} ${window}
Hard day: One verse. Same spot. Still counts.
My miss-a-day rule: Never miss twice. Day two is non-negotiable.
For the next 7 days: Don't optimize. Obey the plan.

"I'm not recreating who I was. I'm starting something new. Today is day one."`;
  }

  if (planGenerated) {
    const shameKey = getShameKey(answers);
    const translation = TRANSLATIONS[answers.readingStyle] || TRANSLATIONS["simple"];
    const book = BOOKS[answers.interest] || BOOKS["gospels"];
    const phoneWarning = PHONE_WARNINGS[answers.phoneTime] || PHONE_WARNINGS["wake_up"];
    const successLine = SUCCESS_LINES[answers.successMetric] || SUCCESS_LINES["showed_up"];
    const microPlanKey = getMicroPlan(answers.readingCapacity);
    const microPlan = MICRO_PLANS[microPlanKey];
    const window = READING_WINDOW_LABELS[answers.readingWindow] || "at a consistent time";
    const capacity = getCapacityLabel(answers.readingCapacity);

    return (
      <div style={{ minHeight: "100vh", background: "#0f1117", color: "#e8e4d9", fontFamily: "'Georgia', serif", padding: "0" }}>
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600&display=swap');
          * { box-sizing: border-box; margin: 0; padding: 0; }
          .plan-container { max-width: 720px; margin: 0 auto; padding: 40px 24px 80px; }
          .plan-header { text-align: center; padding: 48px 0 40px; border-bottom: 1px solid #2a2d38; margin-bottom: 40px; }
          .plan-badge { display: inline-block; background: #c8a96e22; border: 1px solid #c8a96e55; color: #c8a96e; font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; padding: 6px 14px; border-radius: 100px; margin-bottom: 20px; }
          .plan-title { font-family: 'Playfair Display', serif; font-size: clamp(28px, 5vw, 42px); font-weight: 700; line-height: 1.15; color: #f0ece0; margin-bottom: 12px; }
          .plan-subtitle { font-family: 'Inter', sans-serif; font-size: 15px; color: #8a8a9a; line-height: 1.6; }
          .section { margin-bottom: 32px; }
          .section-label { font-family: 'Inter', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 2.5px; text-transform: uppercase; color: #c8a96e; margin-bottom: 12px; }
          .card { background: #16191f; border: 1px solid #2a2d38; border-radius: 12px; padding: 24px; }
          .card-gold { background: #16191f; border: 1px solid #c8a96e44; border-radius: 12px; padding: 24px; }
          .shame-text { font-family: 'Georgia', serif; font-size: 16px; line-height: 1.8; color: #d4cfc2; font-style: italic; }
          .translation-name { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 700; color: #c8a96e; margin-bottom: 4px; }
          .translation-reason { font-family: 'Inter', sans-serif; font-size: 14px; color: #8a8a9a; line-height: 1.6; }
          .book-name { font-family: 'Playfair Display', serif; font-size: 22px; font-weight: 700; color: #f0ece0; margin-bottom: 4px; }
          .book-start { font-family: 'Inter', sans-serif; font-size: 12px; font-weight: 600; letter-spacing: 1.5px; color: #c8a96e; text-transform: uppercase; margin-bottom: 12px; }
          .book-reason { font-family: 'Georgia', serif; font-size: 15px; line-height: 1.75; color: #b0aba0; }
          .system-row { display: flex; flex-direction: column; gap: 12px; }
          .system-item { display: flex; align-items: flex-start; gap: 12px; }
          .system-dot { width: 6px; height: 6px; background: #c8a96e; border-radius: 50%; margin-top: 7px; flex-shrink: 0; }
          .system-text { font-family: 'Inter', sans-serif; font-size: 15px; color: #d4cfc2; line-height: 1.6; }
          .system-label { font-weight: 600; color: #e8e4d9; }
          .day-grid { display: flex; flex-direction: column; gap: 8px; }
          .day-row { display: flex; gap: 14px; align-items: flex-start; padding: 12px 0; border-bottom: 1px solid #1e2128; }
          .day-row:last-child { border-bottom: none; }
          .day-num { font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 700; color: #c8a96e; letter-spacing: 1px; min-width: 36px; padding-top: 2px; }
          .day-task { font-family: 'Inter', sans-serif; font-size: 14px; color: #b0aba0; line-height: 1.55; }
          .rule-box { background: #0d0f14; border-left: 3px solid #c8a96e; padding: 16px 20px; border-radius: 0 8px 8px 0; margin-top: 16px; }
          .rule-text { font-family: 'Inter', sans-serif; font-size: 13px; color: #8a8a9a; line-height: 1.65; font-style: italic; }
          .failure-grid { display: flex; flex-direction: column; gap: 0; }
          .failure-row { display: grid; grid-template-columns: 80px 1fr; gap: 16px; padding: 14px 0; border-bottom: 1px solid #1e2128; align-items: start; }
          .failure-row:last-child { border-bottom: none; }
          .failure-label { font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; color: #c8a96e; text-transform: uppercase; padding-top: 1px; }
          .failure-task { font-family: 'Inter', sans-serif; font-size: 14px; color: #b0aba0; line-height: 1.55; }
          .phone-warning { font-family: 'Inter', sans-serif; font-size: 14px; color: #b0aba0; line-height: 1.7; }
          .tonight-box { background: #c8a96e12; border: 1px solid #c8a96e44; border-radius: 12px; padding: 24px; }
          .tonight-title { font-family: 'Playfair Display', serif; font-size: 20px; font-weight: 700; color: #c8a96e; margin-bottom: 16px; }
          .tonight-steps { display: flex; flex-direction: column; gap: 10px; }
          .tonight-step { display: flex; gap: 12px; align-items: flex-start; }
          .tonight-num { font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 700; color: #c8a96e; min-width: 20px; padding-top: 2px; }
          .tonight-text { font-family: 'Inter', sans-serif; font-size: 15px; color: #d4cfc2; line-height: 1.55; }
          .shame-btn { width: 100%; background: #16191f; border: 1px solid #c8a96e55; color: #c8a96e; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500; padding: 14px 20px; border-radius: 10px; cursor: pointer; transition: all 0.2s; text-align: left; }
          .shame-btn:hover { background: #1e2230; border-color: #c8a96e; }
          .shame-response { font-family: 'Georgia', serif; font-size: 15px; line-height: 1.8; color: #d4cfc2; font-style: italic; padding: 20px; background: #0d0f14; border-radius: 10px; margin-top: 12px; }
          .success-line { font-family: 'Inter', sans-serif; font-size: 14px; color: #8a8a9a; line-height: 1.65; }
          .closing-card { background: #0d0f14; border: 1px solid #2a2d38; border-radius: 12px; padding: 32px; text-align: center; margin-top: 40px; }
          .closing-quote { font-family: 'Playfair Display', serif; font-size: clamp(18px, 3vw, 22px); font-style: italic; color: #c8a96e; line-height: 1.5; margin-bottom: 8px; }
          .closing-sub { font-family: 'Inter', sans-serif; font-size: 13px; color: #5a5a6a; }
          .action-btns { display: flex; gap: 12px; flex-wrap: wrap; margin-top: 24px; justify-content: center; }
          .btn-primary { background: #c8a96e; color: #0f1117; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 600; padding: 13px 24px; border-radius: 8px; border: none; cursor: pointer; transition: all 0.2s; }
          .btn-primary:hover { background: #d4b87a; }
          .btn-secondary { background: transparent; color: #c8a96e; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 500; padding: 13px 24px; border-radius: 8px; border: 1px solid #c8a96e55; cursor: pointer; transition: all 0.2s; }
          .btn-secondary:hover { background: #c8a96e12; }
          .email-row { display: flex; gap: 10px; margin-top: 16px; flex-wrap: wrap; }
          .email-input { flex: 1; min-width: 200px; background: #16191f; border: 1px solid #2a2d38; color: #e8e4d9; font-family: 'Inter', sans-serif; font-size: 14px; padding: 12px 16px; border-radius: 8px; outline: none; }
          .email-input:focus { border-color: #c8a96e55; }
          .email-input::placeholder { color: #4a4a5a; }
          .email-submitted { font-family: 'Inter', sans-serif; font-size: 14px; color: #c8a96e; margin-top: 12px; }
          .divider { border: none; border-top: 1px solid #1e2128; margin: 8px 0; }
          @media (max-width: 480px) {
            .plan-container { padding: 24px 16px 60px; }
            .card, .card-gold { padding: 18px; }
            .failure-row { grid-template-columns: 70px 1fr; }
          }
        `}</style>

        <div className="plan-container">
          <div className="plan-header">
            <div className="plan-badge">Your Personal Plan</div>
            <h1 className="plan-title">The Bible Comeback Plan</h1>
            <p className="plan-subtitle">Built for exactly where you are right now.</p>
          </div>

          {/* Shame Statement */}
          <div className="section">
            <div className="section-label">Before You Begin</div>
            <div className="card-gold">
              <p className="shame-text">{SHAME_STATEMENTS[shameKey]}</p>
            </div>
          </div>

          {/* Phone Warning */}
          <div className="section">
            <div className="section-label">Your Phone Situation</div>
            <div className="card">
              <p className="phone-warning">{phoneWarning}</p>
            </div>
          </div>

          {/* Translation */}
          <div className="section">
            <div className="section-label">Your Translation</div>
            <div className="card">
              <div className="translation-name">{translation.name}</div>
              <div className="translation-reason">{translation.reason}</div>
            </div>
          </div>

          {/* Starting Book */}
          <div className="section">
            <div className="section-label">Where to Start</div>
            <div className="card">
              <div className="book-name">{book.name}</div>
              <div className="book-start">Start at {book.start}</div>
              <p className="book-reason">{book.reason}</p>
            </div>
          </div>

          {/* Daily System */}
          <div className="section">
            <div className="section-label">Your Daily System</div>
            <div className="card">
              <div className="system-row">
                <div className="system-item">
                  <div className="system-dot"></div>
                  <div className="system-text"><span className="system-label">Your anchor:</span> {window}</div>
                </div>
                <div className="system-item">
                  <div className="system-dot"></div>
                  <div className="system-text"><span className="system-label">Your spot:</span> Wherever you read — phone stays out of the room. Not silenced. Not face-down. Out of the room.</div>
                </div>
                <div className="system-item">
                  <div className="system-dot"></div>
                  <div className="system-text"><span className="system-label">Day one assignment:</span> Open {book.start}. Read it slowly, out loud if you can. Then stop. That's day one.</div>
                </div>
                {answers.biggestObstacle === "shame" && (
                  <div className="system-item">
                    <div className="system-dot"></div>
                    <div className="system-text" style={{fontStyle:"italic",color:"#8a8a9a"}}>Because shame is your biggest obstacle — your goal this week is not to feel impressive. It's to return without hiding. One verse counts. Showing up counts.</div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Failure-Proof Version */}
          <div className="section">
            <div className="section-label">Failure-Proof Mode</div>
            <div className="card">
              <div className="failure-grid">
                <div className="failure-row">
                  <div className="failure-label">Normal day</div>
                  <div className="failure-task">Read {capacity} {window} in your reading spot.</div>
                </div>
                <div className="failure-row">
                  <div className="failure-label">Hard day</div>
                  <div className="failure-task">Read one verse. Same spot. That still counts. The system is still running.</div>
                </div>
              </div>
            </div>
          </div>

          {/* 7 Day Plan */}
          <div className="section">
            <div className="section-label">Your 7-Day Micro-Plan</div>
            <div className="card">
              <div className="day-grid">
                {microPlan.map(({ day, task }) => (
                  <div className="day-row" key={day}>
                    <div className="day-num">DAY {day}</div>
                    <div className="day-task">{task}</div>
                  </div>
                ))}
              </div>
              <div className="rule-box">
                <p className="rule-text">For the next seven days — don't optimize. Don't switch books. Don't change translations. Don't rebuild the system. Overthinkers use improvement as a reason not to show up. Show up first. Improve later.</p>
              </div>
            </div>
          </div>

          {/* Miss-a-Day Rule */}
          <div className="section">
            <div className="section-label">Your Miss-a-Day Rule</div>
            <div className="card">
              <div className="system-row">
                <div className="system-item">
                  <div className="system-dot"></div>
                  <div className="system-text">If you miss a day, tomorrow you're back. Same time. Same place. No makeup reading. No starting over.</div>
                </div>
                <div className="system-item">
                  <div className="system-dot"></div>
                  <div className="system-text"><span className="system-label">Never miss twice.</span> Not as a discipline tactic — as a shame-blocker. The second missed day is where the spiral starts.</div>
                </div>
                <div className="system-item">
                  <div className="system-dot"></div>
                  <div className="system-text">Track total days — not streaks. A number that never goes backward. Miss three days? You still have 47. That progress is yours.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Metric */}
          <div className="section">
            <div className="section-label">Your Success Metric This Week</div>
            <div className="card">
              <p className="success-line">{successLine}</p>
            </div>
          </div>

          {/* Start Tonight */}
          <div className="section">
            <div className="tonight-box">
              <div className="tonight-title">Start Tonight — Not Tomorrow</div>
              <div className="tonight-steps">
                <div className="tonight-step">
                  <div className="tonight-num">1.</div>
                  <div className="tonight-text">Put your Bible in your reading spot right now.</div>
                </div>
                <div className="tonight-step">
                  <div className="tonight-num">2.</div>
                  <div className="tonight-text">Move your phone out of the room.</div>
                </div>
                <div className="tonight-step">
                  <div className="tonight-num">3.</div>
                  <div className="tonight-text">Read {book.start} before you go to sleep or first thing tomorrow morning.</div>
                </div>
                <div className="tonight-step">
                  <div className="tonight-num">4.</div>
                  <div className="tonight-text">That's it. The plan is already running.</div>
                </div>
              </div>
            </div>
          </div>

          {/* Shame Override Button */}
          <div className="section">
            <div className="section-label">When You Don't Feel Like It</div>
            <button className="shame-btn" onClick={nextShameOverride}>
              I don't feel like reading today — help →
            </button>
            <div className="shame-response">"{SHAME_OVERRIDES[shameIndex]}"</div>
          </div>

          {/* Save Your Plan */}
          <div className="section">
            <div className="section-label">Save Your Plan</div>
            <div className="card">
              {!emailSubmitted ? (
                <>
                  <p style={{fontFamily:"'Inter',sans-serif",fontSize:"14px",color:"#8a8a9a",lineHeight:"1.6",marginBottom:"4px"}}>Get your plan sent to your inbox — plus weekly help staying consistent.</p>
                  <div className="email-row">
                    <input
                      className="email-input"
                      type="email"
                      placeholder="your@email.com"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                    />
                    <button className="btn-primary" onClick={handleEmailSubmit}>
                      Send My Plan
                    </button>
                  </div>
                </>
              ) : (
                <p className="email-submitted">✓ Your plan is on its way. Check your inbox.</p>
              )}
              <hr className="divider" style={{margin:"16px 0"}} />
              <div className="action-btns" style={{justifyContent:"flex-start",marginTop:"0"}}>
                <button className="btn-secondary" onClick={handleCopy}>
                  {copied ? "✓ Copied" : "Copy Plan to Clipboard"}
                </button>
              </div>
            </div>
          </div>

          {/* Closing */}
          <div className="closing-card">
            <p className="closing-quote">"I'm not recreating who I was.<br />I'm starting something new.<br />Today is day one."</p>
            <p className="closing-sub" style={{marginTop:"16px"}}>Change is a direction, not a destination.</p>
          </div>
        </div>
      </div>
    );
  }

  // Quiz UI
  const progress = ((step) / totalSteps) * 100;

  return (
    <div style={{ minHeight: "100vh", background: "#0f1117", color: "#e8e4d9", fontFamily: "'Georgia', serif", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=Inter:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .quiz-wrap { width: 100%; max-width: 560px; }
        .quiz-top { margin-bottom: 40px; text-align: center; }
        .quiz-badge { display: inline-block; background: #c8a96e22; border: 1px solid #c8a96e55; color: #c8a96e; font-family: 'Inter', sans-serif; font-size: 10px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; padding: 5px 12px; border-radius: 100px; margin-bottom: 16px; }
        .quiz-title { font-family: 'Playfair Display', serif; font-size: clamp(22px, 4vw, 30px); font-weight: 700; color: #f0ece0; line-height: 1.25; }
        .progress-bar { width: 100%; height: 2px; background: #1e2128; border-radius: 2px; margin-bottom: 48px; }
        .progress-fill { height: 100%; background: #c8a96e; border-radius: 2px; transition: width 0.4s ease; }
        .step-label { font-family: 'Inter', sans-serif; font-size: 11px; font-weight: 600; letter-spacing: 2px; color: #5a5a6a; text-transform: uppercase; margin-bottom: 12px; }
        .question-text { font-family: 'Playfair Display', serif; font-size: clamp(18px, 3.5vw, 24px); color: #f0ece0; line-height: 1.4; margin-bottom: 32px; }
        .options { display: flex; flex-direction: column; gap: 10px; }
        .option-btn { width: 100%; background: #16191f; border: 1px solid #2a2d38; color: #b0aba0; font-family: 'Inter', sans-serif; font-size: 14px; padding: 16px 20px; border-radius: 10px; cursor: pointer; transition: all 0.18s; text-align: left; line-height: 1.45; }
        .option-btn:hover { background: #1e2230; border-color: #c8a96e55; color: #e8e4d9; }
        .back-btn { background: none; border: none; color: #5a5a6a; font-family: 'Inter', sans-serif; font-size: 13px; cursor: pointer; margin-top: 24px; padding: 8px 0; transition: color 0.2s; }
        .back-btn:hover { color: #8a8a9a; }
        @media (max-width: 480px) { .option-btn { padding: 14px 16px; font-size: 13px; } }
      `}</style>

      <div className="quiz-wrap">
        <div className="quiz-top">
          <div className="quiz-badge">Bible Comeback Plan</div>
          <h1 className="quiz-title">Build your personal<br />system for getting back.</h1>
        </div>

        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progress}%` }}></div>
        </div>

        <div className="step-label">{step + 1} of {totalSteps}</div>
        <div className="question-text">{currentQuestion.question}</div>

        <div className="options">
          {currentQuestion.options.map(opt => (
            <button
              key={opt.value}
              className="option-btn"
              onClick={() => handleAnswer(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {step > 0 && (
          <div style={{ textAlign: "center" }}>
            <button className="back-btn" onClick={handleBack}>← Back</button>
          </div>
        )}
      </div>
    </div>
  );
}