/* 5D clinician tool: the five domains and their clinical knowledge library.
   Evidence tags on mechanisms and treatment options:
     "E" established evidence, "M" emerging or mixed evidence, "T" theoretical model or clinical hypothesis.
   To expand the library, add strings to any list. The page renders whatever is here. */
window.FIVE_D = window.FIVE_D || {};
FIVE_D.domains = [
  {
    id: "regulate", name: "Regulate", key: "Safety", ink: "#0B6158", wash: "#E3F2F0",
    focus: "Physiological and emotional regulation",
    capacity: "I can feel safe enough to experience discomfort.",
    summary: "Building enough felt safety and arousal regulation that the client can stay present with discomfort rather than being driven to escape, control or shut down. Regulation is a foundation for the other domains, and is revisited whenever stress rises.",
    states: ["Chronic tension, hypervigilance, startle", "Panic, racing heart, shallow breathing", "Numbness, fog, shutdown or dissociation", "Sleep disturbance and exhaustion", "Irritability and fast-rising anger"],
    patterns: ["Escaping or avoiding feelings the moment they appear", "Compulsive control: checking, planning, reassurance seeking", "Substance use, overworking or scrolling to numb", "Swinging between overwhelm and collapse", "Difficulty settling even when circumstances are safe"],
    mechanisms: [
      { t: "Experiential avoidance maintaining anxiety through negative reinforcement", ev: "E" },
      { t: "Low distress tolerance and intolerance of uncertainty", ev: "E" },
      { t: "Conditioned threat responses after trauma", ev: "E" },
      { t: "Narrow window of tolerance (useful clinical heuristic)", ev: "T" },
      { t: "Autonomic state shifts described by polyvagal theory (contested; use as metaphor, not mechanism)", ev: "T" }
    ],
    considerations: {
      biological: ["Thyroid, cardiac, respiratory and other medical causes of arousal", "Caffeine, stimulants, alcohol and withdrawal effects", "Sleep deprivation, pain, hormonal changes", "Medication side effects (activation, akathisia)"],
      developmental: ["Early adversity and unpredictable caregiving", "Learned coping that was adaptive at the time"],
      relational: ["Current relationship safety, including intimate partner violence", "Co-regulation available at home"],
      sociocultural: ["Ongoing discrimination, racism and minority stress keep threat responses realistic, not distorted", "Financial and housing insecurity", "Cultural norms about expressing distress"]
    },
    assessment: ["Current risk: suicidal ideation, self-harm, harm to others", "Panic, trauma and dissociative symptoms", "Sleep, substance use and medical review", "Arousal cues the client notices first", "Existing regulation strategies and their costs"],
    differential: ["Panic disorder, GAD, PTSD, acute stress disorder", "Bipolar spectrum (decreased need for sleep, activation)", "Substance intoxication or withdrawal", "Medical conditions (hyperthyroidism, arrhythmia, hypoglycemia)", "Dissociative disorders", "ADHD (restlessness can look like anxiety)"],
    questions: ["When you notice stress starting, where do you feel it first?", "What do you usually do in the first few minutes of a hard feeling?", "When did you last feel even a little settled? What was around you?", "What happens when you try to rest?"],
    orientations: ["somatic", "dbt", "mbi", "act", "cbt"],
    treatments: [
      { t: "Stabilization and safety planning before trauma processing (phase-oriented care)", ev: "E", refs: ["linehan-2015"] },
      { t: "DBT distress tolerance and emotion regulation skills", ev: "E", refs: ["linehan-2015"] },
      { t: "Exposure-based CBT for anxiety disorders", ev: "E", refs: ["hofmann-2012"] },
      { t: "Mindfulness-based interventions", ev: "E", refs: ["goldberg-2018"] },
      { t: "Somatic-informed resourcing and titration", ev: "M", refs: ["ogden-2006", "brom-2017"] }
    ],
    interventions: ["window-tolerance", "paced-breathing", "distress-tolerance", "urge-surfing"],
    language: ["Your body is doing its best to protect you. We're going to help it learn it has a little more room.", "We don't need the feeling to go away. Let's see if we can stay with it for ten seconds together.", "Let's pause. What do you notice in your body right now?"],
    practices: ["Brief daily orienting or paced breathing at a set cue", "Noticing first signs of arousal and rating them", "Practicing one distress tolerance skill when distress is moderate, not only in crisis", "Meet the Feeling or Ride the Wave tools"],
    pharm: ["SSRIs and SNRIs may reduce anxiety and arousal over weeks; early activation or restlessness can temporarily increase distress", "Benzodiazepines can reduce acute anxiety but may interfere with learning in exposure work for some clients and carry dependence risk", "Beta-blockers may reduce physical symptoms of performance anxiety", "Stimulants and caffeine can increase arousal; note timing in relation to symptoms", "Discuss observed changes with the prescriber; do not advise changes to medication"],
    challenges: ["Using skills to get rid of feelings rather than make room for them", "Dissociation during regulation exercises", "Client prefers to talk about the week rather than practice in session"],
    precautions: ["Prioritize risk assessment and crisis planning when indicated", "Refer for medical evaluation when physical causes are possible", "Titrate body-focused work and offer choice; some clients find breath or eyes-closed practices activating", "Delay intensive trauma processing until stabilization is adequate"],
    progress: ["Notices arousal earlier", "Can stay with moderate discomfort for longer without escaping", "Returns to baseline faster", "Uses a wider range of regulation strategies", "Fewer crisis episodes"],
    measures: ["gad7", "phq9", "ders", "pcl5", "des2", "cssrs"],
    refs: ["siegel-1999", "ogden-2006", "linehan-2015", "porges-2011", "grossman-2023"]
  },
  {
    id: "understand", name: "Understand", key: "Awareness", ink: "#1F3A5F", wash: "#E6ECF4",
    focus: "Insight and compassionate self-awareness",
    capacity: "I can understand my patterns without judging myself.",
    summary: "Developing a compassionate, curious understanding of how patterns formed and what keeps them going, without collapsing into self-blame or endless analysis. Insight here serves choice, not just explanation.",
    states: ["Harsh self-criticism and shame", "Confusion about why they react as they do", "Rumination and overanalysis", "Black-and-white thinking about self"],
    patterns: ["Explaining patterns well but not changing them", "Global self-labels ('I'm broken', 'I'm lazy')", "Repeating the same relationship or work patterns", "Seeking certainty before acting"],
    mechanisms: [
      { t: "Cognitive fusion with self-critical or catastrophic thoughts", ev: "E" },
      { t: "Rumination as avoidance of emotion and problem solving", ev: "E" },
      { t: "Maladaptive core beliefs and early maladaptive schemas", ev: "M" },
      { t: "Shame and an overactive threat-based self-relating system", ev: "M" },
      { t: "Defenses protecting against painful affect", ev: "T" }
    ],
    considerations: {
      biological: ["Cognitive effects of depression, sleep loss or medication", "Executive function differences (ADHD) can look like 'not trying'"],
      developmental: ["Critical, perfectionistic or unpredictable caregiving", "Messages absorbed about worth and achievement"],
      relational: ["Current critical or controlling relationships reinforcing beliefs"],
      sociocultural: ["Internalized stigma and stereotypes", "Cultural values around achievement, face and family honor", "Self-judgment shaped by systemic messages, not only personal history"]
    },
    assessment: ["Content and tone of self-talk", "Rumination frequency and triggers", "Core beliefs and their origins", "Insight level versus behavioral change", "Cultural meaning of the presenting problem"],
    differential: ["Depression (rumination, worthlessness)", "OCD (intrusive thoughts and neutralizing, distinct from rumination)", "GAD (future-focused worry)", "Personality patterns (long-standing, pervasive)", "Neurodevelopmental differences misread as character flaws"],
    questions: ["When you make a mistake, what does the voice in your head say? Whose voice does it sound like?", "What does this pattern protect you from?", "When you go over things in your mind, does it help you decide, or keep you circling?", "Where do you think you first learned this about yourself?"],
    orientations: ["cbt", "act", "schema", "cft", "psychodynamic", "rebt"],
    treatments: [
      { t: "Collaborative case conceptualization shared with the client", ev: "E", refs: ["kuyken-2009"] },
      { t: "CBT for depression and anxiety (cognitive restructuring, behavioral experiments)", ev: "E", refs: ["hofmann-2012"] },
      { t: "ACT defusion and self-as-context", ev: "E", refs: ["a-tjak-2015"] },
      { t: "Schema therapy for chronic, characterological patterns", ev: "E", refs: ["giesen-bloo-2006"] },
      { t: "Compassion-focused interventions for shame and self-criticism", ev: "M", refs: ["kirby-2017"] }
    ],
    interventions: ["functional-analysis", "cognitive-defusion", "cognitive-restructuring", "parts-mapping", "compassionate-self"],
    language: ["This pattern makes sense given what you've lived through. And you get to decide whether it still fits.", "Let's be curious rather than critical. What was this trying to do for you?", "Notice the story your mind is telling. Is it helping right now?"],
    practices: ["Brief thought and pattern log with a compassionate response column", "Naming the critic when it shows up", "Untangle the Pattern or Parts of Me tools"],
    pharm: ["Antidepressants may soften rumination and self-critical intensity as mood improves", "Some clients report emotional blunting on SSRIs, which may make emotional insight feel distant; explore and share observations with the prescriber", "Cognitive side effects (sedation, slowed thinking) can affect session work"],
    challenges: ["Intellectual insight without behavioral change", "Insight used as self-attack ('I know why, so I'm even worse for doing it')", "Overanalysis replacing feeling"],
    precautions: ["Pace insight about painful origins; it can increase shame temporarily", "Avoid locating all causes inside the client when systemic factors are present", "Watch for rumination disguised as reflection"],
    progress: ["Describes patterns with less self-blame", "Notices thoughts as thoughts", "Catches patterns earlier in the chain", "Insight followed by at least one small behavioral change"],
    measures: ["rrs", "scs", "ffmq", "compact"],
    refs: ["beck-2021", "hayes-2012", "young-2003", "gilbert-2010", "kuyken-2009"]
  },
  {
    id: "reconnect", name: "Reconnect", key: "Connection", ink: "#9A4A3C", wash: "#F7E9E5",
    focus: "Emotional and relational connection",
    capacity: "I can stay connected to myself and others.",
    summary: "Restoring connection with the body, emotions and needs, and with safe others, including the therapist. Connection is both a goal and a vehicle of change.",
    states: ["Feeling numb, flat or on autopilot", "Loneliness, even in company", "Not knowing what they feel or need", "Fear of closeness or of abandonment"],
    patterns: ["Withdrawing when distressed", "Over-functioning or caretaking others while neglecting self", "People-pleasing and difficulty saying no", "Intellectualizing emotions", "Testing or pushing others away"],
    mechanisms: [
      { t: "Attachment-related anxiety and avoidance shaping help-seeking", ev: "E" },
      { t: "Emotional avoidance and suppression", ev: "E" },
      { t: "Alexithymia (difficulty identifying and describing feelings)", ev: "E" },
      { t: "Secondary emotions covering primary, more vulnerable ones", ev: "M" },
      { t: "Internal working models of self and others", ev: "T" }
    ],
    considerations: {
      biological: ["Emotional blunting from medication", "Neurodivergent differences in interoception and social communication", "Chronic illness limiting social participation"],
      developmental: ["Caregiving that was emotionally unavailable, intrusive or frightening", "Parentification"],
      relational: ["Current relationship quality and safety", "Grief and losses", "Isolation after transitions (move, job loss, divorce)"],
      sociocultural: ["Cultural norms for emotional expression and help-seeking", "Collectivist versus individualist frames of need", "Exclusion and marginalization limiting safe community"]
    },
    assessment: ["Emotional awareness and vocabulary", "Relationship map: who is safe, who is not", "Attachment patterns in current relationships and in the therapy relationship", "Social support and isolation", "Interpersonal violence screening"],
    differential: ["Depression (anhedonia, withdrawal)", "Social anxiety", "Autism spectrum differences in social connection", "PTSD (detachment, numbing)", "Personality patterns affecting relationships"],
    questions: ["When you're upset, who do you turn to, if anyone? What happens then?", "What do you notice in your body when someone gets close?", "What do you need that you find hard to ask for?", "How is it for you to talk with me about this?"],
    orientations: ["eft", "attachment", "gestalt", "psychodynamic", "dbt", "somatic"],
    treatments: [
      { t: "Emotion-focused therapy for depression and emotional processing", ev: "E", refs: ["greenberg-2015"] },
      { t: "Emotionally focused couple therapy for relationship distress", ev: "E", refs: ["wiebe-2016"] },
      { t: "Working alliance and rupture repair as a change process", ev: "E", refs: ["fluckiger-2018", "eubanks-2018"] },
      { t: "DBT interpersonal effectiveness skills", ev: "E", refs: ["linehan-2015"] },
      { t: "Attachment-informed individual therapy", ev: "M", refs: ["johnson-2019"] }
    ],
    interventions: ["emotion-coaching", "chairwork", "rupture-repair", "needs-mapping"],
    language: ["It makes sense you learned to rely on yourself. I wonder what it would be like to let someone in, just a little.", "Can we slow down? I noticed something change in your face just now.", "Your needs aren't too much. They're information."],
    practices: ["Daily emotion check-in with body location", "One small act of reaching out each week", "Practicing a simple request or no", "Daily Nourishment or Trust Gently tools"],
    pharm: ["SSRIs and SNRIs can cause emotional blunting in some clients, which may feel like disconnection; distinguish this from depressive numbing and share observations with the prescriber", "Sedating medications can reduce engagement in session", "Sexual side effects can affect intimacy and relationships; normalize discussing them with the prescriber"],
    challenges: ["Difficulty accessing emotions", "Attachment insecurity showing up as mistrust of the therapist", "Clinician overfunctioning in response to a client's withdrawal"],
    precautions: ["Assess safety before encouraging closeness in current relationships", "Pace emotional activation within tolerance", "Respect cultural differences in what connection looks like"],
    progress: ["Names emotions with more nuance", "Expresses needs more directly", "Reaches out when distressed", "Experiences and repairs ruptures with the therapist", "Reports feeling less alone"],
    measures: ["tas20", "ecrr", "ders", "waisr", "ors"],
    refs: ["bowlby-1988", "johnson-2019", "greenberg-2015", "fluckiger-2018"]
  },
  {
    id: "reorient", name: "Reorient", key: "Direction", ink: "#7A5A12", wash: "#F6EEDB",
    focus: "Values, identity, meaning and agency",
    capacity: "I can choose how I want to live.",
    summary: "Reconnecting with values, identity and meaning, and acting on them now rather than waiting for symptoms to disappear. Reorienting shifts the treatment question from 'how do I feel less?' to 'how do I want to live?'",
    states: ["Emptiness, drift or 'what's the point?'", "Life on hold until feeling better", "Loss of identity after a transition or diagnosis", "Low motivation"],
    patterns: ["Days organized around avoiding discomfort", "Living by others' expectations", "Goals chosen to escape shame rather than toward meaning", "Ambivalence about change"],
    mechanisms: [
      { t: "Lack of contact with values and valued action", ev: "E" },
      { t: "Reduced reward from withdrawal (behavioral model of depression)", ev: "E" },
      { t: "Ambivalence about change", ev: "E" },
      { t: "Problem-saturated identity narratives", ev: "T" },
      { t: "Existential concerns: freedom, isolation, meaning, mortality", ev: "T" }
    ],
    considerations: {
      biological: ["Fatigue and anhedonia from depression, medical illness or medication", "Executive function challenges affecting follow-through"],
      developmental: ["Identity formation shaped by others' expectations", "Life stage transitions"],
      relational: ["Family obligations and role expectations", "Support or resistance from close others"],
      sociocultural: ["Collectivist values and family-centered goals", "Economic constraints on choice", "Systemic barriers that limit agency; avoid framing structural problems as personal motivation"]
    },
    assessment: ["Valued life domains and recent consistency", "Motivation and readiness for change", "Identity and roles", "Hopelessness and risk", "Practical constraints"],
    differential: ["Depression (anhedonia, hopelessness)", "ADHD (difficulty initiating despite valuing)", "Burnout", "Grief", "Medical causes of fatigue (anemia, thyroid, sleep apnea)"],
    questions: ["If anxiety or low mood weren't in charge, what would you be doing more of?", "What kind of person do you want to be in this situation?", "What are you waiting to feel before you start?", "What would make this week a little more meaningful?"],
    orientations: ["act", "existential", "mi", "narrative", "cbt"],
    treatments: [
      { t: "ACT values work and committed action", ev: "E", refs: ["a-tjak-2015"] },
      { t: "Behavioral activation for depression", ev: "E", refs: ["beck-2021"] },
      { t: "Motivational interviewing for ambivalence", ev: "E", refs: ["lundahl-2010"] },
      { t: "Meaning-centered and existential interventions", ev: "M", refs: ["vos-2015"] },
      { t: "Narrative re-authoring", ev: "T", refs: ["white-1990"] }
    ],
    interventions: ["values-clarification", "behavioral-activation", "change-talk", "meaning-making", "externalizing"],
    language: ["What if we didn't wait for the anxiety to leave before starting?", "This hurts because it matters. What does it tell you about what you care about?", "What's the smallest step that would be true to that value?"],
    practices: ["One small values-based action daily or weekly", "Activity and meaning log", "Values Clarification or Drop the Rope tools"],
    pharm: ["Antidepressants may improve energy and motivation over weeks, making behavioral activation more feasible", "Stimulants and nonstimulants for ADHD may support initiation; note timing and effects", "Watch for activation or increased suicidal thoughts early in antidepressant treatment, especially in young adults (FDA boxed warning for under 25), and coordinate with the prescriber"],
    challenges: ["Low motivation and inconsistent engagement", "Ambivalence or resistance to change", "Therapist-client goal misalignment"],
    precautions: ["Screen for hopelessness and suicide risk when meaning feels absent", "Distinguish values from 'shoulds' and cultural pressure", "Keep actions very small at first to avoid failure experiences"],
    progress: ["Names personal values in their own words", "Takes values-based action despite discomfort", "Reports more meaning or vitality", "Shifts from 'waiting to feel better' to acting"],
    measures: ["vlq", "mlq", "compact", "phq9", "whodas"],
    refs: ["hayes-2012", "yalom-1980", "miller-2023", "wilson-2010"]
  },
  {
    id: "integrate", name: "Integrate", key: "Lasting change", ink: "#5B4A8A", wash: "#ECE8F5",
    focus: "Consolidation, generalization and relapse prevention",
    capacity: "I can keep using what I've learned, and find my way back after setbacks.",
    summary: "Weaving the work of the other four dimensions into everyday life: practicing skills in real contexts until they become embodied, consolidating gains, anticipating setbacks, and preparing for life after therapy. Integrate draws on the other dimensions and depends on them taking root, so it often becomes the main focus later in treatment. It also happens in small loops throughout, whenever a skill is used and sticks outside session. Over time it builds the self-trust and resilience that the outcome rests on.",
    states: ["Fear of relapse", "Dependence on the therapist for reassurance", "Discouragement after setbacks", "Feeling progress isn't 'real' or won't last"],
    patterns: ["All-or-nothing reading of setbacks", "Dropping helpful practices when life gets busy", "Avoiding ending or spacing sessions", "Attributing progress to the therapist or luck"],
    mechanisms: [
      { t: "Abstinence violation effect and catastrophic interpretation of lapses", ev: "E" },
      { t: "Psychological inflexibility under stress", ev: "E" },
      { t: "Low self-efficacy and external attribution of change", ev: "M" },
      { t: "Insufficient generalization of skills beyond session", ev: "M" }
    ],
    considerations: {
      biological: ["Recurrent conditions (depression, bipolar) with known relapse risk", "Seasonal patterns", "Medication changes or discontinuation"],
      developmental: ["Past experiences of 'getting better then falling apart'", "Ending and loss history"],
      relational: ["Support for maintaining change", "Relationships that pull toward old patterns"],
      sociocultural: ["Ongoing stressors outside the client's control", "Access to continuing care and cost of treatment"]
    },
    assessment: ["Early warning signs and high-risk situations", "History of relapse and what helped", "Skills the client uses independently", "Readiness for spacing or ending sessions", "Feelings about ending"],
    differential: ["Expected fluctuation versus true recurrence", "New stressor or medical issue", "Bipolar cycling", "Medication changes"],
    questions: ["What would tell you early that things are slipping?", "What did you do last time that helped you come back?", "What do you want to remember on a hard day?", "How do you feel about us meeting less often?"],
    orientations: ["act", "mbi", "cbt", "mi", "narrative", "existential"],
    treatments: [
      { t: "Relapse prevention planning", ev: "E", refs: ["witkiewitz-2004"] },
      { t: "MBCT for recurrent depression", ev: "E", refs: ["kuyken-2016"] },
      { t: "Routine outcome monitoring and feedback", ev: "E", refs: ["miller-2003"] },
      { t: "Process-based approaches targeting psychological flexibility", ev: "M", refs: ["hofmann-2019", "kashdan-2010"] }
    ],
    interventions: ["relapse-plan", "self-trust-review", "mbct-practice", "urge-surfing", "cognitive-defusion"],
    language: ["A setback isn't starting over. It's a chance to practice what you know.", "What did you do that made this change? I want you to get the credit.", "You won't need to feel certain to trust yourself."],
    practices: ["Written staying-well plan", "Monthly self-check of early warning signs", "Self-Compassion Break or What If → Even If tools"],
    pharm: ["Discontinuing antidepressants can cause discontinuation symptoms and increase relapse risk; any change should be planned with the prescriber", "Discuss how the client and prescriber plan to monitor recurrence", "For bipolar disorder, medication adherence is a central part of relapse prevention"],
    challenges: ["Symptom recurrence and fear of relapse", "Premature termination", "Dependence on the therapist"],
    precautions: ["Keep crisis resources in the staying-well plan", "Plan endings collaboratively and leave the door open", "Distinguish setbacks needing more support from expected fluctuation"],
    progress: ["Responds to setbacks with a plan rather than collapse", "Uses skills without prompting", "Attributes change to self", "Comfortable with spacing sessions"],
    measures: ["aaq2", "compact", "brs", "cdrisc", "ors", "phq9"],
    refs: ["witkiewitz-2004", "kashdan-2010", "segal-2013", "hofmann-2019"]
  }
];
FIVE_D.center = {
  name: "Psychological Flexibility & Self-Trust",
  text: "The outcome of the work, not a domain. Psychological flexibility is the capacity to be present, open to difficult experience and to act on chosen values. Self-trust is the client's confidence in their own capacity to navigate what comes. Together they put the client in the driver's seat of their life: able to author their own narrative, recognize what they need, and decide when to seek support, including whether to return to therapy.",
  refs: ["kashdan-2010", "hayes-2012", "hofmann-2019"]
};
