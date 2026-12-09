/* 5D clinician tool: standardized outcome measures.
   These are validated instruments in their own right. The 5D ratings are not. */
window.FIVE_D = window.FIVE_D || {};
FIVE_D.measures = {
  "phq9":   { abbr: "PHQ-9", name: "Patient Health Questionnaire-9", what: "Depressive symptom severity over the past two weeks. 9 items. Item 9 asks about thoughts of death or self-harm and needs same-day follow-up when endorsed.", domains: ["regulate", "reorient"], ref: "kroenke-2001" },
  "gad7":   { abbr: "GAD-7", name: "Generalized Anxiety Disorder-7", what: "Anxiety symptom severity over the past two weeks. 7 items.", domains: ["regulate"], ref: "spitzer-2006" },
  "ders":   { abbr: "DERS", name: "Difficulties in Emotion Regulation Scale", what: "Six facets of emotion dysregulation, including nonacceptance, impulse control and limited access to strategies. 36 items; short forms exist.", domains: ["regulate", "reconnect"], ref: "gratz-2004" },
  "des2":   { abbr: "DES-II", name: "Dissociative Experiences Scale-II", what: "Frequency of dissociative experiences. A screen, not a diagnostic instrument. 28 items.", domains: ["regulate"], ref: "carlson-1993" },
  "pcl5":   { abbr: "PCL-5", name: "PTSD Checklist for DSM-5", what: "PTSD symptom severity over the past month. 20 items. Free from the National Center for PTSD.", domains: ["regulate", "integrate"], ref: "weathers-2013" },
  "rrs":    { abbr: "RRS", name: "Ruminative Responses Scale (brooding and reflection)", what: "Brooding versus reflective rumination. 10-item version.", domains: ["understand"], ref: "treynor-2003" },
  "ffmq":   { abbr: "FFMQ", name: "Five Facet Mindfulness Questionnaire", what: "Observing, describing, acting with awareness, nonjudging and nonreactivity. 39 items; 15- and 24-item short forms exist.", domains: ["understand", "regulate"], ref: "baer-2006" },
  "scs":    { abbr: "SCS", name: "Self-Compassion Scale", what: "Self-kindness, common humanity and mindfulness versus their opposites. 26 items; 12-item short form exists.", domains: ["understand", "integrate"], ref: "neff-2003" },
  "tas20":  { abbr: "TAS-20", name: "Toronto Alexithymia Scale-20", what: "Difficulty identifying and describing feelings, and externally oriented thinking. 20 items.", domains: ["reconnect"], ref: "bagby-1994" },
  "ecrr":   { abbr: "ECR-R", name: "Experiences in Close Relationships-Revised", what: "Attachment anxiety and avoidance in close relationships. 36 items.", domains: ["reconnect"], ref: "fraley-2000" },
  "vlq":    { abbr: "VLQ", name: "Valued Living Questionnaire", what: "Importance of ten life domains and consistency of recent action with them.", domains: ["reorient"], ref: "wilson-2010" },
  "mlq":    { abbr: "MLQ", name: "Meaning in Life Questionnaire", what: "Presence of meaning and search for meaning. 10 items.", domains: ["reorient"], ref: "steger-2006" },
  "aaq2":   { abbr: "AAQ-II", name: "Acceptance and Action Questionnaire-II", what: "Brief measure of psychological inflexibility and experiential avoidance. 7 items. Debated discriminant validity: it overlaps with general distress, so pair it with a process measure such as the CompACT.", domains: ["integrate", "regulate"], ref: "bond-2011" },
  "compact":{ abbr: "CompACT", name: "Comprehensive assessment of ACT processes", what: "Openness to experience, behavioral awareness and valued action. 23 items.", domains: ["integrate", "reorient", "understand"], ref: "francis-2016" },
  "brs":    { abbr: "BRS", name: "Brief Resilience Scale", what: "Perceived ability to bounce back from stress. 6 items.", domains: ["integrate"], ref: "smith-2008" },
  "cdrisc": { abbr: "CD-RISC", name: "Connor-Davidson Resilience Scale", what: "Resilience as a set of personal qualities. 25 items; 10- and 2-item forms exist. Licensed: check permissions before use.", domains: ["integrate"], ref: "connor-2003" },
  "ors":    { abbr: "ORS / SRS", name: "Outcome Rating Scale and Session Rating Scale", what: "Four-item session-by-session wellbeing and alliance feedback. Useful for routine outcome monitoring.", domains: ["integrate", "reconnect"], ref: "miller-2003" },
  "waisr":  { abbr: "WAI-SR", name: "Working Alliance Inventory-Short Revised", what: "Agreement on goals and tasks, and the bond. 12 items.", domains: ["reconnect"], ref: "hatcher-2006" },
  "whodas": { abbr: "WHODAS 2.0", name: "WHO Disability Assessment Schedule 2.0", what: "Functioning across cognition, mobility, self-care, getting along, life activities and participation. 12- and 36-item forms.", domains: ["reorient", "integrate"], ref: "who-2010" },
  "cssrs":  { abbr: "C-SSRS", name: "Columbia-Suicide Severity Rating Scale", what: "Structured suicide risk screening and severity rating. Use with your practice's risk protocol, not on its own.", domains: ["regulate"], ref: "posner-2011" }
};
