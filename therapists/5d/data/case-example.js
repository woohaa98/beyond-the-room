/* 5D clinician tool: a short fictional example.
   "Alex" is an invented composite, not based on any real client. */
window.FIVE_D = window.FIVE_D || {};
FIVE_D.cases = [
  {
    id: "alex",
    who: "Alex, 31, a designer promoted to a lead role nine months ago. For the past eight months Alex has been putting off work, has missed two deadlines, lies awake replaying conversations, and calls themself “a fraud.” A few drinks most evenings help them switch off.",
    formulation: [
      ["Presenting", "Procrastination, worry, harsh self-talk"],
      ["Predisposing", "Worth tied to achievement growing up"],
      ["Precipitating", "Promotion with unclear expectations"],
      ["Perpetuating", "Avoidance brings relief; poor sleep; pulling away from friends"],
      ["Protective", "Insight, a supportive partner, a long record of good work"]
    ],
    ratings: { regulate: 4, understand: 5, reconnect: null, reorient: null, integrate: 3 },
    focus: [
      { domain: "regulate", obs: ["Panic, racing heart or shallow breathing", "Needs to fix or escape a feeling right away"],
        ints: ["window-tolerance", "paced-breathing"], goal: "Open evaluated work and stay with it, even when anxious." },
      { domain: "understand", obs: ["Perfectionism and fear of mistakes", "Harsh self-criticism or shame"],
        ints: ["cognitive-restructuring", "compassionate-self"], goal: "Make a mistake without spiraling into self-attack." }
    ],
    ruleout: "ADHD, a sleep problem, depression, and the evening drinking pattern.",
    later: "By week 12, Regulate and Understand had both improved. The focus shifted to Reconnect: telling the manager what Alex needs instead of hiding the delays."
  }
];
