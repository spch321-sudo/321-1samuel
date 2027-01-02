/* mem321.en.js — 由 assemble_en.py 產生（題庫：bank/321-1samuel.json ＋ mem_en_code.js）。請勿手改；要改題庫改 JSON、要改程式改 mem_en_code.js，再重新組裝。 */
const MEM_BOOK = "1 Samuel", MEM_REF = "1 Samuel", MEM_ABBR = [], MEM_UNIT = "Chapter", MEM_APP = "321 1 Samuel Study Notes";
const MEM_BANK = {
  1: { ask: ["What kind of woman did Hannah tell Eli she was, and what had she done before Yahweh?", 15, 15], cloze: ["sorrowful spirit", "poured out my soul"],
       keys: [["Sorrow", "Provoked by her rival, Hannah weeps and does not eat; her heart is grieved", "1:1–8"], ["Pray", "She pours out her soul before Yahweh and vows a vow, asking for a son", "1:9–18"], ["Give", "When the son is born, she gives Samuel to Yahweh", "1:19–28"]],
       pic: "At the door of the temple in the early morning, a woman kneels with her head bowed in prayer, her lips moving slightly; by the doorpost sits the aged priest, watching her from a distance." },
  2: { ask: ["Hannah says there is no one as holy as whom, and no rock like whom?", 2, 2], cloze: ["holy as Yahweh", "rock like our God"],
       keys: [["Holy", "There is no one as holy as Yahweh, nor is there any rock like our God", "2:1–2"], ["Raised", "God raises up the poor out of the dust and makes them sit with princes", "2:3–10"], ["Brought low", "Eli’s sons despise the offering and are lightly esteemed by God", "2:11–36"]],
       pic: "A woman looks up to the sky and sings, both hands raised high; behind her, a child in a little robe stands quietly ministering in the temple." },
  3: { ask: ["What did Samuel finally answer Yahweh?", 10, 10], cloze: ["Speak", "servant hears"],
       keys: [["Call", "Yahweh calls Samuel, three times in a row", "3:1–8"], ["Hear", "Eli teaches him to answer: Speak, for your servant hears", "3:9–14"], ["Tell", "Samuel hides nothing, and all come to know him as a prophet", "3:15–21"]],
       pic: "The temple at night, with one lamp still burning; a small boy sits up on his bed, straining to listen, and beside him an aged priest gently points ahead." },
  4: { ask: ["The elders said to bring the ark into the camp. What was it for?", 3, 3], cloze: ["The glory has departed from Israel"],
       keys: [["Defeat", "Israel is defeated before the Philistines at Ebenezer", "4:1–2"], ["Ark", "The ark is brought in as a lucky charm, and in the end the ark is taken", "4:3–11"], ["Glory", "Eli dies, and the name Ichabod declares that the glory has departed", "4:12–22"]],
       pic: "In the dust of the battlefield, a cart carrying a golden chest is led away by the enemy army; far off, before a city gate, an old man falls backward from his seat." },
  5: { ask: ["Early the next day, what did the people of Ashdod see had happened to Dagon?", 3, 3], cloze: ["Dagon had fallen on his face"],
       keys: [["Taken", "The Philistines take the ark and carry it into the house of Dagon", "5:1–2"], ["Fallen", "Dagon falls twice, and his head and both the palms of his hands are cut off", "5:3–5"], ["Calamity", "Yahweh’s hand strikes city after city, and the Philistines panic", "5:6–12"]],
       pic: "A temple in the morning light: an idol lies with its face to the ground, its head and hands cut off on the threshold, while beside it a golden chest sits undisturbed." },
  6: { ask: ["What question did the men of Beth Shemesh ask?", 20, 20], cloze: ["stand before Yahweh"],
       keys: [["Send", "The Philistines consult their priests and decide to send the ark back", "6:1–9"], ["Straight", "Two milk cows take the straight way along the highway to Beth Shemesh", "6:10–18"], ["Fear", "The men of Beth Shemesh look into the ark, and are afraid before the holy God", "6:19–21"]],
       pic: "On the highway through the fields, two cows pull a wooden cart straight ahead, with a golden chest on the cart; the farmers by the road put down their sickles, look up, and shout for joy." },
  7: { ask: ["When Samuel set up the stone and named it Ebenezer, what did he say?", 12, 12], cloze: ["Yahweh helped us until now", "Ebenezer"],
       keys: [["Return", "They put away the foreign gods and return to Yahweh with all their heart", "7:1–4"], ["Pray", "At Mizpah they fast and confess their sin; Samuel offers a lamb and cries out", "7:5–11"], ["Stone", "He sets up Ebenezer, to remember that God has helped all along", "7:12–17"]],
       pic: "In a valley in the wilderness, a great stone newly set up stands on the grass; an old man stretches his hand toward it and points to the sky, and the crowd behind him lift both hands high." },
  8: { ask: ["Yahweh told Samuel what the people’s demand really amounted to. What was it?", 7, 7], cloze: ["they have rejected me", "king over them"],
       keys: [["Old", "Samuel is old, and his sons do not walk in his ways", "8:1–3"], ["Ask", "The elders ask for a king, like all the nations", "8:4–9"], ["Warn", "Samuel warns them of the way of the king, but the people still refuse to listen", "8:10–22"]],
       pic: "A white-haired old man sits under a tree, facing a group of elders gathered around him; the old man bows his head in prayer, while the elders point to the cities of the nations far away." },
  9: { ask: ["What did Yahweh tell Samuel to do with the man who would come tomorrow?", 16, 16], cloze: ["you shall anoint him to be prince over my people Israel"],
       keys: [["Donkeys", "Kish’s donkeys are lost, and Saul takes a servant to look for them", "9:1–10"], ["Meeting", "Samuel meets him face to face, and Yahweh shows that this man will have authority over his people", "9:11–17"], ["Table", "Samuel invites him to eat with him, having kept a portion of the sacrifice for him", "9:18–27"]],
       pic: "On a hillside road at dusk, a tall young man and a servant, out looking for the lost donkeys, walk toward the city gate; at the gate stands a white-haired old seer, smiling in welcome." },
  10: { ask: ["After Saul left Samuel, what did God give him?", 9, 9], cloze: ["God gave him another heart"],
       keys: [["Anointed", "Samuel pours the oil on Saul’s head", "10:1–8"], ["New", "God gives him another heart, and he prophesies together with the prophets", "10:9–16"], ["Chosen", "Saul is chosen by lot, yet he is hiding among the baggage", "10:17–27"]],
       pic: "A tall young man stands with his head bowed, and an old man slowly pours the oil from a vial onto his head; the servant stands a long way off, looking on." },
  11: { ask: ["After the victory, the people wanted to kill those who had despised Saul. What did Saul say?", 13, 13], cloze: ["rescued Israel", "put to death"],
       keys: [["Spirit", "God’s Spirit comes mightily on Saul, and his anger burns hot", "11:1–6"], ["Rescue", "He calls out all Israel and rescues Jabesh Gilead", "11:7–11"], ["Mercy", "Saul allows no one to be put to death, and the kingdom is renewed at Gilgal", "11:12–15"]],
       pic: "In the wilderness at dawn, three companies of men pour down the hillsides toward the enemy camp; in the center a tall king raises his hand for everyone to stop, and in the distance someone lowers his sword." },
  12: { ask: ["Samuel says that although they have done this evil, what must they do now?", 20, 20], cloze: ["don’t turn away", "with all your heart"],
       keys: [["King", "In truth Yahweh was your king", "12:1–15"], ["Fear", "God sends thunder and rain, and the people are afraid and confess their sin", "12:16–19"], ["Pray", "Samuel says he will by no means cease to pray for you", "12:20–25"]],
       pic: "Among the wheat fields, a white-haired old man stands before the people, the sky thick with thunderclouds; the farmers bow their heads, and a young king stands at his side." },
  13: { ask: ["What did Samuel tell Saul he had done?", 13, 13], cloze: ["You have done foolishly", "not kept the commandment of Yahweh your God"],
       keys: [["Fear", "The great Philistine army arrives, and the people hide in caves", "13:1–7"], ["Haste", "Samuel does not come at the set time, and Saul offers the burnt offering himself", "13:8–10"], ["Loss", "Samuel rebukes him: his kingdom will not continue", "13:11–14"]],
       pic: "In the camp, wind and sand shake the tents, and a king stands beside the altar; on a distant hillside a white-haired prophet is coming at a quick pace, and only a scattering of soldiers is left around." },
  14: { ask: ["Jonathan says there is no restraint on Yahweh to save by what?", 6, 6], cloze: ["no restraint on Yahweh to save", "by many or by few"],
       keys: [["Faith", "Jonathan trusts Yahweh, who saves whether by many or by few", "14:1–14"], ["Oath", "Saul swears a rash oath, and the people are faint", "14:15–30"], ["Save", "God saves Israel, and the people rescue Jonathan", "14:31–46"]],
       pic: "Between steep crags, a young man and the young man who bears his armor climb up on their hands and feet; at the top of the cliff are the fires of the enemy garrison, and a streak of dawn light shows in the sky." },
  15: { ask: ["Samuel says there is something Yahweh delights in that matters more than burnt offerings. What is it?", 22, 22], cloze: ["to obey is better than sacrifice", "to listen than the fat of rams"],
       keys: [["Command", "God commands Saul to strike the Amalekites", "15:1–9"], ["Spared", "Saul keeps back the best of the sheep and cattle, saying they are to be sacrificed to God", "15:10–21"], ["Obey", "To obey is better than sacrifice; Saul is rejected", "15:22–35"]],
       pic: "Beside an altar in the wilderness, a herd of fat cattle and sheep is penned inside a fence; a white-haired prophet points at them, and the king stands with his head bowed, his hand gripping the skirt of the prophet’s robe." },
  16: { ask: ["Yahweh told Samuel how his way of seeing differs from man’s. What is the difference?", 7, 7], cloze: ["outward appearance", "the heart"],
       keys: [["See", "Yahweh does not look at the outward appearance; he looks at the heart", "16:1–7"], ["Anoint", "The oil is poured on the head of David the shepherd, and Yahweh’s Spirit comes mightily on him", "16:8–13"], ["Harp", "David plays the harp to serve Saul, and Saul is refreshed and well", "16:14–23"]],
       pic: "In the field, an old man pours the oil from a horn onto the head of a young shepherd, while his older brothers stand behind, wide-eyed; by the hillside a flock of sheep grazes quietly." },
  17: { ask: ["According to David, whose is the battle?", 47, 47], cloze: ["doesn’t save with sword and spear", "the battle is Yahweh’s"],
       keys: [["Giant", "Goliath taunts the ranks for forty days, and the Israelites are dismayed and afraid", "17:1–31"], ["Faith", "David draws on what he has been through and relies on the living God", "17:32–47"], ["Stone", "A single stone brings Goliath down; the battle is Yahweh’s", "17:48–58"]],
       pic: "In the valley, a shepherd boy holding a sling and a stone faces a giant clad in bronze armor and many times his height, while the armies on the hills on either side hold their breath and watch." },
  18: { ask: ["What does the text say about how David behaved, and about Yahweh and him?", 14, 14], cloze: ["wisely", "Yahweh was with him"],
       keys: [["Knit", "The souls of Jonathan and David are knit together, and they make a covenant", "18:1–5"], ["Jealousy", "The women’s song makes Saul angry, and from that day on he watches David", "18:6–9"], ["Afraid", "Yahweh has departed from Saul, and he is afraid of David", "18:10–16"]],
       pic: "A prince takes off the robe he is wearing and his bow, and hands them to the shepherd boy standing before him; in the distance the king sits with his head lowered, his eyes fixed on them." },
  19: { ask: ["What good did Jonathan speak of David to Saul?", 4, 4], cloze: ["Don’t let the king sin against his servant", "his works have been very good toward you"],
       keys: [["Speak", "Jonathan speaks good of David to Saul", "19:1–7"], ["Let down", "Michal lets David down through the window", "19:8–17"], ["Flee", "David flees to Ramah and comes to Samuel", "19:18–24"]],
       pic: "At a window by night, a woman slowly lowers a young man outside the wall on a thick rope; on the bed in the room, a human shape lies under the covers." },
  20: { ask: ["As the two part, what does Jonathan remind David of?", 42, 42], cloze: ["Yahweh is between me and you", "forever"],
       keys: [["Covenant", "Jonathan and David make a covenant before Yahweh", "20:1–17"], ["Arrows", "Three arrows are the secret signal between the two", "20:18–40"], ["Tears", "The two kiss each other, weep, and say farewell", "20:41–42"]],
       pic: "Beside a rock in the wilderness, two young men hold each other tightly in tears; in the distance, three arrows from the sky have fallen onto the grass." },
  21: { ask: ["David laid up these words in his heart. How did he feel toward Achish the king of Gath?", 12, 12], cloze: ["in his heart", "very afraid of Achish"],
       keys: [["Bread", "The priest gives the holy bread to hungry David", "21:1–6"], ["Sword", "David takes the sword of Goliath", "21:7–9"], ["Fear", "He flees to Gath and pretends to be insane to stay alive", "21:10–15"]],
       pic: "At the city gate at dusk, a man in ragged clothes scribbles on the doors of the gate, and the passers-by frown and draw back; at his waist he carries a long sword wrapped in cloth." },
  22: { ask: ["What kinds of people gathered themselves to David?", 2, 2], cloze: ["distress", "debt", "discontented"],
       keys: [["Cave", "David escapes to Adullam’s cave, and the discontented gather to him", "22:1–5"], ["Slaughter", "Saul kills the priests of Nob, though the king’s servants will not put out their hand", "22:6–19"], ["Shelter", "David takes in Abiathar and tells him, “Don’t be afraid”", "22:20–23"]],
       pic: "At the mouth of a cave, a young man sits on a rock with weary people gathered around him; in the distance, the setting sun lights up a single dove that has escaped." },
  23: { ask: ["Jonathan went to David. What did he do for him?", 16, 16], cloze: ["in God", "strengthened his hand"],
       keys: [["Inquire", "David first inquires of Yahweh, and only then goes to save Keilah", "23:1–6"], ["Escape", "God shows that the men of Keilah will hand him over, and David leaves", "23:7–14"], ["Strengthen", "Jonathan strengthens David’s hand in God", "23:15–29"]],
       pic: "In the woods, a prince and a fugitive clasp hands and look up to the sky together; on a distant hilltop are the torches of the searchers." },
  24: { ask: ["David says, “Yahweh forbid” that he should stretch out his hand against Saul. Why?", 6, 6], cloze: ["Yahweh’s anointed", "stretch out my hand against him"],
       keys: [["Cave", "Saul enters the cave, while David is hidden in its innermost parts", "24:1–3"], ["Robe", "David cuts off the skirt of the robe, yet his heart strikes him and he will not harm Saul", "24:4–7"], ["Bow", "David bows down, and Saul weeps and admits that David is more righteous than he", "24:8–22"]],
       pic: "In the cave, a young man holds in his hand a piece from the skirt of a robe and looks at the king outside the cave mouth, whose back is turned to him; there is no triumph on his face, only stillness." },
  25: { ask: ["David blesses Abigail because she kept him from doing what?", 33, 33], cloze: ["Blessed is your discretion", "avenging myself with my own hand"],
       keys: [["Fool", "Nabal is foolish and scorns David’s request", "25:1–13"], ["Wise", "Abigail hurries to prepare a gift and speaks her counsel to David", "25:14–31"], ["Kept back", "David accepts her counsel and does not avenge himself with his own hand", "25:32–44"]],
       pic: "On a mountain road, a woman leading a train of donkeys loaded with food gets down from her donkey and bows low before a young man holding a sword; his sword stops in mid-air." },
  26: { ask: ["David says Yahweh delivered the king into his hand today, yet what would he not do?", 23, 23], cloze: ["wouldn’t stretch out my hand", "righteousness and his faithfulness"],
       keys: [["Night", "By night he enters Saul’s camp, where Saul and the people lie sleeping", "26:1–7, 12"], ["Spear", "He does not strike with the spear, but only takes away the spear and the jar of water", "26:8–16"], ["Honor", "David honors the anointed one and leaves righteousness to Yahweh", "26:17–25"]],
       pic: "A camp on a moonlit night: a man steps softly past the sleeping soldiers and stoops to pick up the spear stuck in the ground and the jar of water; on the distant hills the moonlight is pouring down." },
  27: { ask: ["David said in his heart that one day what would happen to him, and that nothing was better for him than what?", 1, 1], cloze: ["perish one day by the hand of Saul", "escape into the land of the Philistines"],
       keys: [["Fear", "David says in his heart that one day he will perish by the hand of Saul", "27:1"], ["Escape", "With six hundred men he goes over to Achish king of Gath", "27:2–7"], ["Conceal", "He settles in Ziklag and conceals the truth from Achish", "27:8–12"]],
       pic: "On a mountain road toward evening, a weary man leads a donkey, followed by a company of old and young; ahead is an unfamiliar city gate, and a stone by the roadside bears no mark at all." },
  28: { ask: ["When Saul inquired of Yahweh, how did Yahweh respond?", 6, 6], cloze: ["by dreams", "by prophets"],
       keys: [["Fear", "The Philistine armies gather, and Saul’s heart trembles", "28:1–5"], ["Silence", "He inquires of Yahweh, but God does not answer by dreams or by prophets", "28:6"], ["Darkness", "By night he seeks out a woman who has a familiar spirit, and hears a heavy word of what is to come", "28:7–25"]],
       pic: "In a small house deep in the night, a man in disguise lies face down on the ground, with a dim lamp before him; far off outside the window, the fires of an army camp flicker." },
  29: { ask: ["What was Achish’s judgment of David?", 6, 6], cloze: ["return into the land of the Philistines", "went up to Jezreel"],
       keys: [["Suspicion", "The Philistine princes grow suspicious of David and want him sent back", "29:1–5"], ["Withdraw", "Achish says David is upright, yet still asks him to go back", "29:6–10"], ["Protected", "David goes back in the morning; God spares him from lining up in battle against Israel", "29:11"]],
       pic: "Outside the army camp in the early morning, a man turns and leads his company back the way they came, with the enemy army drawn up in ordered ranks behind him; a faint light of dawn shows on the horizon." },
  30: { ask: ["When all the people were grieved for their sons and daughters, what did David do?", 6, 6], cloze: ["Yahweh", "strengthened"],
       keys: [["Burned", "Ziklag is burned, and their families are taken captive", "30:1–5"], ["Strengthened", "David strengthens himself in Yahweh, inquires of him, and then pursues", "30:6–20"], ["Share", "David makes it a statute: those who go into battle and those who stay by the baggage share alike", "30:21–31"]],
       pic: "Before the burned city, a man kneels in the ashes and looks up to the sky, while the people around him weep with their heads bowed; a hand takes up the ephod that lies on a stone." },
  31: { ask: ["Where did the men of Jabesh Gilead bury the bones of Saul and his sons?", 13, 13], cloze: ["tamarisk tree in Jabesh", "fasted seven days"],
       keys: [["Defeat", "Israel is defeated by the Philistines on Gilboa", "31:1–7"], ["Shame", "The Philistines strip off Saul’s armor and fasten his body to the wall of Beth Shan", "31:8–10"], ["Burial", "The valiant men of Jabesh bring the bodies back, bury them, and fast seven days", "31:11–13"]],
       pic: "On a hill at daybreak, several valiant men, heads bowed, carry bodies wrapped in cloth toward a tamarisk tree; on the city wall in the distance a tattered flag still hangs." }
};
const MEM_TIPS = [
  ["Close the book and recall", "Recalling a lesson once with the book closed does more than reading it ten times. It is fine if nothing comes: that moment of straining to remember is the memory taking root."],
  ["Come back after a few days", "We forget fastest in the first day or two after reading. Pull it back just before it slips away and it stays much longer — which is why the reviews come 1, 3, 7, 21 and 60 days apart."],
  ["Less is more", "Take away just one key verse and three keys from each chapter. What you can hold is what you can carry."],
  ["Add a picture", "Words plus a picture give memory one more handle. Call up the picture, and the verse comes back with it."],
  ["Connect it to yourself", "Ask, “What does this have to do with me?” What touches your own life, the heart keeps without being told."],
  ["Tell one person", "You have really understood something when you can tell it to someone else. And the one doing the telling remembers it best."],
  ["Thirty seconds before sleep", "Run the key verse through your mind as you go to bed; while you sleep, your brain files it away for you."]
];

/* 321 Bible Study Notes · Keep it in your heart (mem321.en.js — English edition of mem321.js)
   通用程式：不含題庫、不寫死書卷名。上方開頭由 assemble_en.py 產生：
     MEM_BOOK（書名）、MEM_REF（引用經節時的書名，例：Psalm）、MEM_ABBR（金句出處裡出現的書名簡稱）、
     MEM_UNIT（Chapter／Psalm）、MEM_APP（App 名稱）、MEM_BANK（題庫）、MEM_TIPS（七個要訣）。
   進度存在 S.mem（cards／ch／streak），資料結構與卡片代號（n.v n.r n.k n.w n.qN）和中文版 mem321.js 相同。
   與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak、D。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* after the Nth good answer, come back in this many days */
const MEM_MAX = 12;                         /* cards per day — about three minutes */
const MEM_U = String(MEM_UNIT).toLowerCase();

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memPl(n, one, many){ return n + ' ' + (n === 1 ? one : many); }
function memRef(n){   /* "Phil 1:21" / "Ps 1:2--3" → "Philippians 1:21" / "Psalm 1:2–3" */
  let r = String(meta(n).mv.r).replace(/(\d+)--(\d+)/g, function(m, a, b){ return a === b ? a : a + '\u2013' + b; }).trim();
  const ab = [MEM_BOOK].concat(MEM_ABBR || []).sort((a, b) => b.length - a.length);
  for (let i = 0; i < ab.length; i++){ if (r.indexOf(ab[i] + ' ') === 0){ r = MEM_REF + r.slice(ab[i].length); break; } }
  return r;
}
function memAskRef(n){ const k = MEM_BANK[n].ask; return MEM_REF + ' ' + n + ':' + k[1] + (k[2] > k[1] ? '\u2013' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(' '); }   /* the answer is the Bible text itself, never a paraphrase */
function memAskHtml(n){ return `<p style="margin:0">\u201C${esc(memAskTxt(n))}\u201D</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){   /* recall questions come from PHP_ASSESS when the page has an English one; otherwise there are simply none */
  try { const q = (typeof PHP_ASSESS !== 'undefined' && PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; return q.map(x => (x && !/[\u3400-\u9fff]/.test(String(x.q))) ? x : null); } catch(e){ return []; }
}
function memBlank(n){   /* each cloze phrase → a private-use placeholder, so a later phrase can never match inside an earlier one */
  let t = meta(n).mv.t;
  (MEM_BANK[n].cloze || []).forEach((w, i) => { const k = t.indexOf(w); if (k >= 0) t = t.slice(0, k) + String.fromCharCode(0xE000 + i) + t.slice(k + w.length); });
  return t;
}
function memGap(w){ const g = String(w).replace(/[^\s]/g, '_'); return g.length < 3 ? '___' : g; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = i < 0 ? '' : ref.slice(0, i), cv = ref.slice(i + 1), cz = MEM_BANK[n].cloze || [];   /* the reference is part of what we memorise: it is blanked too */
  return esc(memBlank(n)).replace(/[\uE000-\uE00F]/g, c => { const w = esc(cz[c.charCodeAt(0) - 0xE000]); return open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${memGap(w)}</span>`; })
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">__:__</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }
function memWho(n){ const b = MEM_BANK[n]; return (b && b.who) ? `<p class="muted sm mem-who" style="margin:14px 0 6px">These are the words of ${esc(b.who)}, not God\u2019s own words \u2014 we memorise them to practise the verse itself.</p>` : ''; }

/* ---------- cards ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => { if (q) a.push('q' + i); }); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = String(id).split('.'), n = +p[0], k = p[1], b = MEM_BANK[n]; if (!b || !k) return null;
  const m = meta(n); if (!m || !m.mv) return null;
  if (k === 'v') return { n, kind:'self', tag:'Key verse', q:`What is the key verse of ${MEM_UNIT} ${n}? Say it from memory, reference included.`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'Reference', q:`\u201C${m.mv.t}\u201D \u2014 which book, chapter and verse is this?`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'Three keys', q:`What are the three keys for ${MEM_UNIT} ${n}, and what does each one stand for?`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'Recall the text', q:b.ask[0] + ' (' + MEM_UNIT + ' ' + n + ')', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'Recall question', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('Added to your review \u2014 it starts tomorrow'); render();
}
function memRate(id, g){   /* g: 2 got it, 1 hazy, 0 forgot.（中文版叫 memGrade；英文頁主程式自己有一個 memGrade(n, ok) 給舊的金句複習用，這裡改名以免蓋掉它） */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- the Memory tab of each chapter ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* a few words blanked → (Show answer) whole verse → (Cover it all again) whole verse covered → (Show answer) … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = 'Show answer'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = 'Cover it all again'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* tap the verse: cover it / bring it back */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + ' ' + memRef(n) + '.', 'Key verse'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `${MEM_REF} ${n} \u2014 ${m.t}\n\u201C${m.mv.t}\u201D (${memRef(n)})\nThree keys: ${b.keys.map(x => x[0] + ' \u2014 ' + x[1]).join('; ')}\n`;
  if (st.rec.trim()) t += `What I received: ${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `Doing it today: when ${st.when.trim() || '___'}, I will ${st.act.trim() || '___'}.\n`;
  t += '\u2014 ' + MEM_APP;
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('Copied \u2014 paste it to the person you want to tell'); return; } catch(e){}
  prompt('Copy the text below', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">Ready \u2014 show the answer</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">1 \u00B7 One verse to take with you</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">Tap the verse to cover it, reference and all, and try to say it from memory. Tap again to bring it back.</p>
    <p class="muted" style="margin:0 0 6px">A few words and the reference are blanked out below. Fill them in silently, then check:</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">Show answer</button><button class="btn" onclick="memSay(${n})">\uD83D\uDD0A Hear the verse</button></div>${memWho(n)}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">2 \u00B7 Three keys</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join('<span class="muted"> \u00B7 </span>')}</p>
    <p class="muted" style="margin:0 0 4px">Recall what each one stands for before you open it. Tap an answer to cover it again.</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${esc(x[0])}</b> \u2014 what is it?</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${esc(x[0])}</b> \u2014 ${esc(x[1])} <span class="muted sm">(${esc(x[2])})</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">3 \u00B7 One picture</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">Close your eyes and look at this picture once in your mind.</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">4 \u00B7 Close the book and recall</p><p class="muted" style="margin:0 0 4px">Without looking back at the lesson, say your answer first (out loud is even better), then check. It\u2019s fine if nothing comes.</p>
    <p class="muted sm" style="margin:0 0 4px">Once you have seen an answer, tap it to cover it, think it over and say it; tap again to check yourself.</p>
    ${ask('1. ' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2. In your own words: what is the one most important thing in this ' + MEM_U + '?', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3. What is this ' + MEM_U + ' asking me to do this week?', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">5 \u00B7 God\u2019s word to me</p><p class="muted" style="margin:0 0 8px">What did God say to me in this ${MEM_U}? One sentence is enough.</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="The biggest thing I received from this ${MEM_U} is\u2026">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">6 \u00B7 Do it today</p><p class="muted" style="margin:0 0 8px">Name the time and the place, and it becomes much easier to do.</p>
    <p style="margin:0 0 6px">Today, when</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="e.g. dinner is over; the meeting is about to start" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">I will</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="e.g. say one word of thanks to my wife" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">7 \u00B7 Tell one person</p><p class="muted" style="margin:0 0 10px">Pass the key verse, the three keys and what you received on to your \u201C2\u201D (your spiritual companion) or your home group. Say it once, and you are the one who remembers it best.</p>
    <button class="btn" onclick="memShare(${n})">Share this ${MEM_U}</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">8 \u00B7 Come back to it in a few days</p>`
    + (st.on ? `<p style="margin:0 0 10px">\u2713 This ${MEM_U} is in your review. Cards that fall due appear under \u201CToday\u2019s review\u201D on the home page.</p><button class="btn" onclick="go('today')">Back to home</button>`
             : `<p style="margin:0 0 10px">Add this ${MEM_U} to \u201CToday\u2019s review\u201D: you recall it once tomorrow, then on day 3, day 7, day 21 and two months on \u2014 about three minutes each time.</p><button class="btn pri" onclick="memOn(${n})">Add to daily review</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">Thirty seconds before sleep: tonight, run the key verse through your mind once.</p></div>`;
  h += `<details class="card mem-c"><summary><b>Why does this make it stick? Seven tips</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}. ${esc(t[0])}</b><br><span class="muted">${esc(t[1])}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">Method only loosens the soil and waters it; it is the Holy Spirit who makes the truth take root and bear fruit. \u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p></details>`;
  return h + '</div>';
}
/* the summary card at the end of the Lesson tab */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  return memWho(n) + `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">Keep it in your heart</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">Tap the verse to cover or show it, reference included</p>
    <p style="margin:0 0 12px">Three keys: ${b.keys.map(x => `<b class="mem-key">${esc(x[0])}</b>`).join(' \u00B7 ')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">Do the memory practice</button>
    <p class="muted sm" style="margin:10px 0 0">Before you go: closing the lesson and recalling it once keeps it longer than reading it again.</p></div>`;
}
/* "Today's review" on the home page */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length, eb = '<p class="eyebrow">Today\u2019s review</p>';
  const last = MEM_BANK[S.last] ? S.last : +Object.keys(MEM_BANK)[0];
  if (!total) return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px">What we read, we soon forget. When you finish a ${MEM_U}, do the practice on its Memory tab and add it to your review \u2014 step by step the truth is stored in your heart.</p><button class="btn" onclick="go('course',${last},'mem')">Memory practice for ${MEM_UNIT} ${last}</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0, skt = sk ? ` ${memPl(sk, 'day', 'days')} in a row.` : '';
  if (due){ const k = Math.min(due, MEM_MAX); return `<div class="card mem-c mem-home">${eb}<p style="margin:0 0 10px"><b class="mem-key">${k}</b> ${k === 1 ? 'card is' : 'cards are'} due today \u2014 about three minutes.${skt}</p><button class="btn pri" onclick="memOpen()">Start the review</button></div>`; }
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home">${eb}<p style="margin:0">${memDoneToday() ? '\u2713 Today\u2019s review is done.' : 'No cards are due today.'}${skt}${nx ? ` Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : ''}</p></div>`;
}

/* ---------- the review screen (an overlay on top of everything) ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('No cards are due today'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* mix the chapters */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>Today\u2019s review \u00A0 ${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body"><p class="eyebrow">${MEM_UNIT} ${c.n} \u00B7 ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* shuffle the options so that "the second one" is never the thing remembered */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">Answer in your mind (or out loud) first, then check.</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">Show answer</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>How well did you remember it?</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">Forgot</button><button class="btn" onclick="memAns(1)">Hazy</button><button class="btn pri" onclick="memAns(2)">Got it</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? 'That\u2019s right.' : 'Take it in once more:'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">Next card</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* a forgotten card comes round once more at the end of this session (not scored twice) */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>Today\u2019s review</span><button class="btn" onclick="memClose()">Close</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">\u2713</p><p class="mem-ques">Today\u2019s review is done</p>
    <p>You remembered ${MEM_ST.ok} of ${memPl(MEM_ST.all, 'card', 'cards')}.${r.streak.n > 1 ? ` ${r.streak.n} days in a row.` : ''}</p>
    <p class="muted">${left ? `${memPl(left, 'more card is', 'more cards are')} due \u2014 they can wait until tomorrow.` : (nx ? `Next review: ${dd <= 1 ? 'tomorrow' : 'in ' + dd + ' days'}.` : '')}</p>
    <p class="muted" style="margin:22px 0">\u201CI have hidden your word in my heart, that I might not sin against you.\u201D (Psalm 119:11)</p>
    <button class="btn pri mem-wide" onclick="memClose()">Done</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.65;overflow-wrap:break-word}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.55;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:4px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:23px;line-height:1.4;margin:0 0 8px}.mem-key{color:var(--pine);font-size:1.08em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px;white-space:normal;max-width:100%;text-align:left}.mem-top .btn{white-space:nowrap;flex:none}.mem-top span{min-width:0}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.65;overflow-wrap:break-word}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.45;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.5;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px;text-align:center!important}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px;text-align:center!important}`;
  document.head.appendChild(st);
  /* this file loads after the main script: the home page has already been drawn once, so draw it again to let "Today's review" appear */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習。
   英文頁與中文頁的 S 是分開存的、但 eco321.due 用同一個卷代號：英文頁有卡片才寫入；沒有卡片時，只清掉「自己上次寫的」，不去刪中文頁寫的。 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'), mk = 'eco321.due.en.' + id; if (n){ o[id] = by; localStorage.setItem(mk, '1'); } else if (localStorage.getItem(mk)){ delete o[id]; localStorage.removeItem(mk); } else return; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
