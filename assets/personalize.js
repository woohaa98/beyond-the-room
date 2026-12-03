/* Beyond the Room · personalize.js
   Small helpers that reflect a person's own words back to them inside a tool.
   Everything runs on this device. Nothing is stored, sent, or read by any server or AI.
   Usage: BTRP.you("I snapped at my partner") -> "you snapped at your partner"
          BTRP.others("I snapped at my partner") -> "someone else snapped at their partner"
          BTRP.topic("my boss criticized me") -> "work"
          BTRP.quote("Too much going on.") -> "too much going on" */
(function () {
  "use strict";
  var PAST = {};
  "was were had did made said felt got lost forgot left sent told ate broke fell gave took went came ran thought bought kept spent let hit hurt put quit read set shut cut wrote spoke heard saw sat stood woke slept wore won began drank drove forgave hid knew meant met paid rode rang sang sold sought taught threw understood".split(" ").forEach(function (w) { PAST[w] = 1; });
  var IRR3 = { have: "has", do: "does", go: "goes", am: "is", be: "is", "don't": "doesn't", can: "can", "can't": "can't", could: "could", should: "should", would: "would", will: "will", might: "might", must: "must", may: "may", "couldn't": "couldn't", "won't": "won't", "wouldn't": "wouldn't", "shouldn't": "shouldn't", was: "was" };

  function clean(t, max) {
    t = String(t == null ? "" : t).trim().replace(/\s+/g, " ").replace(/[.!?…]+$/, "");
    if (max && t.length > max) t = t.slice(0, max).replace(/\s+\S*$/, "") + "…";
    return t;
  }
  function third(v) {
    var w = v.toLowerCase();
    if (IRR3[w]) return IRR3[w];
    if (PAST[w] || /ed$/.test(w)) return v;
    if (/(s|sh|ch|x|z|o)$/.test(w)) return v + "es";
    if (/[^aeiou]y$/.test(w)) return v.slice(0, -1) + "ies";
    return v + "s";
  }
  /* first person to second person: "I'm scared my work isn't good" -> "you're scared your work isn't good" */
  function you(raw) {
    var t = clean(raw);
    if (!t) return "";
    return t
      .replace(/\bI'm\b/g, "you're").replace(/\bI've\b/g, "you've").replace(/\bI'll\b/g, "you'll").replace(/\bI'd\b/g, "you'd")
      .replace(/\bI am\b/g, "you are").replace(/\bI was\b/g, "you were").replace(/\bI\b/g, "you")
      .replace(/\bmyself\b/gi, "yourself").replace(/\bmine\b/gi, "yours").replace(/\bmy\b/gi, "your").replace(/\bme\b/gi, "you")
      .replace(/^./, function (c) { return c.toLowerCase(); });
  }
  function swapThey(t) {
    return t
      .replace(/\bI'm\b/g, "they're").replace(/\bI've\b/g, "they've").replace(/\bI'll\b/g, "they'll").replace(/\bI'd\b/g, "they'd")
      .replace(/\bI am\b/g, "they are").replace(/\bI was\b/g, "they were").replace(/\bI\b/g, "they")
      .replace(/\bmyself\b/gi, "themselves").replace(/\bmine\b/gi, "theirs").replace(/\bmy\b/gi, "their").replace(/\bme\b/gi, "them");
  }
  /* "I snapped at my partner" -> "someone else snapped at their partner"; null if it can't be turned cleanly */
  function others(raw) {
    var t = clean(raw), m;
    if (!t || t.length > 140) return null;
    if ((m = t.match(/^i(?:'m| am)\s+(.+)$/i))) return "someone else is " + swapThey(m[1]);
    if ((m = t.match(/^i(?:'ve| have)\s+(.+)$/i))) return "someone else has " + swapThey(m[1]);
    if ((m = t.match(/^i(?:'ll| will)\s+(.+)$/i))) return "someone else will " + swapThey(m[1]);
    if ((m = t.match(/^i was\s+(.+)$/i))) return "someone else was " + swapThey(m[1]);
    if ((m = t.match(/^i\s+([a-z']+)\b(.*)$/i))) return "someone else " + third(m[1]) + swapThey(m[2]);
    if ((m = t.match(/^my\s+(.+)$/i))) return "someone else's " + swapThey(m[1]);
    return null;
  }
  /* for quoting inside a sentence: lowercase the first letter unless it starts with "I" */
  function quote(raw, max) {
    var t = clean(raw, max || 120);
    return /^I\b/.test(t) ? t : t.replace(/^./, function (c) { return c.toLowerCase(); });
  }
  var TOPICS = [
    ["partner", /\b(partner|husband|wife|boyfriend|girlfriend|spouse|fianc[eé]e?)\b/i],
    ["kids", /\b(kids?|child(ren)?|son|daughter|toddler|baby|parenting)\b/i],
    ["family", /\b(mom|mother|dad|father|parents?|family|sister|brother|in-laws?|grandma|grandpa)\b/i],
    ["work", /\b(boss|manager|coworkers?|colleagues?|work|job|meeting|deadline|clients?|sessions?|internship|career|team)\b/i],
    ["school", /\b(exams?|tests?|school|class|grades?|study|studying|homework|college|professor|thesis)\b/i],
    ["friends", /\b(friends?|friendship)\b/i],
    ["body", /\b(body|weight|looks?|appearance|skin|eating)\b/i],
    ["lonely", /\b(lonely|alone|left out|ignored|rejected|excluded|unwanted|isolated)\b/i],
    ["tired", /\b(tired|exhausted|overwhelmed|too much|burn(ed|t) out|stressed|behind|drained)\b/i],
    ["money", /\b(money|rent|bills?|debt|afford|budget)\b/i],
    ["health", /\b(sick|illness|pain|doctor|diagnosis|health|hospital)\b/i],
    ["mistake", /\b(mistake|messed up|screwed up|failed|forgot|late|wrong|snapped|yelled|embarrass\w*)\b/i]
  ];
  function topic(raw) {
    var t = String(raw || "");
    for (var i = 0; i < TOPICS.length; i++) if (TOPICS[i][1].test(t)) return TOPICS[i][0];
    return null;
  }
  window.BTRP = { clean: clean, you: you, others: others, quote: quote, topic: topic };
})();
