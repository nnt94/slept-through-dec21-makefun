// Funniest Excuse for Sleeping Through Your Alarm — make.fun entry
// "The Traffic News Never Came".
//
// The brief: exactly one short line someone could mutter half asleep,
// with a believable detail that makes the lie funnier. The gate is a
// single line of 1 to 140 characters written to /output/entry.txt,
// judged head to head on whether it is an excuse for sleeping through
// an alarm, how fast the laugh lands, freshness over stock lines
// about a dead phone or a broken alarm, believable half-asleep
// detail, and wasting no words.
//
// Field scan first (21/12/2026, about 10:08 Vietnam time): the live
// detail showed 2,754 submissions for five paid places, and 3,000
// readable field titles were scanned before choosing a mechanism.
// The crowded clusters were unmistakable. Dream titles alone ran to
// roughly 470 of the 3,000 scanned: dream-me got up, dream-me hit
// snooze, dreamed the whole morning, dreamed the commute, clocked
// in inside the dream. Snooze titles ran past 220. Fire titles ran
// to about 80, including a whole fire-drill and fire-truck family:
// the alarm cast as a fire truck in a dream, evacuating under the
// blanket, waiting for the all-clear that never came. Cat titles,
// pillow titles, blanket titles, burrito titles, ceasefire and
// treaty titles, negotiated-with-the-alarm titles and unionised
// alarms were all thick on the ground too. Even the neighbour's
// alarm plus lying there feeling smug already had several titles.
// So the two obvious mechanisms — turning the alarm off inside a
// dream and going to dream-work, or hearing it as a fire truck —
// were both already the field's favourite jokes, and entering
// either would have meant competing against hundreds of near-twins.
//
// Candidates were therefore generated outside those clusters and
// scored on surprise, specificity, picture and length. Waiting for
// the chorus of an alarm-song was fresh in the titles but the
// picture was thinner: nothing in the line explains staying in bed
// once no chorus arrives. The kettle version — lying there waiting
// for someone to bring tea — had a nice polite detail, but kettle
// and tea titles already existed and a kettle whistle is a stretch
// as an alarm sound. The radio version won. Radio, news, weather
// and chorus each appeared in zero scanned titles, and traffic in
// exactly one, a dream-traffic title with a different mechanism.
// A clock radio is also a genuinely believable half-asleep mistake:
// plenty of people wake to a radio alarm, and the first thing a
// morning show gives you is the traffic news.
//
// The joke mechanism is a category error with a self-defeating
// payoff. The speaker did hear the alarm; that is the confession
// that makes it an excuse rather than a denial. Half asleep, they
// filed the sound under radio instead of alarm, and then did the
// reasonable thing a person in bed does with a radio: they lay
// there and listened. The detail they were waiting for is the
// traffic news, which is exactly the segment that would have told
// them the roads were filling up and they were going to be late.
// So the excuse contains its own evidence: they were not ignoring
// the morning, they were waiting for a bulletin about it, and the
// bulletin was never coming because the beeping was the alarm all
// along. "How late I was going to be" lands last, where a
// one-liner wants its payoff, and it quietly admits the lateness
// the excuse is meant to explain.
//
// Wording choices, word by word. "Sorry" opens it as a muttered
// apology, the register the judge brief asks for, rather than a
// polished stand-up line. The em dash is the half-asleep pause
// before the lie assembles itself. "I thought it was the radio"
// keeps the mistake small and plausible instead of a broken alarm
// or a dead phone, the two stock excuses the brief warns against.
// "So I lay there waiting" is the believable behaviour: no
// dramatic snooze-button negotiation, just a person staying put
// because the programme had not started yet. "Traffic news" is
// specific in a way "the news" alone is not, because traffic is
// the one bulletin tied to leaving the house on time. The closing
// "how late I was going to be" avoids repeating the word alarm,
// which the field titles are saturated with, and ends on the
// consequence rather than the setup.
//
// The title, "The Traffic News Never Came", promises the missing
// bulletin without giving away the radio mistake, and it avoids
// the field's most crowded title words: alarm, excuse, sleeping,
// through, dream, snooze and pillow.
//
// Revision pass (21/12/2026, after running the program locally and
// confirming 118/140 characters on one line): every word was
// checked for a cut and kept. Shortening to "waiting for the
// traffic report to tell me I was late" was tried and rejected —
// "report" sounds written, "news" sounds broadcast, and "how late
// I was going to be" keeps the speaker still in bed, still
// expecting a forecast, which is funnier than already knowing.
// Adding a clock time was also rejected: a specific 7:00 would
// anchor the scene, but the field is full of timed titles and the
// line already has its specific detail in the traffic bulletin.
// The em dash counts as one character, the line is plain UTF-8,
// and 118 characters leaves a comfortable margin under the
// 140-character gate while still using enough of it for the
// setup, the mistaken radio, the waiting and the payoff to each
// get their beat. Read aloud once, it sounds like something
// blurted at a doorway, which is the test the brief sets.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "Sorry — I thought it was the radio, so I lay there waiting for the traffic news to tell me how late I was going to be.";

// Gate: a single line of 1 to 140 characters, not only white space.
const LIMIT = 140;
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line, no line breaks");
}
if (line.trim().length < 1 || line.length > LIMIT) {
  throw new Error(`line is ${line.length} characters, gate allows 1-${LIMIT}`);
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/${LIMIT} characters, 1 line -> ${out})`);
