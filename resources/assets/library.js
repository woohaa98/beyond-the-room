/* =============================================================
   THERAPY RESOURCES LIBRARY · content file
   -------------------------------------------------------------
   This is the only file you need to edit to change wording,
   strategies, reflection questions, or references.

   status:
     "published"  shows on the public library page
     "review"     hidden publicly; visible only with ?preview in the URL
   After editing, re-run the PDF script (see README) so the
   downloadable PDFs match.
   ============================================================= */

window.RESOURCE_LIBRARY = {

  disclaimer: "These resources are for education and self-reflection and are not a substitute for individualized mental health care.",

  categories: [
    { id: "mind-body",     letter: "A", tone: "sg", title: "Understanding the Mind & Body",
      blurb: "How emotions, anxiety, and stress work in the brain and body, explained without oversimplifying." },
    { id: "relationships", letter: "B", tone: "tc", title: "Relationships & Couples",
      blurb: "Patterns that shape closeness and conflict, and skills that help partners reconnect." },
    { id: "identity",      letter: "C", tone: "sg", title: "Identity, Meaning & Life Transitions",
      blurb: "Who you are beyond what you do, and how to move through change with purpose." },
    { id: "awareness",     letter: "D", tone: "tc", title: "Emotional Awareness & Self-Compassion",
      blurb: "Noticing what you feel and meeting it with kindness rather than criticism." },
    { id: "growth",        letter: "E", tone: "sg", title: "Personal Growth & Behavioral Patterns",
      blurb: "Understanding the habits of mind that keep us stuck, and how flexibility helps." },
    { id: "conditions",    letter: "F", tone: "tc", title: "Understanding Common Conditions",
      blurb: "Plain-language guides to common diagnoses: how they develop, how they're recognized and treated, and what brain science shows. For understanding, not labeling." }
  ],

  /* Interactive tools on the site. Each guide below can list related tools by id. */
  tools: {
    "values-clarification": { title: "Values Clarification Exercise", href: "../tools/values-clarification.html", blurb: "Find, rank, and put your core values into your own words." },
    "daily-nourishment":    { title: "Daily Nourishment Check-In", href: "../tools/daily-nourishment.html", blurb: "A quick check-in on what's filling you up and what's draining you." },
    "meet-the-feeling":     { title: "Meet the Feeling", href: "../tools/meet-the-feeling.html", blurb: "Name a feeling, find it in your body, ease that place, and let it pass." },
    "parts-of-me":          { title: "Parts of Me", href: "../tools/parts-of-me.html", blurb: "Get to know a protective part of you: what it fears and what it needs." },
    "ride-the-wave":        { title: "Ride the Wave", href: "../tools/ride-the-wave.html", blurb: "For OCD, panic, and urges: let the urge rise and fall without acting on it." },
    "untangle-the-pattern": { title: "Untangle the Pattern", href: "../tools/untangle-the-pattern.html", blurb: "See how a rigid thought drives a habit, then reframe it and test one small step." },
    "small-steps":          { title: "Small Steps", href: "../tools/small-steps.html", blurb: "Behavioral activation: pick 1 to 3 small steps for today, matched to your energy." },
    "trust-gently":         { title: "Trust, Gently", href: "../tools/trust-gently.html", blurb: "Thank the part that closed the door, know what safe looks like, and take one small step toward connection." },
    "kind-boundaries":      { title: "Kind Boundaries", href: "../tools/kind-boundaries.html", blurb: "Build clear, kind words for saying no, asking, raising a hurt, or a heated moment (DEAR MAN)." },
    "life-chapters":        { title: "Life Chapters", href: "../tools/life-chapters.html", blurb: "Name your life's chapters, notice the thread, and title the next one." },
    "best-possible-self":   { title: "Best Possible Self", href: "../tools/best-possible-self.html", blurb: "Imagine your future going well, and get a letter from your future self." },
    "drop-the-rope":        { title: "Drop the Rope", href: "../tools/drop-the-rope.html", blurb: "What you resist persists: make room for discomfort and take one willing step." },
    "roots-and-messages":   { title: "Roots & Messages", href: "../tools/roots-and-messages.html", blurb: "Map your family and choose which messages to carry, rewrite, or leave." },
    "grief-gently":         { title: "Grief, Gently", href: "../tools/grief-gently.html", blurb: "A calm place to be with a loss: notice today's grief, breathe with a wave, and keep a light for what you carry." },
    "even-if":              { title: "What If → Even If", href: "../tools/even-if.html", blurb: "Catch a what-if, see what's in your hands, let a kinder voice answer, and build a steadier even if." },
    "worry-time":           { title: "Worry Time", href: "../tools/worry-time.html", blurb: "Postpone worries to a short daily window, then sort what you can act on from what you can let be." },
    "self-compassion-break":{ title: "Self-Compassion Break", href: "../tools/self-compassion-break.html", blurb: "Three short steps to meet a hard moment with kindness instead of criticism." },
    "staying-well-plan":    { title: "Staying-Well Plan", href: "../tools/staying-well-plan.html", blurb: "For bipolar disorder: map your early warning signs and what you and your supporters will do." },
    "gentle-start-up":      { title: "Gentle Start-Up", href: "../tools/gentle-start-up.html", blurb: "For couples: raise a concern with I feel… about… I need…, plus repair phrases." },
  },

  resources: [

    /* ---------------------------------------------------------- 1 */
    {
      id: "brain-and-emotions",
      tools: ["meet-the-feeling", "small-steps", "daily-nourishment"],
      category: "mind-body",
      status: "published",
      lastReviewed: "2026-11-02",
      title: "How the Brain Creates & Regulates Emotions",
      description: "Why emotions are built from body signals, meaning, and past experience, and four places you can step in to shape them.",
      framework: "Draws on constructionist emotion science and Gross's process model of emotion regulation",
      tags: ["emotions", "emotion regulation", "neuroscience", "body", "stress", "reappraisal", "feelings"],
      what: "An emotion is a whole-person response to what's happening, built from what you notice around you, what you feel in your body, and what past experience tells you it means. Emotions aren't flaws to fix. They carry information and energy for action.",
      diagram: "diagrams/brain-and-emotions.svg",
      diagramAlt: "A left-to-right flow: situation, attention, meaning, response. Beneath each step is a door showing where you can step in: shape the situation, shift attention, rethink the meaning, soothe the body.",
      diagramCaption: "Adapted from James Gross's process model of emotion regulation. A simplified map for reflection, not a literal picture of the brain.",
      why: [
        "Your brain is always predicting. It blends signals from the world with signals from inside your body (heartbeat, breath, muscle tension) and with past experience to make sense of the moment. The felt result is what we call an emotion.",
        "There is no single “emotion center.” Areas like the amygdala help flag what matters, and areas of the prefrontal cortex help put things in context, but emotions arise from many networks working together. Under stress, fast protective reactions can lead before slower reflection catches up. That's survival design, not a personal failing."
      ],
      note: { label: "Normal or a concern?", text: "Everyone has intense feelings sometimes. If emotions feel overwhelming most days, last for weeks, or make daily life hard, that's a good reason to reach out for support." },
      help: [
        { title: "Put it into words", text: "Naming a feeling, even silently (“this is disappointment”), is linked to calmer emotional responses in affect-labeling research. The more specific, the better." },
        { title: "Look again at the meaning", text: "Ask, “Is there another way to see this?” Reappraisal doesn't deny what's hard. It widens the lens, and it's one of the most studied ways people regulate emotion." },
        { title: "Work with your body", text: "Lengthen your exhale, soften your jaw and shoulders, or feel your feet on the floor. Changing body signals changes the information your brain is working with." }
      ],
      reflection: "When a strong feeling shows up, where do you notice it first: in your body, your thoughts, or your actions?",
      takeaway: "Emotions are made, not just triggered, so you have more than one place to respond.",
      references: [
        "Barrett, L. F. (2017). <em>How emotions are made: The secret life of the brain</em>. Houghton Mifflin Harcourt.",
        "Gross, J. J. (2015). Emotion regulation: Current status and future prospects. <em>Psychological Inquiry, 26</em>(1), 1–26.",
        "Lieberman, M. D., Eisenberger, N. I., Crockett, M. J., Tom, S. M., Pfeifer, J. H., & Way, B. M. (2007). Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli. <em>Psychological Science, 18</em>(5), 421–428.",
        "Pessoa, L. (2017). A network model of the emotional brain. <em>Trends in Cognitive Sciences, 21</em>(5), 357–371."
      ]
    },

    /* ---------------------------------------------------------- 2 */
    {
      id: "anxiety-cycle",
      tools: ["ride-the-wave", "untangle-the-pattern", "meet-the-feeling"],
      category: "mind-body",
      status: "published",
      lastReviewed: "2026-11-02",
      title: "Understanding the Anxiety Cycle",
      description: "How avoidance brings quick relief but keeps anxiety going, and how small, brave steps help the brain learn something new.",
      framework: "Draws on cognitive behavioral therapy (CBT) and inhibitory learning research",
      tags: ["anxiety", "worry", "avoidance", "panic", "fear", "CBT", "exposure", "safety behaviors"],
      what: "Anxiety is the mind and body preparing for a possible threat. In the right amount it helps us prepare and stay safe. The anxiety cycle describes how avoiding what we fear brings quick relief, but over time can make anxiety stronger and our world smaller.",
      diagram: "diagrams/anxiety-cycle.svg",
      diagramAlt: "A loop of six steps: trigger, what-if thought, anxiety rises, avoid or escape, quick relief, fear confirmed, then back to trigger. A separate path breaks out of the loop: approach step by step, leading to learning that I can cope.",
      diagramCaption: "An original illustration of how avoidance maintains anxiety, based on CBT models. Real life is messier than any diagram.",
      why: [
        "Your threat system is built to err on the side of caution. When anxiety spikes, avoiding, escaping, seeking reassurance, or leaning on a “safety behavior” brings fast relief. Relief is powerful: it teaches the brain that avoiding is what kept you safe.",
        "The catch is that avoidance also blocks new learning. You never get to discover that the feared outcome didn't happen, or that you could cope if it did. So next time, the alarm rings a little louder and a little sooner."
      ],
      note: { label: "Normal or a concern?", text: "Anxiety is a normal human emotion. It may be an anxiety disorder when it's persistent, out of proportion, hard to control, and gets in the way of work, relationships, or daily life. Anxiety disorders are very treatable." },
      help: [
        { title: "Approach in small steps", text: "Gradually facing feared situations (exposure) is one of the best-supported parts of CBT for anxiety. Start with something challenging but doable, and stay long enough to learn something new." },
        { title: "Notice safety behaviors", text: "Over-preparing, checking, or asking for reassurance can quietly keep the cycle going. Try dropping one, a little at a time, and see what you discover." },
        { title: "Make room for the feeling", text: "Instead of fighting a racing heart, try noticing it with curiosity: “Here's anxiety. It's uncomfortable, and I can still take the next step.”" }
      ],
      reflection: "What has anxiety talked you out of lately, and what would one small step toward it look like?",
      takeaway: "Avoidance brings relief today; small, brave steps bring freedom over time.",
      references: [
        "Barlow, D. H. (2002). <em>Anxiety and its disorders: The nature and treatment of anxiety and panic</em> (2nd ed.). Guilford Press.",
        "Craske, M. G., Treanor, M., Conway, C. C., Zbozinek, T., & Vervliet, B. (2014). Maximizing exposure therapy: An inhibitory learning approach. <em>Behaviour Research and Therapy, 58</em>, 10–23.",
        "Hofmann, S. G., & Smits, J. A. J. (2008). Cognitive-behavioral therapy for adult anxiety disorders: A meta-analysis of randomized placebo-controlled trials. <em>Journal of Clinical Psychiatry, 69</em>(4), 621–632.",
        "Salkovskis, P. M. (1991). The importance of behaviour in the maintenance of anxiety and panic: A cognitive account. <em>Behavioural Psychotherapy, 19</em>(1), 6–19."
      ]
    },

    /* ---------------------------------------------------------- 3 */
    {
      id: "understanding-ocd",
      navIcon: "ocd", short: "OCD", hint: "Obsessions and compulsions",
      tools: ["ride-the-wave"],
      category: "conditions",
      status: "published",
      lastReviewed: "2026-11-02",
      title: "Understanding OCD: Obsessions & Compulsions",
      description: "What OCD is (and isn't), why compulsions keep the cycle going, and how exposure and response prevention (ERP) helps.",
      framework: "Draws on cognitive behavioral models of OCD and exposure and response prevention (ERP)",
      tags: ["OCD", "obsessions", "compulsions", "intrusive thoughts", "ERP", "exposure", "doubt", "anxiety", "reassurance"],
      what: "Obsessive-compulsive disorder (OCD) is a treatable condition involving obsessions (unwanted, intrusive thoughts, images, or urges that cause distress) and compulsions (actions or mental rituals done to ease that distress or prevent a feared outcome). It isn't a quirk or a love of neatness, and it doesn't reflect who you are.",
      diagram: "diagrams/understanding-ocd.svg",
      diagramAlt: "A loop of four steps: obsession, distress and doubt, compulsion, temporary relief, then the doubt returns. An ERP path shows facing the trigger and resisting the ritual so distress can rise and fall on its own.",
      diagramCaption: "An original illustration of the OCD cycle and where ERP intervenes. Compulsions can be visible (washing, checking) or mental (reviewing, counting).",
      why: [
        "Intrusive thoughts are remarkably common: in a study across six continents, about 94% of people reported having them. In OCD, a passing thought gets treated as dangerous or as a sign of who you are, which creates intense distress and a strong pull to neutralize it.",
        "Compulsions bring relief, so the brain learns they're necessary. But each ritual also confirms the thought was a real threat, and doubt soon returns, often needing more ritual next time."
      ],
      note: { label: "Normal or a concern?", text: "Many people have odd intrusive thoughts or like things orderly. OCD is diagnosed when obsessions or compulsions take a lot of time (for example, over an hour a day) or cause significant distress or impairment." },
      help: [
        { title: "Exposure and response prevention", text: "ERP is a well-established first-line treatment for OCD. With a trained therapist, you gradually face triggers while resisting compulsions, so your brain learns that distress fades and uncertainty is bearable." },
        { title: "Relate differently to thoughts", text: "Practice noticing, “I'm having the thought that...” A thought is a mental event, not a fact, a prediction, or a verdict on your character." },
        { title: "Find specialized care", text: "Look for a clinician trained in ERP. Medication (often an SSRI) can also help, and many people use both. Reassurance, even from loved ones, can unintentionally feed the cycle." }
      ],
      reflection: "What might it be like to let a thought be just a thought, without needing to settle it right now?",
      takeaway: "The goal isn't to stop intrusive thoughts. It's to stop letting them decide what you do.",
      references: [
        "Abramowitz, J. S., Taylor, S., & McKay, D. (2009). Obsessive-compulsive disorder. <em>The Lancet, 374</em>(9688), 491–499.",
        "American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed., text rev.).",
        "Foa, E. B., Yadin, E., & Lichner, T. K. (2012). <em>Exposure and response (ritual) prevention for obsessive-compulsive disorder: Therapist guide</em> (2nd ed.). Oxford University Press.",
        "Rachman, S., & de Silva, P. (1978). Abnormal and normal obsessions. <em>Behaviour Research and Therapy, 16</em>(4), 233–248.",
        "Radomsky, A. S., Alcolado, G. M., Abramowitz, J. S., et al. (2014). Part 1. You can run but you can't hide: Intrusive thoughts on six continents. <em>Journal of Obsessive-Compulsive and Related Disorders, 3</em>(3), 269–279."
      ]
    },

    /* ---------------------------------------------------------- 4 */
    {
      id: "four-horsemen",
      tools: ["gentle-start-up", "meet-the-feeling"],
      category: "relationships",
      status: "published",
      lastReviewed: "2026-11-02",
      title: "The Four Horsemen & Their Antidotes",
      description: "Four conflict patterns that research links to relationship distress (Gottman Method), and the skills that counter each one.",
      framework: "Based on the research of Dr. John Gottman (Gottman Method). An independent summary, not affiliated with The Gottman Institute.",
      tags: ["couples", "conflict", "communication", "Gottman", "criticism", "contempt", "defensiveness", "stonewalling", "flooding", "repair"],
      what: "The “Four Horsemen” is psychologist John Gottman's name for four communication patterns (criticism, contempt, defensiveness, and stonewalling) that his research found predict relationship distress and breakup. Each has an antidote: a learnable skill that keeps partners connected during conflict.",
      diagram: "diagrams/four-horsemen.svg",
      diagramAlt: "Four rows pairing each horseman with its antidote. Criticism pairs with gentle start-up. Contempt pairs with appreciation and respect. Defensiveness pairs with taking responsibility. Stonewalling pairs with physiological self-soothing. Each side shows a short example phrase.",
      diagramCaption: "Horsemen and antidotes as described by Gottman; example phrases are original.",
      why: [
        "These patterns tend to show up when we feel hurt, unheard, or overwhelmed. They're protective moves, and nearly every couple uses them sometimes. What matters is how often they appear and whether they get repaired.",
        "Gottman's research identified contempt as the most damaging of the four. Stonewalling often happens when someone is physiologically “flooded,” with heart racing and body in fight-or-flight, which makes listening truly hard. Taking a break then isn't avoidance; it makes the next conversation possible."
      ],
      note: { label: "Safety first", tone: "safety", text: "These skills are for everyday conflict. If you feel afraid of your partner, or there are threats, control, or violence, please reach out for support. In the U.S., the National Domestic Violence Hotline is 1-800-799-7233." },
      help: [
        { title: "Start gently", text: "Describe the situation and your feeling, then name a positive need: “I feel ___ about ___, and I need ___.” A complaint about a situation lands very differently from criticism of a person." },
        { title: "Catch it and repair", text: "Notice a horseman in the moment and try a repair: “Let me try that again,” or “You're right about that part.” Repair matters more than getting it perfect." },
        { title: "Pause when flooded", text: "Agree on a signal for breaks. Take at least 20 minutes doing something soothing (not rehearsing the argument), then come back to the conversation." }
      ],
      reflection: "Which horseman shows up most for you when you feel hurt, and what might it be protecting?",
      takeaway: "Conflict isn't the problem; how we fight and how we repair shapes the relationship.",
      references: [
        "Gottman, J. M. (1994). <em>What predicts divorce? The relationship between marital processes and marital outcomes</em>. Lawrence Erlbaum Associates.",
        "Gottman, J. M., & Levenson, R. W. (2000). The timing of divorce: Predicting when a couple will divorce over a 14-year period. <em>Journal of Marriage and Family, 62</em>(3), 737–745.",
        "Gottman, J. M., & Silver, N. (2015). <em>The seven principles for making marriage work</em> (Rev. ed.). Harmony Books.",
        "The Gottman Institute. (2013, April 26). The Four Horsemen: The antidotes. gottman.com/blog."
      ]
    },

    /* ---------------------------------------------------------- 5 */
    {
      id: "attachment-styles",
      tools: ["trust-gently", "parts-of-me", "roots-and-messages", "gentle-start-up", "kind-boundaries"],
      category: "relationships",
      status: "published",
      lastReviewed: "2026-11-02",
      title: "Attachment Styles in Relationships",
      description: "How early and current relationships shape the way we seek closeness and handle distance, and how security can grow.",
      framework: "Draws on attachment theory (Bowlby, Ainsworth) and adult attachment research",
      tags: ["attachment", "anxious", "avoidant", "secure", "fearful", "relationships", "couples", "closeness", "pursue withdraw"],
      what: "Attachment describes the emotional bond we form with the people we rely on most. From early caregivers to adult partners, we develop expectations about whether others will be there for us and whether we're worthy of care. Those expectations shape how we seek closeness and respond to distance.",
      diagram: "diagrams/attachment-styles.svg",
      diagramAlt: "A two-by-two map. The horizontal axis is avoidance, discomfort with closeness, from low to high. The vertical axis is anxiety, worry about rejection, from low to high. Low on both is secure. High anxiety and low avoidance is anxious. Low anxiety and high avoidance is avoidant. High on both is fearful-avoidant.",
      diagramCaption: "Attachment is best understood as two dimensions rather than four fixed types. Labels are shorthand for regions on a continuum. Original illustration.",
      why: [
        "Attachment theory began with John Bowlby and Mary Ainsworth's work on how children seek safety from caregivers. Researchers later found similar patterns in adult relationships, where a partner can be a safe haven in distress and a secure base for exploring life.",
        "If closeness was reliable, it makes sense to expect it. If care was unpredictable or unavailable, staying on alert (anxiety) or relying only on yourself (avoidance) were smart adaptations. They made sense then; they may just cost more now. In couples, one partner pursuing and the other withdrawing can feed each other."
      ],
      note: { label: "Good to know", text: "Attachment patterns are not diagnoses, and no style is “bad.” Your pattern can differ across relationships and change over time. Security can grow through safe relationships and therapy, often called earned security." },
      help: [
        { title: "Notice your move under stress", text: "When you feel distant from someone you love, do you move toward, pull away, or both? Noticing is the first step toward choosing." },
        { title: "Name the need underneath", text: "Behind protest or withdrawal is usually a question: “Are you there for me? Do I matter to you?” Saying the softer need aloud invites a softer response." },
        { title: "Collect new experiences", text: "Security grows through repeated experiences of being responded to. Consistent relationships, including a therapeutic one, can gradually update old expectations." }
      ],
      reflection: "What did you learn early on about whether it was safe to need other people?",
      takeaway: "Your attachment pattern is a strategy you learned to stay safe, and what was learned can grow.",
      references: [
        "Bartholomew, K., & Horowitz, L. M. (1991). Attachment styles among young adults: A test of a four-category model. <em>Journal of Personality and Social Psychology, 61</em>(2), 226–244.",
        "Bowlby, J. (1982). <em>Attachment and loss: Vol. 1. Attachment</em> (2nd ed.). Basic Books. (Original work published 1969)",
        "Fraley, R. C. (2019). Attachment in adulthood: Recent developments, emerging debates, and future directions. <em>Annual Review of Psychology, 70</em>, 401–422.",
        "Hazan, C., & Shaver, P. (1987). Romantic love conceptualized as an attachment process. <em>Journal of Personality and Social Psychology, 52</em>(3), 511–524.",
        "Mikulincer, M., & Shaver, P. R. (2016). <em>Attachment in adulthood: Structure, dynamics, and change</em> (2nd ed.). Guilford Press."
      ]
    },

    /* ---------------------------------------------------------- 6 */
    {
      id: "values-vs-goals",
      tools: ["values-clarification", "best-possible-self", "small-steps"],
      category: "identity",
      status: "published",
      lastReviewed: "2026-11-02",
      title: "Values vs. Goals",
      description: "The difference between a direction you live and a destination you reach, and why it matters for meaning and motivation (ACT).",
      framework: "Based on Acceptance and Commitment Therapy (ACT), developed by Steven C. Hayes, Kirk Strosahl, and Kelly Wilson",
      tags: ["values", "goals", "ACT", "meaning", "purpose", "motivation", "achievement", "identity", "life transitions"],
      what: "In Acceptance and Commitment Therapy (ACT), values are the qualities you want to bring to your life, like being caring, curious, or honest. Goals are specific outcomes you can achieve and check off. Values are a direction; goals are places you reach along the way.",
      diagram: "diagrams/values-vs-goals.svg",
      diagramAlt: "A compass points along a long path labeled with the value, being a caring presence. Goals appear as flags along the path, each one reachable. Below, a comparison: values are qualities of action, always available, never finished, and answer how do I want to show up. Goals are specific outcomes, achievable, future-focused, and answer what do I want to get.",
      diagramCaption: "The compass image is a common ACT metaphor; this illustration is original.",
      why: [
        "Goals are useful, but living only for outcomes can leave us empty once they're reached, or stuck in “I'll be okay when...” Values are available right now, in small actions, even when circumstances are hard or a goal is out of reach.",
        "In ACT, knowing your values gives meaning and motivation for doing hard things, including making room for uncomfortable feelings. Values are freely chosen, not “shoulds” imposed by others. Research supports ACT, which combines values work with acceptance and mindfulness, for a range of concerns."
      ],
      note: null,
      help: [
        { title: "Ask the values question", text: "Alongside “What do I want to achieve?” ask “Who do I want to be in this?” or “What matters to me here?”" },
        { title: "Link each goal to a value", text: "For each goal, name the value it serves. If a goal stops serving that value, you're free to change the goal and keep the direction." },
        { title: "Take one values-based step", text: "Choose a small action today that moves toward a value, even with doubt or discomfort along for the ride." }
      ],
      reflection: "If no one would ever see or praise it, how would you still want to show up in your life?",
      takeaway: "Goals can be achieved; values can be lived, starting right now.",
      references: [
        "A-Tjak, J. G. L., Davis, M. L., Morina, N., Powers, M. B., Smits, J. A. J., & Emmelkamp, P. M. G. (2015). A meta-analysis of the efficacy of acceptance and commitment therapy for clinically relevant mental and physical health problems. <em>Psychotherapy and Psychosomatics, 84</em>(1), 30–36.",
        "Harris, R. (2019). <em>ACT made simple</em> (2nd ed.). New Harbinger.",
        "Hayes, S. C., Strosahl, K. D., & Wilson, K. G. (2012). <em>Acceptance and commitment therapy: The process and practice of mindful change</em> (2nd ed.). Guilford Press.",
        "Wilson, K. G., & Murrell, A. R. (2004). Values work in acceptance and commitment therapy. In S. C. Hayes, V. M. Follette, & M. M. Linehan (Eds.), <em>Mindfulness and acceptance</em> (pp. 120–151). Guilford Press."
      ]
    },
    /* ---------------------------------------------------------- grief */
    {
      id: "grief-loss-restoration",
      tools: ["grief-gently", "self-compassion-break", "road-not-taken"],
      category: "identity",
      status: "published",
      lastReviewed: "2026-12-03",
      title: "Grief: Loss & Restoration",
      description: "Why grieving moves back and forth between facing the loss and rebuilding life, and why both directions, and rest in between, are part of healing.",
      framework: "Draws on the Dual Process Model of grief and research on continuing bonds",
      tags: ["grief", "loss", "bereavement", "mourning", "death", "dual process model", "restoration", "continuing bonds", "prolonged grief", "divorce", "breakup", "pet loss", "life transitions"],
      what: "Grief is the natural response to losing someone or something that mattered: a person, a relationship, a pet, your health, a home, a role, or a future you had imagined. It isn't a problem to fix or a set of stages to finish in order. Researchers describe healthy grieving as a back-and-forth: some time facing the loss, some time rebuilding daily life, and rest in between.",
      diagram: "diagrams/grief-dual-process.svg",
      diagramAlt: "Two areas side by side. Facing the loss (loss-oriented): missing them, letting the pain be felt, remembering and honoring, finding a continuing bond, crying, writing, sharing stories. Rebuilding life (restoration-oriented): handling changes and tasks, learning new roles, building new routines, taking breaks from grief, new connections and purpose. Arrows run back and forth between them, over a wave labeled: moving between them is healthy, and rest in between is part of grieving, too.",
      diagramCaption: "An original illustration based on the Dual Process Model of coping with bereavement (Stroebe & Schut). Grief rarely follows a straight line.",
      why: [
        "The Dual Process Model describes two kinds of grief work. Loss-oriented work turns toward the loss: missing them, feeling the pain, remembering. Restoration-oriented work deals with what the loss changed: new tasks, roles, and routines, plus time away from grief. Both are part of grieving.",
        "What helps most is moving between them, which researchers call oscillation. Staying only with the loss can leave people stuck; only keeping busy can push grief underground. Many people also keep a bond with who they lost, through memories, rituals, or values they carry forward. That bond can be part of healing, not a failure to let go."
      ],
      note: { label: "Normal or a concern?", text: "Grief has no set timeline, and waves often return around anniversaries and holidays. It's worth reaching out if, about a year later, intense longing still fills most days and makes life very hard. This is called prolonged grief disorder, and therapy helps. If grief brings thoughts of not wanting to live, call or text 988 (U.S.) right away." },
      help: [
        { title: "Let both sides count", text: "Make room for the loss (time to remember, cry, or write to them) and for restoration (one small task, a walk, a meal with a friend). You can move between them in the same day." },
        { title: "Take breaks without guilt", text: "Laughing or feeling okay for an afternoon isn't disloyal. Rest is how people gather strength to return to the loss." },
        { title: "Stay connected", text: "Lean on people who listen without trying to fix it. If it fits, stay connected to who you lost, too: a ritual, a story, or a value of theirs you carry forward." }
      ],
      reflection: "Are you spending more time with the loss, or with rebuilding? What's one small step toward the other side this week?",
      takeaway: "Grief isn't a straight line to the finish. It's a back-and-forth, and both directions are part of healing.",
      references: [
        "American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed., text rev.). Prolonged grief disorder.",
        "Bonanno, G. A. (2004). Loss, trauma, and human resilience: Have we underestimated the human capacity to thrive after extremely aversive events? <em>American Psychologist, 59</em>(1), 20–28.",
        "Klass, D., Silverman, P. R., & Nickman, S. L. (Eds.). (1996). <em>Continuing bonds: New understandings of grief</em>. Taylor & Francis.",
        "Stroebe, M., & Schut, H. (1999). The dual process model of coping with bereavement: Rationale and description. <em>Death Studies, 23</em>(3), 197–224."
      ]
    },

    /* ---------------------------------------------------------- rumination */
    {
      id: "rumination",
      tools: ["even-if", "worry-time", "small-steps"],
      category: "growth",
      status: "published",
      lastReviewed: "2026-12-02",
      title: "Understanding Rumination",
      description: "Why the mind replays the same thoughts, why it feels like problem-solving but keeps you stuck, and how to loosen the loop.",
      framework: "Draws on the response styles theory of rumination and rumination-focused cognitive behavioral therapy",
      tags: ["rumination", "overthinking", "replaying", "dwelling", "brooding", "worry", "self-doubt", "what if", "depression", "anxiety", "CBT", "RFCBT", "mindfulness"],
      what: "Rumination is going over the same thoughts again and again, usually about what's wrong, why it happened, or what it says about you, without getting anywhere new. It often feels like problem-solving. In practice, it tends to deepen low mood and anxiety and makes it harder to act.",
      diagram: "diagrams/rumination.svg",
      diagramAlt: "A loop of six steps: something stings, why and what-if questions, replaying, mood sinks, harder to act, more to dwell on, then back to the start. A separate path breaks out of the loop: notice and shift, ask how not why, take one small step, leading back to life as attention moves outward.",
      diagramCaption: "An original illustration of how rumination keeps itself going, based on research on repetitive thinking. Real life is messier than any diagram.",
      why: [
        "Rumination usually starts with a good intention: understanding a problem so it won't happen again. But the questions it asks are big and abstract (“Why does this always happen to me?” “What's wrong with me?” “What if I never get it right?”). Questions like these have no clear answer, so the mind keeps circling.",
        "While you circle, mood tends to drop, and a low mood makes painful memories and harsh conclusions easier to reach. Research also finds that rumination makes problem-solving harder and makes it harder to act on solutions, so problems stay unsolved, which gives the mind even more to dwell on."
      ],
      note: { label: "Normal or a concern?", text: "Everyone replays things sometimes, and reflecting on a hard moment can help. It's worth attention when the same thoughts loop for long stretches most days, leave you feeling worse rather than clearer, or keep you from sleeping, working, or connecting. Rumination is common in depression and anxiety, and therapy can help loosen it." },
      help: [
        { title: "Notice and name it", text: "Catching it is half the work: “I'm looping again.” A simple test: after ten minutes of thinking, do I have a next step, or just a worse mood?" },
        { title: "Switch from why to how", text: "Move from abstract to concrete. Instead of “Why did I mess that up?” ask “What exactly happened, and what's one thing I can do next?” This shift is at the heart of rumination-focused CBT." },
        { title: "Shift attention outward", text: "An absorbing activity, movement, or time with someone pulls attention out of the loop. Mindfulness practice can also help you watch thoughts pass without following each one." }
      ],
      reflection: "When you notice yourself looping, what's one “how” question you could ask instead of “why”?",
      takeaway: "Rumination feels like thinking. Getting unstuck usually starts with doing.",
      references: [
        "Lyubomirsky, S., & Nolen-Hoeksema, S. (1995). Effects of self-focused rumination on negative thinking and interpersonal problem solving. <em>Journal of Personality and Social Psychology, 69</em>(1), 176–190.",
        "Nolen-Hoeksema, S. (1991). Responses to depression and their effects on the duration of depressive episodes. <em>Journal of Abnormal Psychology, 100</em>(4), 569–582.",
        "Nolen-Hoeksema, S., Wisco, B. E., & Lyubomirsky, S. (2008). Rethinking rumination. <em>Perspectives on Psychological Science, 3</em>(5), 400–424.",
        "Watkins, E. R. (2008). Constructive and unconstructive repetitive thought. <em>Psychological Bulletin, 134</em>(2), 163–206.",
        "Watkins, E. R. (2016). <em>Rumination-focused cognitive-behavioral therapy for depression</em>. Guilford Press."
      ]
    },

    /* ---------------------------------------------------------- DEAR MAN */
    {
      id: "dear-man",
      tools: ["kind-boundaries", "gentle-start-up", "self-compassion-break"],
      category: "relationships",
      status: "published",
      lastReviewed: "2026-12-10",
      title: "DEAR MAN: Asking for What You Need",
      description: "A DBT skill for saying no, asking for what you need, and staying steady in hard conversations, one letter at a time.",
      framework: "Draws on interpersonal effectiveness skills from Dialectical Behavior Therapy (DBT), developed by Marsha Linehan",
      tags: ["DEAR MAN", "DBT", "dialectical behavior therapy", "interpersonal effectiveness", "assertiveness", "boundaries", "saying no", "asking for help", "communication", "conflict", "arguments", "people-pleasing", "relationships", "requests"],
      what: "DEAR MAN is a skill from Dialectical Behavior Therapy (DBT) for asking for what you need, saying no, or working through a hard conversation while keeping your self-respect and the relationship. Each letter is one part of an effective request: four for what you say, two for how you say it, and one for finding a way forward together.",
      diagram: "diagrams/dear-man.svg",
      diagramAlt: "Seven letter tiles. What you say: D for Describe the facts, E for Express how you feel, A for Assert what you ask, R for Reinforce why it matters. How you say it: M for Mindful, stay on goal, and A for Appear confident. Finding a way: N for Negotiate. Underneath: clear and kind can go together.",
      diagramCaption: "An original illustration of the DEAR MAN skill from DBT.",
      why: [
        "Hard conversations bring up strong feelings: fear of conflict, guilt, hurt, or anger. When emotions run high, it's easy to go quiet, give in, over-explain, or say things we don't mean. A simple structure gives you something steady to hold onto.",
        "DBT looks at three goals in any conversation: getting what you're asking for, keeping the relationship, and keeping your self-respect. DEAR MAN focuses on the first. It works best alongside two companion skills: GIVE (be gentle, interested, validating, and easy in manner) for the relationship, and FAST (be fair, no excessive apologies, stick to your values, be truthful) for self-respect.",
        "The skill can't guarantee the other person will agree. What it offers is the best chance of being heard, and a way to act that you can feel good about, whatever the outcome."
      ],
      note: { label: "When it's not the right tool", text: "DEAR MAN is for conversations where you're reasonably safe. If someone's anger feels threatening, or a relationship involves control, intimidation, or violence, your safety comes first. In the U.S., the National Domestic Violence Hotline is 1-800-799-7233 (or text START to 88788). In danger, call 911." },
      help: [
        { title: "D · Describe", text: "Stick to the facts, the way a camera would record them, without blame. “This has come up a few times lately.”" },
        { title: "E · Express", text: "Share your feelings or opinion with “I” statements, so the other person isn't left guessing. “I'm feeling stretched thin.”" },
        { title: "A · Assert", text: "Ask clearly for what you want, or say no clearly. Don't expect the other person to read your mind. “I'm not able to take this on right now.”" },
        { title: "R · Reinforce", text: "Explain why it matters, or how it helps them or the relationship. “It would help me be more present with you.”" },
        { title: "M · Mindful", text: "Keep your goal in mind. Repeat your request calmly, like a broken record, and let side topics wait. “I hear you. I'm still asking for this.”" },
        { title: "A · Appear confident", text: "A steady voice, upright posture, eye contact if it feels okay, and no long apologies, even if you feel nervous inside." },
        { title: "N · Negotiate", text: "Be willing to give to get. Offer another option, or ask what would work for them. “Could we try it for two weeks and see?”" }
      ],
      reflection: "Think of a conversation you've been putting off. Which DEAR MAN letter would make the biggest difference for you?",
      takeaway: "You can be clear and kind at the same time. Asking for what you need is a skill, and it gets easier with practice.",
      references: [
        "Linehan, M. M. (2015). <em>DBT skills training manual</em> (2nd ed.). Guilford Press.",
        "Linehan, M. M., Korslund, K. E., Harned, M. S., et al. (2015). Dialectical behavior therapy for high suicide risk in individuals with borderline personality disorder: A randomized clinical trial and component analysis. <em>JAMA Psychiatry, 72</em>(5), 475–482.",
        "Neacsiu, A. D., Rizvi, S. L., & Linehan, M. M. (2010). Dialectical behavior therapy skills use as a mediator and outcome of treatment for borderline personality disorder. <em>Behaviour Research and Therapy, 48</em>(9), 832–839.",
        "Valentine, S. E., Bankoff, S. M., Poulin, R. M., Reidler, E. B., & Pantalone, D. W. (2015). The use of dialectical behavior therapy skills training as stand-alone treatment: A systematic review of the treatment outcome literature. <em>Journal of Clinical Psychology, 71</em>(1), 1–20."
      ]
    },

    /* ---------------------------------------------------------- five dimensions (own page) */
    {
      id: "five-dimensions",
      page: "five-dimensions.html",
      tools: ["values-clarification", "drop-the-rope", "meet-the-feeling"],
      category: "growth",
      status: "published",
      lastReviewed: "2026-12-08",
      title: "Five Dimensions of Healing: From Symptom Management to Meaningful Living",
      description: "A circular map of healing: Regulate, Understand, Reconnect, Reorient and Integrate, with psychological flexibility and self-trust at the center. Includes a private check-in with a radar chart.",
      framework: "An integrative framework informed by ACT, CBT, nervous system regulation, attachment-based therapy, existential therapy, and relapse prevention",
      tags: ["healing", "recovery", "framework", "five dimensions", "regulate", "regulation", "nervous system", "safety", "understand", "awareness", "reconnect", "connection", "reorient", "values", "meaning", "purpose", "integrate", "resilience", "setbacks", "relapse prevention", "self-trust", "psychological flexibility", "ACT", "CBT", "attachment", "existential", "check-in", "self-reflection"],
      diagram: "diagrams/five-dimensions.svg"
    },

    /* ---------------------------------------------------------- uncertainty */
    {
      id: "uncertainty-tolerance",
      tools: ["even-if", "worry-time", "drop-the-rope"],
      category: "growth",
      status: "published",
      lastReviewed: "2026-12-06",
      title: "Living with Uncertainty: Tolerance & Flexibility",
      description: "Why not knowing feels so hard, how the mind tries to make things certain, and how to stay flexible and choose what matters when you can't be sure.",
      framework: "Draws on research on intolerance of uncertainty, cognitive behavioral treatment of worry, and psychological flexibility from Acceptance and Commitment Therapy",
      tags: ["uncertainty", "not knowing", "what if", "worry", "anxiety", "control", "reassurance", "checking", "avoidance", "flexibility", "psychological flexibility", "ACT", "CBT", "self-doubt", "decisions", "change"],
      what: "Uncertainty tolerance is how well you can live with not knowing how something will turn out. Nobody enjoys uncertainty, but when it feels unbearable, the mind works hard to make things certain: by worrying, checking, asking for reassurance, over-preparing, or avoiding. Psychological flexibility is the other half of the picture. It's the ability to notice difficult thoughts and feelings, make room for them, and still choose actions that matter to you.",
      diagram: "diagrams/uncertainty.svg",
      diagramAlt: "A what-if question at the top splits into two paths. Chasing certainty: worry, check, seek reassurance or avoid, then brief relief, then doubt comes back louder, looping back to the start. Staying flexible: notice and make room, choose what's in your hands, then confidence grows. Underneath: you can't choose every outcome, you can choose how you meet it.",
      diagramCaption: "An original illustration of two ways of responding to uncertainty, based on research on worry and psychological flexibility. Real life is messier than any diagram.",
      why: [
        "The brain is built to predict. When it can't, not knowing can register as a possible threat, so the body raises its alarm and pushes you to find an answer. Researchers call a strong, hard-to-bear reaction to not knowing “intolerance of uncertainty.” It's closely linked to chronic worry and generalized anxiety, and it shows up in OCD, health anxiety, and other anxiety problems too.",
        "The ways we try to get certain often backfire. Worry feels like preparation, reassurance brings relief, and avoiding feels safe. But each one brings only short relief, and quietly teaches the brain that uncertainty is something you can't handle. So the next “what if” comes back louder.",
        "Flexibility works differently. Instead of trying to remove uncertainty, it changes your relationship with it. You can't choose every outcome, but you can almost always choose your next response: where you put your attention, how you speak to yourself, and one small step toward what matters."
      ],
      note: { label: "Normal or a concern?", text: "Disliking uncertainty is human, especially around health, money, relationships, work, or big decisions. It's worth attention when the need to know takes up hours of your day, when checking or asking for reassurance feels hard to stop, or when you put off things that matter because you can't be sure how they'll go. These patterns respond well to therapy, including CBT approaches that work directly on intolerance of uncertainty." },
      help: [
        { title: "Notice the what if, and name it", text: "When a what if shows up, label it: “There's the what-if voice.” Naming a thought creates a little distance, so you can choose what to do with it instead of automatically following it." },
        { title: "Sort what's in your hands", text: "Split the worry into what you can do something about and what you can't know yet. Take one small step on the first. For the second, practice letting the question stay open, without solving it tonight." },
        { title: "Practice small doses of not knowing", text: "Try planned experiments with uncertainty: send the email after one read, not five; try somewhere new without checking every review; wait an hour before asking for reassurance. Notice that the discomfort rises, then settles on its own, and that you coped." },
        { title: "Answer with a kinder voice and an “even if”", text: "Swap “What if it goes wrong?” for “Even if it doesn't go the way I hope, I can…”. Remembering times you've coped before, and speaking to yourself the way a good friend would, builds trust that you'll manage whatever comes." }
      ],
      reflection: "Think of one uncertainty in your life right now. Even without knowing how it will turn out, what's one choice that's still yours to make?",
      takeaway: "You can't always know what will happen. You can almost always choose how you meet it.",
      references: [
        "Carleton, R. N. (2016). Into the unknown: A review and synthesis of contemporary models involving uncertainty. <em>Journal of Anxiety Disorders, 39</em>, 30–43.",
        "Dugas, M. J., Gagnon, F., Ladouceur, R., & Freeston, M. H. (1998). Generalized anxiety disorder: A preliminary test of a conceptual model. <em>Behaviour Research and Therapy, 36</em>(2), 215–226.",
        "Freeston, M. H., Rhéaume, J., Letarte, H., Dugas, M. J., & Ladouceur, R. (1994). Why do people worry? <em>Personality and Individual Differences, 17</em>(6), 791–802.",
        "Hayes, S. C., Luoma, J. B., Bond, F. W., Masuda, A., & Lillis, J. (2006). Acceptance and commitment therapy: Model, processes and outcomes. <em>Behaviour Research and Therapy, 44</em>(1), 1–25.",
        "Kashdan, T. B., & Rottenberg, J. (2010). Psychological flexibility as a fundamental aspect of health. <em>Clinical Psychology Review, 30</em>(7), 865–878.",
        "Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. <em>Self and Identity, 2</em>(2), 85–101.",
        "Robichaud, M., Koerner, N., & Dugas, M. J. (2019). <em>Cognitive behavioral treatment for generalized anxiety disorder: From science to practice</em> (2nd ed.). Routledge."
      ]
    },

    /* ---------------------------------------------------------- 7 */
    {
      id: "perfectionism",
      tools: ["untangle-the-pattern", "drop-the-rope", "parts-of-me", "roots-and-messages", "kind-boundaries", "values-clarification"],
      category: "growth",
      status: "published",
      lastReviewed: "2026-11-05",
      title: "Perfectionism & Fear of Failure",
      description: "How the pursuit of flawless can drown out your inner guide, and how to move from fear-driven striving toward living by what matters to you.",
      framework: "Draws on cognitive behavioral models of perfectionism, Acceptance and Commitment Therapy (ACT), and self-compassion research",
      tags: ["perfectionism", "fear of failure", "self-criticism", "inner critic", "procrastination", "burnout", "achievement", "people-pleasing", "imposter", "values", "self-compassion", "ACT", "CBT", "inner guide"],
      what: "Perfectionism is more than high standards. It's the belief that your worth depends on getting things exactly right, with harsh self-judgment when you don't. Healthy striving pulls you toward what you care about; perfectionism pushes you away from what you fear, and can drown out your inner sense of what matters.",
      diagram: "diagrams/perfectionism.svg",
      diagramAlt: "One starting point, a moment that matters, splits into two paths. The perfectionist voice says it has to be flawless, leads to fear-driven effort such as over-preparing, procrastinating, or avoiding, then to feeling not good enough, and loops back as the bar rises again. The inner guide asks what matters to me here, leads to a good-enough step done with care, then to learning and freedom, with the message I'm enough while I grow.",
      diagramCaption: "An original illustration. Most people move between both voices; the aim is to notice which one is steering.",
      why: [
        "Perfectionism often begins as protection. If love or belonging seemed to depend on achievement, being flawless became a way to stay safe. Research separates high standards from perfectionistic concerns (fear of mistakes, worry about judgment, self-criticism); the concerns are most linked to anxiety, depression, and burnout.",
        "The standard keeps moving: wins get discounted, mistakes feel like proof of inadequacy, and the bar rises. Choices come from “How do I avoid failing?” instead of “What matters to me?”, and the inner guide grows quiet."
      ],
      note: { label: "Normal or a concern?", text: "Caring about quality is healthy. Perfectionism becomes a concern when it fuels ongoing anxiety, procrastination, burnout, or strained relationships. It responds well to therapy." },
      help: [
        { title: "Name the perfectionist voice", text: "When “it has to be perfect” shows up, notice it: “There's the perfectionist part.” Stepping back from the thought gives you room to choose." },
        { title: "Ask your inner guide", text: "Trade “What would be flawless?” for “What matters to me here, and what's a good-enough step toward it?” Values give direction without demanding perfection." },
        { title: "Practice good enough", text: "Try small experiments: send the email after one review, set a time limit, share a draft. Notice what happens, and meet discomfort with kindness." }
      ],
      reflection: "If you trusted that you were already enough, what would you do differently this week?",
      takeaway: "You were never meant to be flawless, only true to what matters to you.",
      references: [
        "Curran, T., & Hill, A. P. (2019). Perfectionism is increasing over time: A meta-analysis of birth cohort differences from 1989 to 2016. <em>Psychological Bulletin, 145</em>(4), 410–429.",
        "Galloway, R., Watson, H., Greene, D., Shafran, R., & Egan, S. J. (2022). The efficacy of randomised controlled trials of cognitive behaviour therapy for perfectionism: A systematic review and meta-analysis. <em>Cognitive Behaviour Therapy, 51</em>(2), 170–184.",
        "Ong, C. W., Lee, E. B., Krafft, J., Terry, C. L., Barrett, T. S., Levin, M. E., & Twohig, M. P. (2019). A randomized controlled trial of acceptance and commitment therapy for clinical perfectionism. <em>Journal of Obsessive-Compulsive and Related Disorders, 22</em>, 100444.",
        "Shafran, R., Cooper, Z., & Fairburn, C. G. (2002). Clinical perfectionism: A cognitive-behavioural analysis. <em>Behaviour Research and Therapy, 40</em>(7), 773–791.",
        "Stoeber, J., & Otto, K. (2006). Positive conceptions of perfectionism: Approaches, evidence, challenges. <em>Personality and Social Psychology Review, 10</em>(4), 295–319."
      ]
    },

    /* ---------------------------------------------------------- 8 */
    {
      id: "turning-toward-emotions",
      tools: ["meet-the-feeling", "drop-the-rope", "gentle-start-up"],
      category: "awareness",
      status: "published",
      lastReviewed: "2026-11-09",
      title: "Turning Toward Difficult Emotions",
      description: "For anyone who tends to think feelings away, numb them, or not know what to do with them: how to notice, name, and allow emotions with self-compassion.",
      framework: "Draws on emotion regulation research, Acceptance and Commitment Therapy (ACT), and self-compassion research (Kristin Neff)",
      tags: ["emotions", "feelings", "emotional awareness", "self-compassion", "avoidance", "numbing", "distraction", "intellectualizing", "suppression", "alexithymia", "naming feelings", "acceptance", "mindfulness", "body", "kindness"],
      what: "Many of us learned to handle uncomfortable feelings by thinking about them, pushing them away, or reaching for something that brings quick relief: scrolling, snacking, shopping, working, one more episode. Turning toward emotions means noticing, naming, and allowing what you feel, with kindness, so the feeling can move through you and tell you what you need.",
      diagram: "diagrams/turning-toward-emotions.svg",
      diagramAlt: "An uncomfortable feeling, such as sadness, shame, loneliness, or anger, leads three ways. Thinking it away means analyzing and explaining. Pushing it away means numbing or distracting by scrolling, snacking, shopping, or working. Both bring quick relief, but the feeling stays underneath and often returns, sometimes louder. Turning toward it has four steps: notice it in your body, name it, make room for it, and meet it with kindness. Then the feeling rises, peaks, and passes like a wave.",
      diagramCaption: "An original illustration. Thinking and distraction aren't bad; they become a problem when they're the only ways we meet our feelings.",
      why: [
        "If feelings were ignored, judged, or felt unsafe growing up, staying in your head, staying busy, or reaching for comfort made sense. It kept you going. Some people also find it hard to tell what they feel or put it into words, a trait researchers call alexithymia. That's a skill that can grow, not a flaw.",
        "The cost is that avoided feelings rarely leave. Research links habitually suppressing emotions to more negative feelings, less positive ones, and less closeness with others. Feelings that are allowed tend to rise, peak, and ease, and self-compassion makes it safer to stay with them."
      ],
      note: { label: "Normal or a concern?", text: "Everyone distracts themselves sometimes. It's worth a closer look when avoidance is your main way of coping, when numbing habits are hard to stop, or when you feel cut off from yourself or others. If feelings bring up overwhelming memories, go slowly, with support." },
      help: [
        { title: "Find it in your body", text: "Pause and ask where you feel it: a tight chest, heavy shoulders, a knot in your stomach. Describe the sensation before you explain it." },
        { title: "Name it, then make room", text: "Put it into words, as specifically as you can: “disappointed,” not just “bad.” Then breathe and let it be there for a minute, without fixing it." },
        { title: "Meet it with kindness", text: "Try a hand on your heart and the words you'd offer a friend: “This is hard. It makes sense I feel this way. I'm not alone in it.”" }
      ],
      reflection: "Which feeling do you most often move away from, and what do you usually reach for instead?",
      takeaway: "You don't have to fix a feeling to move through it; you just have to let yourself feel it, kindly.",
      references: [
        "Gross, J. J., & John, O. P. (2003). Individual differences in two emotion regulation processes: Implications for affect, relationships, and well-being. <em>Journal of Personality and Social Psychology, 85</em>(2), 348–362.",
        "Hayes, S. C., Wilson, K. G., Gifford, E. V., Follette, V. M., & Strosahl, K. (1996). Experiential avoidance and behavioral disorders: A functional dimensional approach to diagnosis and treatment. <em>Journal of Consulting and Clinical Psychology, 64</em>(6), 1152–1168.",
        "Lieberman, M. D., Eisenberger, N. I., Crockett, M. J., Tom, S. M., Pfeifer, J. H., & Way, B. M. (2007). Putting feelings into words: Affect labeling disrupts amygdala activity in response to affective stimuli. <em>Psychological Science, 18</em>(5), 421–428.",
        "MacBeth, A., & Gumley, A. (2012). Exploring compassion: A meta-analysis of the association between self-compassion and psychopathology. <em>Clinical Psychology Review, 32</em>(6), 545–552.",
        "Neff, K. D. (2003). Self-compassion: An alternative conceptualization of a healthy attitude toward oneself. <em>Self and Identity, 2</em>(2), 85–101."
      ]
    },

    /* ==========================================================
       UNDERSTANDING COMMON CONDITIONS (kind: "condition")
       Longer guides with five sections: what it is, how it
       develops, how it's recognized, how it's treated, and what
       brain science shows. Rendered by the condition layout in
       app.js. Brain regions are drawn from `brain.regions`
       (pfc, acc, insula, striatum, amygdala, hippo, hypothal, dmn).
       ========================================================== */

    /* ---------------------------------------------------------- C1 */
    {
      id: "understanding-depression",
      kind: "condition",
      icon: "depression",
      short: "Depression",
      hint: "Low mood, energy, and interest",
      tools: ["small-steps", "self-compassion-break", "daily-nourishment"],
      category: "conditions",
      status: "published",
      lastReviewed: "2026-12-01",
      title: "Understanding Depression",
      description: "How depression develops, how it's recognized, how therapy and medication help, and what brain science shows, in plain language.",
      framework: "Draws on the biopsychosocial model, DSM-5-TR, and current treatment research",
      tags: ["depression", "major depressive disorder", "MDD", "low mood", "sadness", "antidepressants", "SSRI", "therapy", "CBT", "behavioral activation", "neuroscience", "diagnosis", "medication"],
      crisis: true,
      what: "Depression (clinically, major depressive disorder) is more than sadness or a rough week. It's a lasting change in mood, energy, and interest that colors how you sleep, think, and see yourself. It's common, it isn't a character flaw or a lack of willpower, and it's one of the most treatable conditions in mental health.",
      glance: [
        { label: "How common", value: "About 8 in 100 U.S. adults have a depressive episode in a given year." },
        { label: "When it starts", value: "At any age. It's most common in young adults, ages 18 to 25." },
        { label: "Treatable?", value: "Yes. Many people improve with the first treatment they try, and others with the next." }
      ],
      develop: {
        intro: "There's no single cause. Depression usually grows from a mix of what you bring, what life brings, and what's there to buffer it.",
        cols: [
          { tone: "slate", title: "What you bring", items: ["Genes and family history", "A sensitive temperament", "Early hardships"] },
          { tone: "warm", title: "What life brings", items: ["Loss, conflict, or loneliness", "Long-running stress", "Illness, pain, or hormone shifts"] },
          { tone: "sage", title: "What protects", items: ["People who care", "Sleep, movement, and daylight", "Getting support early"] }
        ],
        outcome: "When the load outweighs your resources for long enough, depression can take hold.",
        caption: "The stress-vulnerability idea, simplified. A map for understanding, not a formula.",
        points: [
          { title: "Genes load the dice a little", text: "Depression runs in families, and twin studies suggest genes account for roughly a third of the risk. There's no single “depression gene.” Many small differences add up, and none of them decide your future." },
          { title: "Stress is often the spark", text: "First episodes often follow a major loss or stress. After several episodes, smaller stresses can be enough to set one off, which is one reason early, steady care helps." },
          { title: "The body is part of the story", text: "Thyroid problems, chronic pain, some medications, alcohol, poor sleep, and hormone changes (after childbirth or around menopause) can all contribute." }
        ]
      },
      recognize: {
        groups: [
          { icon: "feel", title: "Feelings", items: ["Low, empty, or numb most of the day", "Little interest or joy in things you used to like", "Irritability, especially in teens and some men"] },
          { icon: "think", title: "Thoughts", items: ["Harsh self-criticism or guilt", "Trouble focusing or deciding", "Hopelessness, or thoughts of death"] },
          { icon: "body", title: "Body", items: ["Sleeping much more or much less", "Tired, heavy, or slowed down", "Appetite or weight changes"] },
          { icon: "act", title: "Actions", items: ["Pulling away from people", "Everyday tasks feel huge", "Moving or talking more slowly, or restless"] }
        ],
        steps: [
          { title: "A conversation", text: "A doctor, therapist, or psychiatrist asks what you've noticed, for how long, and how it affects your days." },
          { title: "The two-week marker", text: "They look for low mood or loss of interest most of the day, nearly every day, for at least two weeks, along with several of the signs above." },
          { title: "Short questionnaires", text: "Tools like the PHQ-9 help measure and track symptoms. They support the conversation; they don't diagnose on their own." },
          { title: "Checking the body", text: "A checkup or blood test can rule out look-alikes like thyroid problems or anemia. A clinician also asks about past highs, since depression in bipolar disorder is treated differently." }
        ],
        note: { label: "Normal or a concern?", text: "Sadness and grief are part of being human. It's worth reaching out when low mood or numbness lasts most days for two weeks or more, or makes it hard to work, connect, or care for yourself." }
      },
      treat: {
        intro: "The best plan fits you: how severe things are, what you prefer, and what's helped before. For milder depression, therapy and lifestyle changes often come first. For moderate to severe depression, therapy plus medication tends to work better than either alone.",
        therapy: [
          { title: "Cognitive behavioral therapy (CBT)", text: "Notice the harsh, all-or-nothing thoughts depression brings, test them, and practice new responses." },
          { title: "Behavioral activation", text: "Rebuild energy with small, meaningful activities, before motivation shows up. Action often comes first, and mood follows." },
          { title: "Interpersonal therapy (IPT)", text: "Work on the relationships, grief, conflict, or life changes that may be feeding the depression." },
          { title: "Mindfulness-based cognitive therapy", text: "Helps prevent relapse, especially for people who've had several episodes." }
        ],
        meds: [
          { title: "Antidepressants", text: "Common types include SSRIs (such as sertraline or escitalopram), SNRIs, bupropion, and mirtazapine. On average they help more than placebo, especially for moderate to severe depression." },
          { title: "Give it a few weeks", text: "Benefits usually build over 2 to 6 weeks, while side effects can show up first and often ease. Finding the right medicine or dose can take a few tries." },
          { title: "Stop with a plan", text: "Don't stop suddenly. Guidelines often suggest continuing for at least 6 months after you feel well, then tapering slowly with your prescriber." },
          { title: "If first steps don't help", text: "Options include switching or adding a medicine, esketamine nasal spray, transcranial magnetic stimulation (TMS), and electroconvulsive therapy (ECT), which is safe and effective with modern care." }
        ],
        daily: [
          { title: "Move a little", text: "Walking, jogging, yoga, and strength training all show real antidepressant effects in research." },
          { title: "Anchor your rhythm", text: "A steady wake-up time and morning daylight support sleep and mood." },
          { title: "Stay in touch", text: "One message or one short visit counts. Isolation feeds depression." },
          { title: "Go easy on alcohol", text: "It can numb for a night but deepens low mood and disrupts sleep." }
        ],
        medNote: "Decisions about medication are made together with a prescriber who knows your health history. This guide is for understanding your options, not choosing a medicine."
      },
      brain: {
        intro: "Depression isn't one thing going wrong in one place. It involves changes in how several brain systems work together, and those changes can shift back.",
        regions: ["pfc", "amygdala", "striatum", "hippo", "hypothal"],
        caption: "A simplified side view. Numbers mark areas linked to depression in research. These are average findings across many people, not something a scan can diagnose.",
        points: [
          { region: "pfc", title: "Thinking and feeling fall out of sync", text: "The prefrontal cortex helps put feelings in context. In depression it has a harder time calming the amygdala, so painful events feel louder and harder to shake." },
          { region: "amygdala", title: "A brain tuned to the negative", text: "The amygdala, which flags what matters, reacts more to sad or threatening cues. That's part of why the world can look darker than it is." },
          { region: "striatum", title: "The reward system goes quiet", text: "Areas that help us want and look forward to things respond less. That flatness (anhedonia) is a symptom, not laziness." },
          { region: "hippo", title: "Stress and memory", text: "The hippocampus, important for memory and mood, is sensitive to long-term stress hormones and tends to be slightly smaller in people with long or repeated depression." },
          { region: "hypothal", title: "A stress system stuck on", text: "The hypothalamus helps run the body's stress response. In depression it can stay switched on, keeping cortisol high and sleep and appetite off balance." },
          { region: null, title: "Not a simple “chemical imbalance”", text: "The idea that depression is caused by low serotonin hasn't held up well. Antidepressants still help many people; they may work partly by helping the brain form new connections, which may be why they take weeks." },
          { region: null, title: "The brain can change back", text: "Therapy, medication, exercise, and sleep are all linked to neuroplasticity, the brain's ability to rewire. Recovery is biology too." }
        ]
      },
      myths: [
        { myth: "Depression is just being sad.", fact: "It affects sleep, energy, thinking, appetite, and the body, not only mood." },
        { myth: "I should be able to snap out of it.", fact: "Depression changes motivation itself. Small, supported steps work better than willpower." },
        { myth: "If I start medication, I'll need it forever.", fact: "Many people take an antidepressant for a period, then taper with their prescriber. Others do better with longer use. Both are valid." }
      ],
      reflection: "What's one small thing that used to bring you a little ease or connection, and what would a five-minute version of it look like this week?",
      takeaway: "Depression is common, has many causes, and is treatable. Feeling flat isn't a verdict on who you are.",
      references: [
        "American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed., text rev.).",
        "Cipriani, A., Furukawa, T. A., Salanti, G., et al. (2018). Comparative efficacy and acceptability of 21 antidepressant drugs for the acute treatment of adults with major depressive disorder: A systematic review and network meta-analysis. <em>The Lancet, 391</em>(10128), 1357–1366.",
        "Cuijpers, P., Noma, H., Karyotaki, E., Vinkers, C. H., Cipriani, A., & Furukawa, T. A. (2020). A network meta-analysis of the effects of psychotherapies, pharmacotherapies and their combination in the treatment of adult depression. <em>World Psychiatry, 19</em>(1), 92–107.",
        "Duman, R. S., & Aghajanian, G. K. (2012). Synaptic dysfunction in depression: Potential therapeutic targets. <em>Science, 338</em>(6103), 68–72.",
        "Kendler, K. S., Thornton, L. M., & Gardner, C. O. (2000). Stressful life events and previous episodes in the etiology of major depression in women: An evaluation of the “kindling” hypothesis. <em>American Journal of Psychiatry, 157</em>(8), 1243–1251.",
        "Moncrieff, J., Cooper, R. E., Stockmann, T., Amendola, S., Hengartner, M. P., & Horowitz, M. A. (2023). The serotonin theory of depression: A systematic umbrella review of the evidence. <em>Molecular Psychiatry, 28</em>, 3243–3256.",
        "National Institute of Mental Health. (2023). <em>Major depression</em> [Statistics]. nimh.nih.gov.",
        "Noetel, M., Sanders, T., Gallardo-Gómez, D., et al. (2024). Effect of exercise for depression: Systematic review and network meta-analysis of randomised controlled trials. <em>BMJ, 384</em>, e075847.",
        "Pizzagalli, D. A. (2014). Depression, stress, and anhedonia: Toward a synthesis and integrated model. <em>Annual Review of Clinical Psychology, 10</em>, 393–423.",
        "Sullivan, P. F., Neale, M. C., & Kendler, K. S. (2000). Genetic epidemiology of major depression: Review and meta-analysis. <em>American Journal of Psychiatry, 157</em>(10), 1552–1562."
      ]
    },

    /* ---------------------------------------------------------- C2 */
    {
      id: "understanding-gad",
      kind: "condition",
      icon: "anxiety",
      short: "Generalized anxiety",
      hint: "Worry that's hard to switch off",
      tools: ["worry-time", "ride-the-wave", "drop-the-rope"],
      category: "conditions",
      status: "published",
      lastReviewed: "2026-12-01",
      title: "Understanding Generalized Anxiety (GAD)",
      description: "Why worry can become hard to switch off, how GAD is recognized and treated, and what's happening in the brain and body.",
      framework: "Draws on cognitive behavioral models of worry, DSM-5-TR, and current treatment research",
      tags: ["anxiety", "generalized anxiety disorder", "GAD", "worry", "uncertainty", "CBT", "SSRI", "tension", "neuroscience", "diagnosis", "medication"],
      what: "Generalized anxiety disorder (GAD) is worry that's hard to turn off. It jumps from topic to topic (work, health, family, money) and shows up most days for months, often with a tense, tired, keyed-up body. Everyone worries. In GAD, worry takes up more room than the situation calls for, and it's hard to set down.",
      glance: [
        { label: "How common", value: "About 6 in 100 U.S. adults have GAD at some point in their lives." },
        { label: "When it starts", value: "Often gradually, in teens through mid-adulthood. Many people say they've “always been a worrier.”" },
        { label: "Treatable?", value: "Yes. CBT and several medications have strong research support." }
      ],
      develop: {
        intro: "GAD tends to grow when a sensitive alarm system meets ongoing stress, and then gets held in place by habits that feel protective.",
        cols: [
          { tone: "slate", title: "What you bring", items: ["A sensitive, cautious temperament", "Family history of anxiety or depression", "Growing up with unpredictability"] },
          { tone: "warm", title: "What life brings", items: ["Ongoing stress", "Big changes or responsibilities", "Health, money, or family worries"] },
          { tone: "sage", title: "What keeps it going", items: ["Believing worry keeps you safe", "Needing certainty first", "Reassurance and over-planning"] }
        ],
        outcome: "Worry becomes a habit the mind reaches for, even when it no longer helps.",
        caption: "A simplified map of how GAD develops and is maintained, based on cognitive behavioral models.",
        points: [
          { title: "A sensitive alarm", text: "Some people are born more cautious and reactive. Genes play a moderate part (roughly a third of the risk), and they overlap with those for depression." },
          { title: "Worry as a strategy", text: "Worry can feel like preparing or protecting. Research suggests it also keeps people braced so bad news won't hit as hard, and the belief that worry prevents bad outcomes keeps it going." },
          { title: "Trouble with not knowing", text: "Many people with GAD find uncertainty itself very hard to bear. The mind tries to solve every “what if” in advance, which is impossible, so the worry continues." }
        ]
      },
      recognize: {
        groups: [
          { icon: "feel", title: "Feelings", items: ["Restless, keyed up, or on edge", "Irritable", "A sense something bad might happen"] },
          { icon: "think", title: "Thoughts", items: ["Worry that's hard to stop", "“What if” chains about many things", "Mind going blank, hard to focus"] },
          { icon: "body", title: "Body", items: ["Tight muscles, aches, headaches", "Tiring easily", "Trouble falling or staying asleep"] },
          { icon: "act", title: "Actions", items: ["Over-planning, checking, seeking reassurance", "Putting off tasks or decisions", "Avoiding uncertainty"] }
        ],
        steps: [
          { title: "A conversation", text: "A clinician asks what you worry about, how much of the day it takes, and how it affects work, sleep, and relationships." },
          { title: "The six-month marker", text: "They look for worry more days than not for at least six months that's hard to control, plus body signs like tension, fatigue, or poor sleep." },
          { title: "Short questionnaires", text: "Tools like the GAD-7 help measure and track symptoms. They support the conversation; they don't diagnose on their own." },
          { title: "Checking the body", text: "Thyroid problems, heart rhythm issues, caffeine, and some medications can mimic anxiety. Depression and panic often travel with GAD, so a clinician checks for those too." }
        ],
        note: { label: "Normal or a concern?", text: "Worry is a normal part of life. It's worth reaching out when worry feels out of your control, shows up most days, and wears down your sleep, body, or relationships." }
      },
      treat: {
        intro: "GAD responds well to treatment. On average, CBT and medication work about equally well, so the choice can rest on what you prefer, what's available, and what's helped before. Some people use both.",
        therapy: [
          { title: "Cognitive behavioral therapy (CBT)", text: "Learn how worry works, test worried predictions, and practice facing uncertainty in small steps instead of trying to settle it." },
          { title: "Scheduled worry time", text: "Postpone worries to a short daily window. It teaches the mind that worry can wait." },
          { title: "Applied relaxation", text: "Train your body to release tension quickly, then use it in everyday moments." },
          { title: "ACT and mindfulness-based therapy", text: "Make room for anxious thoughts without following every one, and move toward what matters." }
        ],
        meds: [
          { title: "First-line options", text: "SSRIs (such as escitalopram or sertraline) and SNRIs (such as venlafaxine or duloxetine) are the most common. Buspirone is another option." },
          { title: "Give it a few weeks", text: "Benefits usually build over 2 to 6 weeks. Some people feel a bit jittery at first, so prescribers often start low and go slow." },
          { title: "About benzodiazepines", text: "Medicines like lorazepam or alprazolam calm anxiety fast but can lead to dependence, so they're generally not recommended for long-term GAD treatment." },
          { title: "Stop with a plan", text: "Don't stop suddenly. Taper with your prescriber once you've been well for a while." }
        ],
        daily: [
          { title: "Cut back on caffeine", text: "It can mimic and amplify anxiety, especially in the afternoon." },
          { title: "Move your body", text: "Regular aerobic exercise lowers anxiety and burns off stress chemistry." },
          { title: "Lengthen your exhale", text: "Slow breathing with a longer out-breath signals safety to the body." },
          { title: "Drop one safety habit", text: "Try one less reassurance check or a little less over-preparing, and see what you learn." }
        ],
        medNote: "Decisions about medication are made together with a prescriber who knows your health history. This guide is for understanding your options, not choosing a medicine."
      },
      brain: {
        intro: "In GAD, the brain's threat system is tuned toward “just in case,” and the systems that would usually turn it down get less of a say.",
        regions: ["amygdala", "pfc", "insula", "acc"],
        caption: "A simplified side view. Numbers mark areas linked to anxiety in research. These are average findings, not something a scan can diagnose.",
        points: [
          { region: "amygdala", title: "An alarm set to sensitive", text: "The amygdala detects possible threats. In GAD it can react strongly to uncertain or mildly negative situations." },
          { region: "pfc", title: "A weaker “all clear”", text: "The prefrontal cortex helps judge whether a threat is real and calm the alarm. Research shows its communication with the amygdala works differently in GAD." },
          { region: "insula", title: "Body signals feel urgent", text: "The insula reads signals from inside the body, like heartbeat and tension. When it's on high alert, normal sensations can feel like signs of danger." },
          { region: "acc", title: "Uncertainty feels like a problem to solve", text: "The anterior cingulate flags conflict and uncertainty. In anxiety it's more active when outcomes are unknown, nudging the mind to keep scanning." },
          { region: null, title: "Worry is mostly words", text: "Worry runs on verbal thinking. It can briefly mute body arousal, which feels like relief, but it keeps the loop going and blocks new learning." },
          { region: null, title: "The circuit can retrain", text: "Studies suggest that successful treatment is linked with calmer threat responses and stronger regulation. Practice changes the brain." }
        ]
      },
      myths: [
        { myth: "Worrying helps me prepare.", fact: "Planning has an end point and leads to action. Worry loops. In one study, about 9 in 10 worries of people with GAD didn't come true." },
        { myth: "It's just my personality.", fact: "A careful temperament is real, but GAD is a recognized, treatable condition. You can keep your conscientiousness and lose much of the suffering." },
        { myth: "I need to get rid of anxiety to live well.", fact: "The aim is a different relationship with anxiety, so it no longer runs the show." }
      ],
      reflection: "What does worry promise to do for you, and does it keep that promise?",
      takeaway: "Worry is trying to protect you. You can thank it, and still learn to live with not knowing.",
      references: [
        "American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed., text rev.).",
        "Borkovec, T. D., Alcaine, O. M., & Behar, E. (2004). Avoidance theory of worry and generalized anxiety disorder. In R. G. Heimberg, C. L. Turk, & D. S. Mennin (Eds.), <em>Generalized anxiety disorder: Advances in research and practice</em> (pp. 77–108). Guilford Press.",
        "Carl, E., Witcraft, S. M., Kauffman, B. Y., et al. (2020). Psychological and pharmacological treatments for generalized anxiety disorder (GAD): A meta-analysis of randomized controlled trials. <em>Cognitive Behaviour Therapy, 49</em>(1), 1–21.",
        "Dugas, M. J., Gagnon, F., Ladouceur, R., & Freeston, M. H. (1998). Generalized anxiety disorder: A preliminary test of a conceptual model. <em>Behaviour Research and Therapy, 36</em>(2), 215–226.",
        "Etkin, A., Prater, K. E., Schatzberg, A. F., Menon, V., & Greicius, M. D. (2009). Disrupted amygdalar subregion functional connectivity and evidence of a compensatory network in generalized anxiety disorder. <em>Archives of General Psychiatry, 66</em>(12), 1361–1372.",
        "Grupe, D. W., & Nitschke, J. B. (2013). Uncertainty and anticipation in anxiety: An integrated neurobiological and psychological perspective. <em>Nature Reviews Neuroscience, 14</em>(7), 488–501.",
        "Hettema, J. M., Neale, M. C., & Kendler, K. S. (2001). A review and meta-analysis of the genetic epidemiology of anxiety disorders. <em>American Journal of Psychiatry, 158</em>(10), 1568–1578.",
        "Kessler, R. C., Berglund, P., Demler, O., Jin, R., Merikangas, K. R., & Walters, E. E. (2005). Lifetime prevalence and age-of-onset distributions of DSM-IV disorders in the National Comorbidity Survey Replication. <em>Archives of General Psychiatry, 62</em>(6), 593–602.",
        "LaFreniere, L. S., & Newman, M. G. (2020). Exposing worry's deceit: Percentage of untrue worries in generalized anxiety disorder treatment. <em>Behavior Therapy, 51</em>(3), 413–423.",
        "Newman, M. G., & Llera, S. J. (2011). A novel theory of experiential avoidance in generalized anxiety disorder: A review and synthesis of research supporting a contrast avoidance model of worry. <em>Clinical Psychology Review, 31</em>(3), 371–382."
      ]
    },

    /* ---------------------------------------------------------- C3 */
    {
      id: "understanding-bipolar",
      kind: "condition",
      icon: "bipolar",
      short: "Bipolar disorder",
      hint: "Shifts between highs and lows",
      tools: ["staying-well-plan", "small-steps"],
      category: "conditions",
      status: "published",
      lastReviewed: "2026-12-01",
      title: "Understanding Bipolar Disorder",
      description: "What mood episodes are, why rhythm and sleep matter so much, how bipolar disorder is recognized and treated, and what the brain science shows.",
      framework: "Draws on DSM-5-TR, circadian and social rhythm research, and current treatment guidelines",
      tags: ["bipolar", "bipolar disorder", "mania", "hypomania", "mood episodes", "lithium", "mood stabilizer", "sleep", "circadian", "IPSRT", "neuroscience", "diagnosis", "medication"],
      crisis: true,
      what: "Bipolar disorder is a long-term condition in which mood and energy shift in distinct episodes: periods of unusually high or irritable energy (mania, or the milder hypomania) and, for most people, periods of depression. Between episodes, many people feel like themselves for long stretches. With steady care, many people with bipolar disorder live full, stable lives.",
      glance: [
        { label: "How common", value: "About 4 in 100 U.S. adults experience bipolar disorder at some point." },
        { label: "When it starts", value: "Usually in the late teens to mid-20s." },
        { label: "Treatable?", value: "Yes. Steady treatment helps prevent episodes and makes them milder." }
      ],
      develop: {
        intro: "Bipolar disorder is strongly shaped by genes. Life events and daily rhythms then influence when episodes happen.",
        cols: [
          { tone: "slate", title: "What you bring", items: ["Family history", "A body clock that's easily thrown off", "A sensitive reward system"] },
          { tone: "warm", title: "What can tip the balance", items: ["Lost sleep, jet lag, night shifts", "Big stress, or big exciting goals", "Alcohol or drugs", "An antidepressant on its own"] },
          { tone: "sage", title: "What protects", items: ["Steady sleep and routine", "Medication taken as planned", "An early warning plan"] }
        ],
        outcome: "Mood can move into an episode when triggers outweigh protection.",
        caption: "A simplified map of risks and protections in bipolar disorder. Episodes can also happen with no clear trigger.",
        points: [
          { title: "Genes play a big part", text: "Twin studies suggest genes explain much of the risk, more than for most mental health conditions. Many genes each add a little. A family history raises the odds but doesn't decide anything." },
          { title: "Rhythm is central", text: "Losing sleep or changing daily routines can trigger episodes, especially mania. That's why sleep and routine are part of treatment, not extras." },
          { title: "Why it's often missed", text: "Many people first seek help while depressed, so bipolar disorder can look like depression alone. On average it takes about six years to reach an accurate diagnosis." }
        ]
      },
      recognize: {
        groups: [
          { icon: "up", title: "Highs: mood and energy", items: ["Unusually up, wired, or irritable", "Much less need for sleep, without feeling tired", "A big surge in energy or activity"] },
          { icon: "think", title: "Highs: thinking and actions", items: ["Racing thoughts, talking fast", "Big plans, feeling unusually important", "Risky spending, driving, or decisions"] },
          { icon: "down", title: "Lows", items: ["Low or empty mood, little interest", "Exhaustion, sleeping a lot", "Hopelessness, or thoughts of death"] },
          { icon: "mixed", title: "Mixed or in between", items: ["Highs and lows at once: agitated and despairing", "Long stretches of feeling well between episodes"] }
        ],
        steps: [
          { title: "A full life history", text: "A clinician asks about past highs and lows, sleep, and family history. Someone who knows you well can help, since highs are hard to see from the inside." },
          { title: "Episode markers", text: "Mania lasts at least a week (or any length if hospital care is needed). Hypomania lasts at least four days and is noticeable to others. Bipolar I involves mania; bipolar II involves hypomania and depression." },
          { title: "Charts and questionnaires", text: "Tracking mood and sleep over weeks, and screeners like the Mood Disorder Questionnaire, help show the pattern." },
          { title: "Checking the body", text: "Thyroid problems, substances, some medications (like steroids), and neurological conditions can cause mood changes, so these are ruled out." }
        ],
        note: { label: "Normal or a concern?", text: "Everyone has good and bad days. Bipolar episodes are different: a clear change from your usual self, lasting days to weeks, often with much less need for sleep, that other people notice." }
      },
      treat: {
        intro: "Medication is usually the foundation, with therapy and daily rhythm work built around it. Treatment continues while you feel well, because preventing the next episode is the goal.",
        meds: [
          { title: "Mood stabilizers", text: "Lithium is one of the best-studied and is linked with lower suicide risk. Others include valproate and lamotrigine, which is often used to prevent depressive episodes." },
          { title: "Some newer antipsychotics", text: "Several treat mania, bipolar depression, or both, and some help prevent episodes." },
          { title: "Antidepressants, with care", text: "On their own they can trigger mania or faster cycling in some people, so they're usually used only alongside a mood stabilizer, if at all." },
          { title: "Checks along the way", text: "Some medicines need regular blood tests (such as lithium levels, kidney, and thyroid). Some, like valproate, carry pregnancy risks, so tell your prescriber if pregnancy is possible." }
        ],
        therapy: [
          { title: "Psychoeducation", text: "Learn your pattern, triggers, and early warning signs. Group programs lower the chance of relapse." },
          { title: "Interpersonal and social rhythm therapy (IPSRT)", text: "Keep sleep, meals, and daily activity steady, and work through relationship stress." },
          { title: "Family-focused therapy", text: "Loved ones learn the condition, communicate with less strain, and help spot early signs." },
          { title: "Cognitive behavioral therapy (CBT)", text: "Helps with depressive thinking and with sticking to the plan that keeps you well." }
        ],
        daily: [
          { title: "Guard your sleep", text: "Keep bed and wake times steady. A short night can be both an early warning sign and a trigger." },
          { title: "Keep a rhythm", text: "Regular meals, light, and activity steady the body clock." },
          { title: "Track mood and sleep", text: "Small daily notes help you and your supporters spot changes early." },
          { title: "Limit alcohol, avoid drugs", text: "Both can trigger episodes and get in the way of medication." }
        ],
        medNote: "Decisions about medication are made together with a prescriber who knows your health history. Please don't change or stop a bipolar medication without talking with them first."
      },
      brain: {
        intro: "Research points to differences in the body clock, emotion circuits, and the reward system. Together they help explain why rhythm and steady care matter so much.",
        regions: ["hypothal", "amygdala", "pfc", "striatum"],
        caption: "A simplified side view. Numbers mark areas linked to bipolar disorder in research. These are average findings, not something a scan can diagnose.",
        points: [
          { region: "hypothal", title: "A body clock that's easily thrown off", text: "A small master clock in the hypothalamus keeps daily rhythms. In bipolar disorder this system seems more sensitive, so lost sleep or a big schedule change can tip mood." },
          { region: "amygdala", title: "Emotion circuits with more swing", text: "The amygdala tends to react more strongly to emotional cues, during episodes and sometimes between them." },
          { region: "pfc", title: "Less steady brakes", text: "The prefrontal cortex helps regulate emotion and impulses. Its control over emotional areas is less steady, especially during episodes." },
          { region: "striatum", title: "A reward system that revs up", text: "The reward system may be extra-responsive to goals and success, which may help explain why big wins or ambitious projects can sometimes tip into mania." },
          { region: null, title: "Why steady treatment protects the brain", text: "Some research suggests untreated episodes can make later ones come more easily. Preventing episodes protects long-term health, thinking, and quality of life." }
        ]
      },
      myths: [
        { myth: "Bipolar means quick mood swings during the day.", fact: "Episodes usually last days to weeks and are a clear change from your usual self. Everyday moodiness is something different." },
        { myth: "Mania is just being really happy.", fact: "It can feel good at first, but it often brings irritability, little sleep, risky choices, and consequences that last." },
        { myth: "If I feel well, I can stop my medication.", fact: "Feeling well often means treatment is working. Stopping suddenly, especially lithium, raises relapse risk. Make changes together with your prescriber." }
      ],
      reflection: "What are your earliest signs that things are shifting, and who could you ask to help you notice them?",
      takeaway: "Bipolar disorder is a long-term condition with real, effective care. Rhythm, early warning signs, and steady treatment are your strongest allies.",
      references: [
        "American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed., text rev.).",
        "Cipriani, A., Hawton, K., Stockton, S., & Geddes, J. R. (2013). Lithium in the prevention of suicide in mood disorders: Updated systematic review and meta-analysis. <em>BMJ, 346</em>, f3646.",
        "Colom, F., Vieta, E., Sánchez-Moreno, J., et al. (2009). Group psychoeducation for stabilised bipolar disorders: 5-year outcome of a randomised clinical trial. <em>British Journal of Psychiatry, 194</em>(3), 260–265.",
        "Dagani, J., Signorini, G., Nielssen, O., et al. (2017). Meta-analysis of the interval between the onset and management of bipolar disorder. <em>Canadian Journal of Psychiatry, 62</em>(4), 247–258.",
        "Frank, E., Kupfer, D. J., Thase, M. E., et al. (2005). Two-year outcomes for interpersonal and social rhythm therapy in individuals with bipolar I disorder. <em>Archives of General Psychiatry, 62</em>(9), 996–1004.",
        "Geddes, J. R., & Miklowitz, D. J. (2013). Treatment of bipolar disorder. <em>The Lancet, 381</em>(9878), 1672–1682.",
        "Johnson, S. L. (2005). Mania and dysregulation in goal pursuit: A review. <em>Clinical Psychology Review, 25</em>(2), 241–262.",
        "McGuffin, P., Rijsdijk, F., Andrew, M., Sham, P., Katz, R., & Cardno, A. (2003). The heritability of bipolar affective disorder and the genetic relationship to unipolar depression. <em>Archives of General Psychiatry, 60</em>(5), 497–502.",
        "Merikangas, K. R., Akiskal, H. S., Angst, J., et al. (2007). Lifetime and 12-month prevalence of bipolar spectrum disorder in the National Comorbidity Survey Replication. <em>Archives of General Psychiatry, 64</em>(5), 543–552.",
        "Phillips, M. L., & Swartz, H. A. (2014). A critical appraisal of neuroimaging studies of bipolar disorder: Toward a new conceptualization of underlying neural circuitry and a road map for future research. <em>American Journal of Psychiatry, 171</em>(8), 829–843."
      ]
    },

    /* ---------------------------------------------------------- C4 */
    {
      id: "understanding-adhd",
      kind: "condition",
      icon: "adhd",
      short: "ADHD",
      hint: "Attention, activity, and impulses",
      tools: ["small-steps", "self-compassion-break"],
      category: "conditions",
      status: "published",
      lastReviewed: "2026-12-01",
      title: "Understanding ADHD",
      description: "What ADHD is (and isn't), how it's recognized in children and adults, how medication and skills help, and what the brain science shows.",
      framework: "Draws on the World Federation of ADHD International Consensus Statement, DSM-5-TR, and current treatment research",
      tags: ["ADHD", "ADD", "attention", "focus", "hyperactivity", "impulsivity", "executive function", "adult ADHD", "stimulants", "neurodevelopmental", "neuroscience", "diagnosis", "medication"],
      what: "Attention-deficit/hyperactivity disorder (ADHD) is a difference in how the brain develops and manages attention, activity, and impulses. It isn't a lack of effort or intelligence. People with ADHD can often focus intensely on what grabs them, but find it harder to direct attention on demand, start and finish tasks, and pause before acting. It begins in childhood and often continues into adulthood.",
      glance: [
        { label: "How common", value: "About 5 to 6 in 100 children and 2 to 3 in 100 adults worldwide." },
        { label: "When it starts", value: "Signs appear in childhood, though many people, especially girls and women, are recognized only as adults." },
        { label: "Treatable?", value: "Yes. Medication, skills, and support make a real difference." }
      ],
      develop: {
        intro: "ADHD is mostly shaped by genes and early brain development. What happens later shapes how much it gets in the way.",
        cols: [
          { tone: "slate", title: "What you're born with", items: ["Genes (ADHD runs in families)", "How the brain develops early on"] },
          { tone: "warm", title: "Early-life factors", items: ["Very early birth or low birth weight", "Exposure to alcohol, tobacco, or lead early in life"] },
          { tone: "sage", title: "What shapes how it goes", items: ["Understanding at home and school", "Structure and support", "Treatment and accommodations"] }
        ],
        outcome: "ADHD is present from early on. Support shapes how much it gets in the way.",
        caption: "A simplified map. Most ADHD comes from many genetic and early-life factors adding up, not one cause.",
        points: [
          { title: "Mostly genetic", text: "ADHD runs strongly in families. Twin studies suggest genes explain about three-quarters of the differences between people in ADHD traits." },
          { title: "Not caused by parenting or sugar", text: "Stressful environments and screens can make focus harder for anyone, but they don't create ADHD. Supportive parenting does help children with ADHD thrive." },
          { title: "It changes shape over time", text: "Running and climbing in childhood often becomes inner restlessness in adults. More demands in adult life (jobs, bills, parenting) can make ADHD more visible, not less." }
        ]
      },
      recognize: {
        groups: [
          { icon: "think", title: "Attention", items: ["Drifting off during dull tasks", "Losing things, missing appointments", "Careless mistakes, trouble following through"] },
          { icon: "body", title: "Activity", items: ["Fidgeting, hard to sit still", "Feeling driven by a motor (often inner restlessness in adults)", "Talking a lot"] },
          { icon: "act", title: "Impulses and feelings", items: ["Interrupting or blurting out", "Hard to wait your turn", "Strong feelings that rise fast"] },
          { icon: "clock", title: "Time and organization", items: ["Starting late, then rushing", "Underestimating how long things take", "Hyperfocus on interesting things, losing track of time"] }
        ],
        steps: [
          { title: "A life history", text: "A clinician asks about now and about childhood. Several signs should have been present before age 12. School reports or a family member's view help." },
          { title: "More than one setting", text: "Signs show up in two or more places (home, school, work) for at least six months and get in the way." },
          { title: "Rating scales", text: "Tools like the Adult ADHD Self-Report Scale, or parent and teacher scales for children, support the conversation. They don't diagnose on their own." },
          { title: "Ruling out look-alikes", text: "Sleep problems, anxiety, depression, thyroid issues, hearing or learning differences, and substance use can look like ADHD or travel with it." }
        ],
        note: { label: "Normal or a concern?", text: "Everyone gets distracted, especially when tired or stressed. ADHD is a lifelong pattern, starting in childhood, that shows up across settings and makes daily life harder." }
      },
      treat: {
        intro: "Treatment aims to make daily life work better. For school-age children and adults, medication is often the most effective single option, and skills, support, and accommodations add a lot. For young children, parent training usually comes first.",
        meds: [
          { title: "Stimulants", text: "Methylphenidate and amphetamine-based medicines are the best-studied ADHD treatments. They work within about an hour, and many people notice clearer focus and fewer impulsive moments." },
          { title: "Non-stimulants", text: "Atomoxetine, viloxazine, guanfacine, and clonidine are options when stimulants aren't a good fit. They take a few weeks to work." },
          { title: "Finding the fit", text: "Doses are adjusted step by step. Lower appetite and trouble sleeping are common side effects. Prescribers check blood pressure and heart rate." },
          { title: "About safety", text: "Taken as prescribed and monitored, these medicines are safe for most people. Treated ADHD is linked with fewer accidents and injuries." }
        ],
        therapy: [
          { title: "CBT for ADHD", text: "Practical skills for planning, time, procrastination, and the self-talk that years of struggle can leave behind." },
          { title: "Coaching and skills groups", text: "Build systems that work with your brain: external reminders, routines, and accountability." },
          { title: "Parent training", text: "For children, helps parents use clear routines, praise, and calm limits that make home life smoother." },
          { title: "Support for the feelings", text: "Years of being misunderstood can bring shame, anxiety, or low self-worth. Therapy helps with these too." }
        ],
        daily: [
          { title: "Make it visible", text: "Calendars, timers, and lists where you can see them do the remembering for you." },
          { title: "Shrink the first step", text: "Start with two minutes, or work alongside someone (body doubling)." },
          { title: "Move and sleep", text: "Exercise sharpens focus for a while after, and sleep makes everything easier." },
          { title: "Ask for accommodations", text: "Schools and workplaces can adjust deadlines, settings, and instructions." }
        ],
        medNote: "Decisions about medication are made together with a prescriber who knows your health history. This guide is for understanding your options, not choosing a medicine."
      },
      brain: {
        intro: "ADHD reflects small, average differences in how brain networks for attention, planning, and reward develop and communicate.",
        regions: ["pfc", "striatum", "dmn"],
        caption: "A simplified side view. Numbers mark areas linked to ADHD in research. These are small average differences across groups. No brain scan can diagnose ADHD in one person.",
        points: [
          { region: "pfc", title: "The brain's planner develops on its own timeline", text: "On average, parts of the cortex involved in attention and planning reach their peak thickness about three years later in children with ADHD, following the same overall pattern." },
          { region: "striatum", title: "Dopamine and the reward system", text: "ADHD involves differences in dopamine and norepinephrine signaling, which help the brain weigh rewards and stay on task. Interest, urgency, and novelty boost these signals, which is why exciting tasks can feel easy and dull ones nearly impossible." },
          { region: "dmn", title: "A wandering mind that barges in", text: "The default mode network is active when the mind wanders. In ADHD it doesn't quiet down as easily during tasks, so daydreams can interrupt focus." },
          { region: null, title: "Why stimulants calm, not rev up", text: "Stimulant medicines boost dopamine and norepinephrine where they're needed for focus, helping the brain's “manager” do its job." }
        ]
      },
      myths: [
        { myth: "Everyone's a little ADHD.", fact: "Everyone gets distracted. ADHD is persistent, starts in childhood, and causes real problems across settings." },
        { myth: "Adults outgrow it.", fact: "Many adults keep having symptoms, though they may look different, like inner restlessness or disorganization." },
        { myth: "ADHD medication leads to addiction.", fact: "Taken as prescribed and monitored, treatment doesn't raise the risk of later substance problems, and studies link it with lower risk." }
      ],
      reflection: "When does your attention work best, and what about those moments could you bring into the harder parts of your day?",
      takeaway: "ADHD is a brain-based difference, not a character flaw. The right supports can turn “why can't I?” into “here's how I do it.”",
      references: [
        "American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed., text rev.).",
        "Cortese, S., Adamo, N., Del Giovane, C., et al. (2018). Comparative efficacy and tolerability of medications for attention-deficit hyperactivity disorder in children, adolescents, and adults: A systematic review and network meta-analysis. <em>The Lancet Psychiatry, 5</em>(9), 727–738.",
        "Faraone, S. V., Banaschewski, T., Coghill, D., et al. (2021). The World Federation of ADHD International Consensus Statement: 208 evidence-based conclusions about the disorder. <em>Neuroscience & Biobehavioral Reviews, 128</em>, 789–818.",
        "Faraone, S. V., & Larsson, H. (2019). Genetics of attention deficit hyperactivity disorder. <em>Molecular Psychiatry, 24</em>(4), 562–575.",
        "Safren, S. A., Sprich, S., Mimiaga, M. J., et al. (2010). Cognitive behavioral therapy vs relaxation with educational support for medication-treated adults with ADHD and persistent symptoms: A randomized controlled trial. <em>JAMA, 304</em>(8), 875–880.",
        "Shaw, P., Eckstrand, K., Sharp, W., et al. (2007). Attention-deficit/hyperactivity disorder is characterized by a delay in cortical maturation. <em>Proceedings of the National Academy of Sciences, 104</em>(49), 19649–19654.",
        "Sonuga-Barke, E. J. S., & Castellanos, F. X. (2007). Spontaneous attentional fluctuations in impaired states and pathological conditions: A neurobiological hypothesis. <em>Neuroscience & Biobehavioral Reviews, 31</em>(7), 977–986.",
        "Volkow, N. D., Wang, G.-J., Kollins, S. H., et al. (2009). Evaluating dopamine reward pathway in ADHD: Clinical implications. <em>JAMA, 302</em>(10), 1084–1091.",
        "Wolraich, M. L., Hagan, J. F., Allan, C., et al. (2019). Clinical practice guideline for the diagnosis, evaluation, and treatment of attention-deficit/hyperactivity disorder in children and adolescents. <em>Pediatrics, 144</em>(4), e20192528."
      ]
    },

    /* ---------------------------------------------------------- C5 */
    {
      id: "understanding-ptsd",
      kind: "condition",
      icon: "ptsd",
      short: "PTSD and trauma",
      hint: "When trauma's alarm stays on",
      tools: ["meet-the-feeling", "self-compassion-break"],
      category: "conditions",
      status: "published",
      lastReviewed: "2026-12-01",
      title: "Understanding PTSD & Trauma",
      description: "Why some reactions to trauma linger, how PTSD is recognized, which therapies and medications help, and how the brain learns safety again.",
      framework: "Draws on DSM-5-TR, ICD-11, the VA/DoD PTSD guideline, and fear-learning research",
      tags: ["PTSD", "trauma", "post-traumatic stress", "complex PTSD", "flashbacks", "nightmares", "CPT", "prolonged exposure", "EMDR", "neuroscience", "diagnosis", "medication"],
      crisis: true,
      what: "Post-traumatic stress disorder (PTSD) can develop after living through or witnessing something terrifying, such as violence, an accident, a disaster, combat, or sexual assault, or after learning it happened to someone close. Most people have strong reactions at first and recover over the following weeks and months. In PTSD, the mind and body stay on alert as if the danger isn't over. It's a survival response that got stuck, not a sign of weakness.",
      glance: [
        { label: "How common", value: "About 6 in 100 U.S. adults have PTSD at some point. Most people who face trauma don't develop it." },
        { label: "When it starts", value: "Usually within the first months after a trauma, though it can appear later." },
        { label: "Treatable?", value: "Yes, even years later. Trauma-focused therapies help many people a great deal." }
      ],
      develop: {
        intro: "Whether PTSD develops depends on what came before, what happened, and, very importantly, what comes after.",
        cols: [
          { tone: "slate", title: "Before", items: ["Earlier trauma or adversity", "Ongoing stress", "Family history of anxiety or depression"] },
          { tone: "warm", title: "During", items: ["How severe or long it was", "Being harmed by another person", "Intense fear or helplessness"] },
          { tone: "sage", title: "After", items: ["Support from others", "Safety and stability", "Room to make sense of it"] }
        ],
        outcome: "Support after trauma is one of the strongest protections against PTSD.",
        caption: "Risk and protective factors before, during, and after a traumatic event. Not developing PTSD isn't a measure of strength, and developing it isn't a failure.",
        points: [
          { title: "Strong reactions at first are normal", text: "Shock, fear, poor sleep, and replaying what happened are common in the first days and weeks. For most people they ease with time and support." },
          { title: "What makes it stick", text: "Avoiding every reminder, ongoing danger, little support, and painful conclusions (“it was my fault,” “nowhere is safe”) can keep the alarm from switching off." },
          { title: "Repeated trauma can look different", text: "Long-lasting or repeated trauma, such as childhood abuse or ongoing violence, can lead to complex PTSD, which adds struggles with emotions, self-worth, and relationships." }
        ]
      },
      recognize: {
        groups: [
          { icon: "replay", title: "Reliving", items: ["Unwanted memories or nightmares", "Flashbacks, as if it's happening again", "Strong body reactions to reminders"] },
          { icon: "act", title: "Avoiding", items: ["Steering clear of places, people, or conversations", "Pushing memories and feelings away"] },
          { icon: "think", title: "Thoughts and mood", items: ["Blame, guilt, or shame", "Feeling cut off or numb", "Seeing the world as completely dangerous"] },
          { icon: "body", title: "On alert", items: ["Jumpy, easily startled", "Trouble sleeping or concentrating", "Irritability or anger"] }
        ],
        steps: [
          { title: "A conversation", text: "A trauma-informed clinician asks what you're experiencing now. You don't have to share every detail of what happened to get help." },
          { title: "The one-month marker", text: "Symptoms in all four areas above lasting more than a month after the event, and causing distress or problems, point toward PTSD." },
          { title: "Short questionnaires", text: "Tools like the PCL-5 help measure and track symptoms. They support the conversation; they don't diagnose on their own." },
          { title: "The whole picture", text: "Depression, substance use, sleep problems, head injury, and physical health often travel with PTSD, so they're part of the check-in." }
        ],
        note: { label: "Normal or a concern?", text: "Strong reactions in the first weeks after trauma are common and often ease with time and support. If they last more than a month, or are getting worse, it's a good time to reach out." }
      },
      treat: {
        intro: "PTSD is very treatable, even years after the event. Guidelines recommend trauma-focused therapy as the first choice, and medication can help too. You set the pace.",
        therapy: [
          { title: "Cognitive processing therapy (CPT)", text: "Look closely at stuck beliefs about the trauma, like blame, safety, and trust, and loosen their grip." },
          { title: "Prolonged exposure (PE)", text: "Gradually and safely approach memories and avoided places, so they lose their power." },
          { title: "EMDR", text: "Recall the memory while following guided eye movements, helping it become less vivid and more like the past." },
          { title: "Trauma-focused CBT", text: "A well-supported approach for children and teens, with caregivers involved." }
        ],
        meds: [
          { title: "SSRIs and SNRIs", text: "Sertraline, paroxetine, and venlafaxine have the most evidence and can ease intrusive memories, low mood, and anxiety." },
          { title: "For nightmares", text: "Prazosin is sometimes used for trauma-related nightmares, though research results are mixed." },
          { title: "About benzodiazepines", text: "Generally not recommended for PTSD. They don't treat it and may get in the way of recovery." },
          { title: "Medication and therapy together", text: "For some people, medication takes enough of the edge off to make therapy easier to engage in." }
        ],
        daily: [
          { title: "Ground in the present", text: "Name five things you see, feel your feet on the floor, and remind yourself of today's date." },
          { title: "Rebuild routine", text: "Predictable days help the nervous system learn that now is different from then." },
          { title: "Let people in", text: "Being with supportive people helps, even if you never talk about the trauma." },
          { title: "Go gently with alcohol", text: "It can numb for a night but worsens sleep and symptoms over time." }
        ],
        medNote: "Decisions about medication are made together with a prescriber who knows your health history. This guide is for understanding your options, not choosing a medicine."
      },
      brain: {
        intro: "After trauma, the brain's job is to keep you safe. In PTSD, the systems that tell the difference between “then” and “now” have a harder time doing their work.",
        regions: ["amygdala", "hippo", "pfc"],
        caption: "A simplified side view. Numbers mark areas linked to PTSD in research. These are average findings, not something a scan can diagnose.",
        points: [
          { region: "amygdala", title: "An alarm that stays sensitive", text: "The amygdala reacts quickly and strongly to anything that resembles the trauma: a sound, a smell, a tone of voice." },
          { region: "hippo", title: "A memory without a timestamp", text: "The hippocampus helps file memories with a time and place. When trauma memories aren't fully filed, reminders can feel like it's happening now." },
          { region: "pfc", title: "Brakes that need strengthening", text: "The front of the brain helps signal “that was then, I'm safe now.” In PTSD it's less active, so the alarm is harder to calm." },
          { region: null, title: "Fear can be unlearned", text: "Trauma-focused therapies build new safety memories that compete with old fear. This is called extinction learning, and it's a core reason these therapies work." }
        ]
      },
      myths: [
        { myth: "Only soldiers get PTSD.", fact: "Anyone can develop PTSD after a frightening event, including accidents, assault, disasters, medical emergencies, or sudden loss." },
        { myth: "If it didn't start right away, it's not PTSD.", fact: "Symptoms can appear or worsen months or even years later." },
        { myth: "Talking about it will only make it worse.", fact: "In trauma-focused therapy, approaching memories gradually and with support is what helps them lose their grip. You stay in control of the pace." }
      ],
      reflection: "What helps you feel even a little safer in your body right now, and who helps you feel less alone?",
      takeaway: "PTSD is the mind trying to keep you safe after the danger has passed. With the right help, memories can belong to your past instead of your present.",
      references: [
        "American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5th ed., text rev.).",
        "Brewin, C. R., Andrews, B., & Valentine, J. D. (2000). Meta-analysis of risk factors for posttraumatic stress disorder in trauma-exposed adults. <em>Journal of Consulting and Clinical Psychology, 68</em>(5), 748–766.",
        "Kessler, R. C., Berglund, P., Demler, O., Jin, R., Merikangas, K. R., & Walters, E. E. (2005). Lifetime prevalence and age-of-onset distributions of DSM-IV disorders in the National Comorbidity Survey Replication. <em>Archives of General Psychiatry, 62</em>(6), 593–602.",
        "Milad, M. R., & Quirk, G. J. (2012). Fear extinction as a model for translational neuroscience: Ten years of progress. <em>Annual Review of Psychology, 63</em>, 129–151.",
        "Ozer, E. J., Best, S. R., Lipsey, T. L., & Weiss, D. S. (2003). Predictors of posttraumatic stress disorder and symptoms in adults: A meta-analysis. <em>Psychological Bulletin, 129</em>(1), 52–73.",
        "Shin, L. M., & Liberzon, I. (2010). The neurocircuitry of fear, stress, and anxiety disorders. <em>Neuropsychopharmacology, 35</em>(1), 169–191.",
        "U.S. Department of Veterans Affairs & Department of Defense. (2023). <em>VA/DoD clinical practice guideline for the management of posttraumatic stress disorder and acute stress disorder</em>.",
        "World Health Organization. (2019). <em>International classification of diseases</em> (11th rev.). Complex post-traumatic stress disorder (6B41)."
      ]
    }
  ],

  /* -----------------------------------------------------------
     DEVELOPMENT PLAN · not shown publicly.
     Move a topic into `resources` above when it's written and approved.
     ----------------------------------------------------------- */
  planned: [
    { category: "mind-body",     title: "Anxiety vs. Depression vs. Stress" },
    { category: "mind-body",     title: "The Window of Tolerance" },
    { category: "relationships", title: "The Negative Interaction Cycle (EFT)" },
    { category: "relationships", title: "Repair Attempts & Emotional Connection" },
    { category: "identity",      title: "Identity Beyond Achievement" },
    { category: "identity",      title: "Finding Meaning & Hope" },
    { category: "identity",      title: "Navigating Life Transitions" },
    { category: "awareness",     title: "Understanding Emotions as Information" },
    { category: "awareness",     title: "Self-Compassion vs. Self-Criticism" },
    { category: "awareness",     title: "Mindfulness & Cognitive Defusion" },
    { category: "awareness",     title: "Somatic Awareness & Grounding" },
    { category: "growth",        title: "Rumination vs. Problem-Solving" },
    { category: "growth",        title: "Understanding Burnout" },
    { category: "growth",        title: "Psychological Flexibility (ACT)" }
  ]
};
