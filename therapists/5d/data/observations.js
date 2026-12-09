/* 5D clinician tool: observations that drive the guided plan builder.
   Each observation a clinician might notice links to:
     explore  - possible mechanisms to explore (hypotheses, never conclusions)
     ask      - questions to test them
     ruleout  - alternative explanations to consider
     ints     - intervention ids from interventions.js
   goal and objective are editable starting points for the plan. */
window.FIVE_D = window.FIVE_D || {};
FIVE_D.observations = {
  regulate: {
    goal: "Client builds enough felt safety to stay with discomfort without needing to escape or shut down.",
    objective: "Within 4 weeks, client will use one regulation strategy at the first sign of rising distress on at least 4 days a week, tracked on a log.",
    items: [
      { id: "r-panic", t: "Panic, racing heart or shallow breathing", explore: ["Catastrophic misreading of body sensations", "Avoidance of sensations keeping fear going"], ask: ["What do you think is happening in your body when it starts?", "What do you do to make it stop?"], ruleout: ["Medical causes (thyroid, cardiac, respiratory)", "Caffeine, stimulants or withdrawal"], ints: ["paced-breathing", "window-tolerance", "cognitive-restructuring"] },
      { id: "r-hyper", t: "Constant tension, on edge, easily startled", explore: ["Ongoing threat response, possibly trauma-related", "Realistic response to current unsafe circumstances"], ask: ["Where do you feel safest? Least safe?", "When did this on-edge feeling start?"], ruleout: ["Current danger (IPV, unsafe housing)", "PTSD", "Hyperthyroidism"], ints: ["window-tolerance", "paced-breathing", "distress-tolerance"] },
      { id: "r-shutdown", t: "Shuts down, goes numb or foggy when things get hard", explore: ["Hypoarousal or dissociation as protection", "Overwhelm beyond the current window of tolerance"], ask: ["What happens just before you go blank?", "How do you find your way back?"], ruleout: ["Dissociative disorder (screen with DES-II)", "Depression", "Sedating medication or substances"], ints: ["window-tolerance", "paced-breathing"] },
      { id: "r-escape", t: "Needs to fix or escape a feeling right away", explore: ["Low distress tolerance", "Experiential avoidance maintained by short-term relief"], ask: ["What do you fear would happen if you let the feeling stay for a minute?"], ruleout: ["Impulse-control or ADHD features"], ints: ["urge-surfing", "distress-tolerance", "cognitive-defusion"] },
      { id: "r-numbing", t: "Uses alcohol, food, scrolling or work to numb", explore: ["Avoidance coping with short-term relief and long-term cost"], ask: ["What does it do for you in the moment? What does it cost later?"], ruleout: ["Substance use disorder (screen with AUDIT)", "Eating disorder"], ints: ["urge-surfing", "functional-analysis", "change-talk"] },
      { id: "r-sleep", t: "Can't rest or sleep even when things are calm", explore: ["Persistent arousal and rumination at night", "Sleep habits maintaining insomnia"], ask: ["What goes through your mind when you lie down?"], ruleout: ["Insomnia disorder (consider CBT-I referral)", "Sleep apnea", "Bipolar spectrum (decreased need for sleep)"], ints: ["paced-breathing", "cognitive-defusion"] },
      { id: "r-anger", t: "Irritability or anger that rises fast", explore: ["Anger as a secondary emotion protecting hurt or fear", "Accumulated stress with little recovery"], ask: ["What's underneath the anger, if anything?"], ruleout: ["Depression or bipolar irritability", "Safety of others"], ints: ["distress-tolerance", "emotion-coaching", "functional-analysis"] }
    ]
  },
  understand: {
    goal: "Client understands their patterns with curiosity and compassion rather than self-judgment.",
    objective: "By week 6, client will describe one recurring pattern, its trigger and its function in their own words, with less self-blaming language.",
    items: [
      { id: "u-critic", t: "Harsh self-criticism or shame", explore: ["Critic functioning as protection from rejection or failure", "Shame learned in early relationships"], ask: ["Whose voice does the critic sound like?", "What is it trying to prevent?"], ruleout: ["Depression (worthlessness)"], ints: ["compassionate-self", "parts-mapping", "cognitive-defusion"] },
      { id: "u-rumination", t: "Rumination or overanalysis", explore: ["Rumination as avoidance of emotion or action", "Belief that thinking more will bring certainty"], ask: ["Does going over it help you decide, or keep you circling?"], ruleout: ["OCD (intrusions and neutralizing)", "GAD", "Depression"], ints: ["cognitive-defusion", "mbct-practice", "functional-analysis"] },
      { id: "u-perfect", t: "Perfectionism and fear of mistakes", explore: ["Contingent self-worth", "Avoidance of evaluation through procrastination or over-preparation"], ask: ["What would it mean about you if this were only okay?"], ruleout: ["OCPD traits", "ADHD (compensatory over-checking)"], ints: ["cognitive-restructuring", "compassionate-self", "functional-analysis"] },
      { id: "u-insight", t: "Understands the pattern but doesn't change it", explore: ["Insight used instead of feeling or acting", "Fear of what change would cost"], ask: ["What would be different if you did act on what you know?"], ruleout: ["Executive function differences", "Environmental barriers"], ints: ["functional-analysis", "values-clarification", "change-talk"] },
      { id: "u-labels", t: "Global self-labels: 'I'm broken', 'I'm lazy'", explore: ["Core beliefs about self", "Problem-saturated identity story"], ask: ["When did you first start describing yourself this way?"], ruleout: ["Neurodevelopmental differences misread as character flaws"], ints: ["externalizing", "cognitive-defusion", "cognitive-restructuring"] },
      { id: "u-repeat", t: "Repeats the same relationship or work patterns", explore: ["Schema or relational template repeating", "Familiar roles from family of origin"], ask: ["Where else have you found yourself in this place?"], ruleout: ["Current situational factors"], ints: ["parts-mapping", "functional-analysis"] }
    ]
  },
  reconnect: {
    goal: "Client stays connected to their emotions, needs and safe relationships, including in therapy.",
    objective: "By week 8, client will name an emotion and a related need in session without prompting, and take one small step toward connection each week.",
    items: [
      { id: "c-numb", t: "Disconnected from emotions, on autopilot", explore: ["Emotional avoidance or suppression", "Alexithymia"], ask: ["Where in your body do you notice anything right now?"], ruleout: ["Depression (anhedonia)", "Medication-related emotional blunting", "PTSD numbing"], ints: ["emotion-coaching", "paced-breathing"] },
      { id: "c-needs", t: "Doesn't know or ask for what they need", explore: ["Learned self-reliance or caretaking role", "Belief that needs are a burden"], ask: ["What happened when you needed something growing up?"], ruleout: ["Cultural norms about needs and family obligation"], ints: ["needs-mapping", "emotion-coaching"] },
      { id: "c-isolate", t: "Withdraws or isolates when distressed", explore: ["Attachment avoidance", "Shame driving hiding"], ask: ["When you pull away, what are you hoping to avoid?"], ruleout: ["Depression", "Social anxiety", "Genuine lack of safe supports"], ints: ["needs-mapping", "behavioral-activation"] },
      { id: "c-please", t: "People-pleasing, can't say no", explore: ["Fear of conflict or abandonment", "Worth tied to usefulness"], ask: ["What do you imagine happens if you say no?"], ruleout: ["Unsafe or controlling relationship"], ints: ["needs-mapping", "parts-mapping", "distress-tolerance"] },
      { id: "c-trust", t: "Mistrust, testing or keeping the therapist at a distance", explore: ["Relational template of others as unreliable", "Protection after past betrayal"], ask: ["How is it for you to talk with me about this?"], ruleout: ["Alliance rupture that needs repair"], ints: ["rupture-repair", "emotion-coaching"] },
      { id: "c-grief", t: "Unresolved grief, anger or hurt toward someone", explore: ["Unfinished business", "Emotion held back to protect the relationship"], ask: ["What did you never get to say?"], ruleout: ["Prolonged grief disorder", "Ongoing harm from that person"], ints: ["chairwork", "emotion-coaching", "meaning-making"] }
    ]
  },
  reorient: {
    goal: "Client chooses how they want to live and takes values-based action without waiting to feel better first.",
    objective: "Within 4 weeks, client will name 2 core values and complete at least 2 small values-based actions per week, recorded on a log.",
    items: [
      { id: "o-hold", t: "Life on hold until they feel better", explore: ["Experiential avoidance organizing life", "Belief that feelings must change before action"], ask: ["What are you waiting to feel before you start?"], ruleout: ["Severe depression needing more support first"], ints: ["values-clarification", "behavioral-activation", "cognitive-defusion"] },
      { id: "o-empty", t: "Emptiness, drift or 'what's the point?'", explore: ["Loss of contact with values and meaning", "Existential concerns after a transition"], ask: ["When did life last feel like it mattered?"], ruleout: ["Depression and hopelessness (assess suicide risk)"], ints: ["meaning-making", "values-clarification", "behavioral-activation"] },
      { id: "o-motivation", t: "Low motivation or inconsistent follow-through", explore: ["Reduced reward from withdrawal", "Goals that aren't the client's own"], ask: ["On a scale of 0 to 10, how important is this to you?"], ruleout: ["ADHD", "Medical fatigue (anemia, thyroid, sleep apnea)", "Medication side effects"], ints: ["behavioral-activation", "change-talk", "values-clarification"] },
      { id: "o-ambivalent", t: "Ambivalent about change", explore: ["Real costs and benefits on both sides", "Change threatening identity or relationships"], ask: ["What would you lose if this changed?"], ruleout: ["Therapist-client goal misalignment"], ints: ["change-talk", "values-clarification"] },
      { id: "o-identity", t: "Lost sense of identity after a transition or diagnosis", explore: ["Problem-saturated identity", "Role loss"], ask: ["Who were you before this, and who are you becoming?"], ruleout: ["Grief", "Adjustment disorder"], ints: ["externalizing", "meaning-making", "values-clarification"] },
      { id: "o-shoulds", t: "Living by others' expectations or 'shoulds'", explore: ["Values fused with rules or cultural expectations"], ask: ["If no one were watching, what would you choose?"], ruleout: ["Collectivist values that are genuinely the client's own"], ints: ["values-clarification", "cognitive-defusion"] }
    ]
  },
  integrate: {
    goal: "Client trusts themselves to navigate setbacks and keep using what helps after therapy.",
    objective: "By the next review, client will complete a written staying-well plan naming 3 early warning signs and 3 responses.",
    items: [
      { id: "i-setback", t: "Reads a hard day as 'back to square one'", explore: ["Abstinence violation effect", "All-or-nothing view of progress"], ask: ["What would you say to a friend who had this kind of week?"], ruleout: ["True recurrence needing more support"], ints: ["relapse-plan", "compassionate-self", "cognitive-defusion"] },
      { id: "i-relapse", t: "Fear of relapse", explore: ["Low self-efficacy", "Past experiences of getting better then falling apart"], ask: ["What would tell you early that things are slipping?"], ruleout: ["Recurrent depression or bipolar pattern"], ints: ["relapse-plan", "mbct-practice"] },
      { id: "i-depend", t: "Relies on the therapist for reassurance", explore: ["Reassurance seeking as a safety behavior", "Attachment anxiety"], ask: ["What do you do when you can't reach me?"], ruleout: ["Need for more frequent support during a crisis"], ints: ["self-trust-review", "urge-surfing", "rupture-repair"] },
      { id: "i-drop", t: "Drops helpful practices when life gets busy", explore: ["Skills not yet generalized", "Practices not linked to values"], ask: ["Which practice would you most want to keep, and when could it fit?"], ruleout: ["Practical barriers (time, caregiving, cost)"], ints: ["relapse-plan", "values-clarification"] },
      { id: "i-credit", t: "Credits progress to the therapist or luck", explore: ["External attribution of change", "Fear of trusting self"], ask: ["What did you do that made this possible?"], ruleout: [], ints: ["self-trust-review"] },
      { id: "i-ending", t: "Anxious about spacing out or ending sessions", explore: ["Grief and loss around endings", "Uncertainty about coping alone"], ask: ["How do you feel about us meeting less often?"], ruleout: ["Premature ending driven by cost or rupture"], ints: ["self-trust-review", "relapse-plan", "rupture-repair"] }
    ]
  }
};
