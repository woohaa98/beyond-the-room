/* 5D clinician tool: fictional teaching case.
   "Alex" is an invented composite, not based on any real client. */
window.FIVE_D = window.FIVE_D || {};
FIVE_D.cases = [
  {
    id: "alex",
    title: "Alex, 31: procrastination, anxiety and self-criticism",
    fictional: true,
    snapshot: {
      context: "31, nonbinary (they/them), second-generation Korean American, software designer at a fast-growing company. Lives with a partner. First in family to attend graduate school.",
      presenting: "Procrastination on work projects for about 8 months, worsening over the last 3. Missed two deadlines. Lies awake replaying conversations. Describes self as 'lazy and a fraud.'",
      severity: "Most workdays affected. GAD-7 13 (moderate). PHQ-9 9 (mild); item 9 scored 0.",
      functioning: "At risk on a performance plan. Withdrawing from friends. Partner reports Alex is 'always on edge.'",
      history: "Brief counseling in college for stress. No psychiatric hospitalizations. No current medications. Primary care visit a year ago: unremarkable.",
      developmental: "Parents emigrated and worked long hours. High academic expectations; love felt conditional on achievement. Older sibling struggled, and Alex became 'the easy one.'",
      cultural: "Values family and contribution. Shame about needing help; worries therapy means 'failing' parents. Experiences being one of few Asian American nonbinary people at work.",
      stressors: "Promotion to lead role 9 months ago; new manager who gives sparse feedback.",
      strengths: "Insightful, funny, creative. Supportive partner. Regular climbing practice (lapsed). Strong work history before promotion.",
      goals: "'Stop freezing and actually do my work.' 'Not feel like I'm one mistake away from being found out.' Prefers practical tools, open to exploring family patterns later.",
      risk: "Denies suicidal ideation, intent or plan (C-SSRS screen negative). No self-harm. Alcohol: 2 to 3 drinks most evenings 'to switch off' (new in last 6 months). No other substances.",
      diagnoses: "Provisional: generalized anxiety disorder. Rule out: ADHD (lifelong difficulty initiating?), alcohol use pattern, depressive disorder."
    },
    fivePs: {
      presenting: ["Procrastination and missed deadlines", "Worry and night-time rumination", "Self-critical labels ('lazy', 'fraud')", "Social withdrawal", "Evening alcohol to unwind"],
      predisposing: ["Achievement-contingent worth in family of origin", "Role as 'the easy one' (suppressing needs)", "Possible temperamental anxiety", "Possible lifelong attention differences (to assess)"],
      precipitating: ["Promotion to lead role with ambiguous expectations", "New manager with sparse feedback"],
      perpetuating: ["Avoidance of tasks brings short-term relief (negative reinforcement)", "Perfectionistic standards make starting feel dangerous", "Rumination at night, then poor sleep, then lower capacity next day", "Alcohol reduces arousal short-term and worsens sleep", "Withdrawal reduces support and pleasant activity", "Minority stress at work"],
      protective: ["Insight and humor", "Supportive partner", "History of competence", "Climbing as a valued, embodied activity", "Willingness to try practical tools"]
    },
    hypotheses: {
      symptom: "Procrastination on work projects",
      items: [
        { mech: "Physiological overwhelm when facing ambiguous tasks", domain: "regulate", conf: "Moderate", for: ["Reports racing heart and chest tightness opening project files", "Alcohol used to 'switch off'"], against: ["Can start low-stakes tasks without difficulty"], missing: ["Arousal ratings at task start", "Sleep quality data"], ask: ["What happens in your body in the first minute of opening the file?"], approach: "somatic", intervention: "window-tolerance" },
        { mech: "Perfectionistic beliefs: 'If it isn't excellent, I'll be exposed'", domain: "understand", conf: "High", for: ["'Fraud' language", "Rewrites emails many times", "Delays most on visible, evaluated work"], against: [], missing: ["Belief strength ratings"], ask: ["What would it mean about you if this draft was only okay?"], approach: "cbt", intervention: "cognitive-restructuring" },
        { mech: "Emotional avoidance of shame and fear of disappointing others", domain: "reconnect", conf: "Moderate", for: ["Tearful when discussing parents' sacrifices", "Avoids telling manager they are behind"], against: ["Talks openly about feelings with partner"], missing: ["Emotion labeling at moments of avoidance"], ask: ["When you put it off, what feeling are you getting a break from?"], approach: "eft", intervention: "emotion-coaching" },
        { mech: "Disconnection from personal meaning in the lead role", domain: "reorient", conf: "Low", for: ["Took promotion 'because you don't say no'"], against: ["Describes loving design work"], missing: ["Values assessment", "Whether lead role fits their goals"], ask: ["If no one were watching, what part of this work would you still want to do?"], approach: "act", intervention: "values-clarification" },
        { mech: "Fear of repeating sibling's perceived failure", domain: "integrate", conf: "Low", for: ["Mentions sibling when describing fears"], against: ["Limited data so far"], missing: ["Family narrative in more depth"], ask: ["What did you learn from watching your sibling struggle?"], approach: "narrative", intervention: "externalizing" }
      ],
      alternatives: [
        { t: "ADHD (inattentive presentation)", note: "Ask about childhood onset, across settings. Difficulty initiating predates promotion? Consider structured screening and referral for evaluation." },
        { t: "Sleep disturbance", note: "Rumination and alcohol both disrupt sleep. Sleep loss alone reduces executive function. Track sleep for two weeks." },
        { t: "Depressive episode", note: "PHQ-9 mild. Monitor anhedonia and withdrawal. Re-administer at week 4." },
        { t: "Alcohol use", note: "New nightly pattern. Use AUDIT and explore function with MI. Not yet clear if a disorder." },
        { t: "Workplace and systemic barriers", note: "Unclear expectations and minority stress are real stressors, not only cognitive distortions. Problem-solve concretely." }
      ]
    },
    profile: {
      note: "Informal clinical reflections, not scores. Blank means not assessed.",
      versions: [
        { label: "Intake (week 2)", date: "Week 2", ratings: {
            regulate:   { client: 3, clinician: 4, readiness: "Ready", priority: 1 },
            understand: { client: 6, clinician: 5, readiness: "Ready", priority: 2 },
            reconnect:  { client: 4, clinician: null, readiness: "Contemplating", priority: 3 },
            reorient:   { client: null, clinician: null, readiness: "Not yet", priority: null },
            integrate:  { client: 2, clinician: 3, readiness: "Not yet", priority: null } } },
        { label: "Review (week 12)", date: "Week 12", ratings: {
            regulate:   { client: 6, clinician: 6, readiness: "Ready", priority: 2 },
            understand: { client: 7, clinician: 7, readiness: "Ready", priority: null },
            reconnect:  { client: 5, clinician: 5, readiness: "Ready", priority: 1 },
            reorient:   { client: 5, clinician: 4, readiness: "Ready", priority: 3 },
            integrate:  { client: 4, clinician: 4, readiness: "Contemplating", priority: null } } }
      ],
      observations: {
        regulate: "Visible tension when discussing work. Settles with orienting. No dissociation observed.",
        understand: "Describes the perfectionism pattern clearly, but insight quickly turns into self-attack.",
        reconnect: "Warm with clinician; deflects with humor when shame rises.",
        reorient: "Not yet explored. Some ambivalence about the lead role.",
        integrate: "Reads any slip as proof of being a fraud."
      }
    },
    plan: [
      { problem: "Freezing and avoidance when starting evaluated work tasks", domain: "regulate", mechanism: "Threat response and avoidance maintained by short-term relief; perfectionistic predictions", desired: "'Open the file and stay with it, even when I'm anxious.'",
        longTerm: "Alex engages with evaluated work tasks despite anxiety, using regulation and flexible standards.",
        objectives: ["Within 4 weeks, Alex will use a 2-minute orienting practice before starting work on at least 4 of 5 workdays, tracked on a log.", "Within 6 weeks, Alex will complete 3 behavioral experiments submitting 'good enough' drafts and record predicted versus actual outcomes.", "By week 8, self-rated task-start anxiety will drop from 8/10 to 5/10 or lower on average."],
        approach: "cbt", interventions: ["window-tolerance", "paced-breathing", "cognitive-restructuring", "functional-analysis"],
        rationale: "Arousal at task start appears to trigger avoidance. Lowering arousal makes behavioral experiments possible, and experiments test the perfectionistic prediction directly.",
        practices: ["Orienting before opening work files", "Prediction log for 'good enough' submissions"],
        challenges: ["Using regulation to avoid rather than approach", "Shame about 'needing' a practice"],
        indicators: ["More task starts", "Shorter delay before starting", "Fewer missed deadlines"],
        measures: ["gad7", "ders"], review: "Every 4 weeks" },
      { problem: "Harsh self-criticism after mistakes", domain: "understand", mechanism: "Achievement-contingent worth learned early; critic functions as protection from feared rejection", desired: "'Make a mistake without spiraling.'",
        longTerm: "Alex relates to mistakes with understanding and responsibility rather than global self-attack.",
        objectives: ["Within 6 weeks, Alex will identify the critic's voice and its protective intention in session.", "By week 10, Alex will write a compassionate response after 2 or more mistakes per week.", "By week 12, Self-Compassion Scale short form will increase from baseline."],
        approach: "cft", interventions: ["compassionate-self", "parts-mapping", "cognitive-defusion"],
        rationale: "Insight alone has increased self-attack. A compassionate stance targets the shame that sustains perfectionism.",
        practices: ["Self-Compassion Break tool after mistakes", "Naming the critic"],
        challenges: ["Fears of compassion ('I'll get lazy')", "Cultural meaning of self-kindness as indulgence"],
        indicators: ["Less 'fraud' language", "Shorter rumination after mistakes"],
        measures: ["scs", "rrs"], review: "Every 4 weeks" }
    ],
    session: {
      label: "Preparing for session 13",
      priorities: ["Reconnect: shame around telling manager about workload", "Regulate: maintain gains under deadline pressure"],
      objectives: ["Review prediction log from two experiments", "Explore the feeling that shows up before speaking to manager", "Rehearse one direct request"],
      questions: ["What's the feeling right before you'd tell your manager you need more time?", "What would your compassionate self say to you before that conversation?"],
      psychoed: ["Shame versus guilt", "How avoidance keeps anxiety going"],
      practiceReview: "Completed orienting on 4 of 5 days. One 'good enough' submission: manager responded positively.",
      alliance: "Check in about last session's homework feeling like 'a test'.",
      emerging: "Alcohol use reduced to weekends since sleep improved. Continue to monitor with AUDIT.",
      supervision: "My pull to reassure Alex when they self-criticize. Am I overfunctioning? ADHD screening: refer or monitor?"
    },
    history: [
      { v: "v1 · Intake", text: "Formulated mainly as GAD with perfectionism. Priority: Regulate and Understand." },
      { v: "v2 · Week 6", text: "Added emotional avoidance of shame (Reconnect) after Alex avoided telling manager about delays. Raised alcohol as a perpetuating factor." },
      { v: "v3 · Week 12", text: "Lowered confidence in the 'lack of meaning' hypothesis; Alex values design work. Shifted priority to Reconnect. ADHD question still open." }
    ]
  }
];
