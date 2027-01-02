/* 321聖經講義 · 記在心裡（mem321.js，撒母耳記上）
   把「讀過」變成「記住」：每章一頁記憶練習（一句帶走、三字訣、一幅畫面、闔上回想、對我說話、今天就做、講給一個人），
   再加首頁的「今日複習」——到期的卡片隔 1、3、7、21、60 天各回想一次，答得好間隔拉長，忘了就從頭來。
   資料只存在這支手機（S.mem）。與主程式共用 $、esc、S、save、toast、R、go、render、meta、speak；題目沿用 assess321.js 的 PHP_ASSESS。 */
const MEM_IV = [1, 3, 7, 21, 60];          /* 第幾次答對之後，隔幾天再複習 */
const MEM_MAX = 12;                         /* 一天最多幾張，約三分鐘 */
const MEM_BANK = {
  1: { ask: ["哈拿向以利說，自己是怎樣的婦人，向耶和華做了甚麼？",15,15], cloze: ["心裡愁苦的婦人","傾心吐意"],
       keys: [["愁","哈拿被對頭激動，心裡愁苦，痛痛哭泣","1:1–8"],["禱","在耶和華面前傾心吐意，許願求一個兒子","1:9–18"],["獻","兒子生下來，她把撒母耳歸與耶和華","1:19–28"]],
       pic: "清晨的聖殿門口，一位婦人跪著低頭祈禱，嘴唇輕動；門框旁坐著年老的祭司，遠遠望著她。" },
  2: { ask: ["哈拿說，誰為聖，也沒有誰可比？",2,2], cloze: ["只有耶和華為聖","沒有磐石像我們的神"],
       keys: [["聖","只有耶和華為聖，沒有磐石像我們的神","2:1–2"],["升","神從灰塵裡抬舉貧寒人，使他們與王子同坐","2:3–10"],["降","以利的兒子藐視祭物，被神輕視","2:11–36"]],
       pic: "一位婦人仰望天空歌唱，雙手高舉；她身後，一個穿著小外袍的孩子安靜地在聖殿裡侍立。" },
  3: { ask: ["撒母耳最後對耶和華怎麼回答？",10,10], cloze: ["請說","僕人敬聽"],
       keys: [["呼","耶和華呼喚撒母耳，連呼三次","3:1–8"],["聽","以利指導他回答：請說，僕人敬聽","3:9–14"],["傳","撒母耳不隱瞞，成為眾人所認的先知","3:15–21"]],
       pic: "夜裡的聖殿，一盞燈還亮著，一個小男孩坐在床上側耳聆聽，身旁有一位年老的祭司輕輕指著前方。" },
  4: { ask: ["長老說，要把約櫃抬來營中，是為了甚麼？",3,3], cloze: ["榮耀離開以色列了"],
       keys: [["敗","以色列在以便以謝敗在非利士人面前","4:1–2"],["櫃","把約櫃抬來當幸運符，結果約櫃被擄","4:3–11"],["榮","以利離世，以迦博之名說出榮耀離開","4:12–22"]],
       pic: "戰場的塵土中，一輛載著金色箱子的車被敵軍牽走，遠方一座城門前，老人從座位上往後跌倒。" },
  5: { ask: ["亞實突人次日清早看見大袞怎麼樣？",3,3], cloze: ["大袞仆倒在耶和華的約櫃前"],
       keys: [["擄","非利士人擄去約櫃，抬進大袞廟","5:1–2"],["仆","大袞兩次仆倒，頭和手都折斷","5:3–5"],["災","耶和華的手攻擊各城，非利士人驚慌","5:6–12"]],
       pic: "晨光裡的神廟，一尊偶像臉伏在地，頭和手斷在門檻上，旁邊一個金色的箱子安然擺放。" },
  6: { ask: ["伯‧示麥人說了哪一句問話？",20,20], cloze: ["誰能在耶和華這聖潔的神面前侍立呢"],
       keys: [["送","非利士人請教祭司，決定把約櫃送回去","6:1–9"],["行","兩隻母牛直行大道，往伯‧示麥去","6:10–18"],["懼","伯‧示麥人擅觀約櫃，面對聖潔的神而懼怕","6:19–21"]],
       pic: "田野大路上，兩隻母牛拉著木車直直向前，車上有一個金色的箱子，路旁的農夫放下鐮刀抬頭歡呼。" },
  7: { ask: ["撒母耳立石頭，給石頭起名以便以謝，說了甚麼？",12,12], cloze: ["到如今耶和華都幫助我們","以便以謝"],
       keys: [["歸","除掉外邦的神，一心歸順耶和華","7:1–4"],["禱","米斯巴禁食認罪，撒母耳獻羊羔呼求","7:5–11"],["石","立以便以謝，記念神一直幫助","7:12–17"]],
       pic: "曠野的山谷中，一塊新立的大石頭立在草地上，一位老人向它伸手指著天空，後方的人群雙手高舉。" },
  8: { ask: ["耶和華對撒母耳說，百姓的要求其實是怎樣？",7,7], cloze: ["乃是厭棄我","不要我作他們的王"],
       keys: [["老","撒母耳年老，兒子不行他的道","8:1–3"],["求","長老要求立王，像列國一樣","8:4–9"],["警","撒母耳警戒王的權柄，百姓仍不肯聽","8:10–22"]],
       pic: "一位白髮老人坐在樹下，面對一群圍著他的長老；老人低頭禱告，長老們手指著遠方的列國城邑。" },
  9: { ask: ["耶和華對撒母耳說，要如何對待明日到來的那人？",16,16], cloze: ["你要膏他作我民以色列的君"],
       keys: [["驢","基士丟了驢，掃羅帶僕人去尋找","9:1–10"],["遇","撒母耳迎面遇見，耶和華指示這人必治理民","9:11–17"],["席","撒母耳請他同席，為他存留祭肉","9:18–27"]],
       pic: "黃昏的山坡路上，一位高大的青年與一位僕人並肩向城門走去；城門口站著一位白髮老先見微笑迎接。" },
  10: { ask: ["掃羅離開撒母耳後，神賜給他甚麼？",9,9], cloze: ["神就賜他一個新心"],
       keys: [["膏","撒母耳用膏油倒在掃羅頭上","10:1–8"],["新","神賜他一個新心，他與先知一同受感說話","10:9–16"],["選","掣籤選出掃羅，他卻藏在器具中","10:17–27"]],
       pic: "一個高大的青年低頭站著，一位老人把瓶中的膏油緩緩倒在他頭上，旁邊的僕人遠遠站著張望。" },
  11: { ask: ["勝利之後，眾人要殺藐視掃羅的人，掃羅怎麼說？",13,13], cloze: ["今日耶和華在以色列中施行拯救","所以不可殺人"],
       keys: [["靈","神的靈大大感動掃羅，他甚是發怒","11:1–6"],["救","召集全以色列，救了基列‧雅比","11:7–11"],["恕","掃羅不許殺人，在吉甲重立國位","11:12–15"]],
       pic: "晨光中的曠野，三隊人馬從山坡湧向敵營，中央一位高大的王舉手要眾人停下，遠處有人放下刀。" },
  12: { ask: ["撒母耳說，雖然行了惡，現在要怎樣？",20,20], cloze: ["不要偏離耶和華","盡心事奉他"],
       keys: [["王","其實耶和華是你們的王","12:1–15"],["畏","神打雷降雨，百姓懼怕並認罪","12:16–19"],["禱","撒母耳說，斷不停止為你們禱告","12:20–25"]],
       pic: "麥田間，一位白髮老人站在眾人面前，天空雷雲密佈；農夫們低頭，一位年輕的王站在他身旁。" },
  13: { ask: ["撒母耳對掃羅說，他做了甚麼事？",13,13], cloze: ["你做了糊塗事了","沒有遵守耶和華－你神所吩咐你的命令"],
       keys: [["懼","非利士大軍來到，百姓藏在洞穴中","13:1–7"],["急","撒母耳沒有如期來到，掃羅自己獻燔祭","13:8–10"],["失","撒母耳責備他，王位必不長久","13:11–14"]],
       pic: "營地裡，風沙吹動帳篷，一位王站在祭壇旁；遠處山坡上，一位白髮先知正快步走來，周圍的士兵稀稀落落。" },
  14: { ask: ["約拿單說，耶和華使人得勝，跟甚麼無關？",6,6], cloze: ["耶和華使人得勝","不在乎人多人少"],
       keys: [["信","約拿單信靠耶和華，不在乎人多人少","14:1–14"],["誓","掃羅急促起誓，百姓疲乏","14:15–30"],["救","神救以色列，百姓救了約拿單","14:31–46"]],
       pic: "陡峭的山崖間，一位青年與拿兵器的少年人手腳並用往上爬，崖頂有敵營的火光，天空露出一道晨光。" },
  15: { ask: ["撒母耳說，耶和華喜悅的，比燔祭更重要的是甚麼？",22,22], cloze: ["聽命勝於獻祭","順從勝於公羊的脂油"],
       keys: [["命","神吩咐掃羅擊打亞瑪力人","15:1–9"],["留","掃羅留下上好的牛羊，說是要獻給神","15:10–21"],["聽","聽命勝於獻祭，掃羅被厭棄","15:22–35"]],
       pic: "曠野的祭壇旁，一群肥壯的牛羊被圍在柵欄裡，一位白髮先知指著它們，國王低頭站著，手裡抓住先知外袍的衣襟。" },
  16: { ask: ["耶和華告訴撒母耳，祂看人與人看人有何不同？",7,7], cloze: ["人是看外貌","耶和華是看內心"],
       keys: [["看","耶和華不看外貌，是看內心","16:1–7"],["膏","在放羊的大衛頭上膏油，神的靈感動他","16:8–13"],["琴","大衛彈琴服事掃羅，使他舒暢爽快","16:14–23"]],
       pic: "田野中，一位放羊的少年被老人用角裡的膏油倒在頭上，他的兄長們站在後面睜大眼睛；山邊有一群羊安靜吃草。" },
  17: { ask: ["大衛說，爭戰的勝敗全在乎誰？",47,47], cloze: ["耶和華使人得勝","爭戰的勝敗全在乎耶和華"],
       keys: [["巨","歌利亞罵陣四十日，以色列人驚惶害怕","17:1–31"],["信","大衛用過去的經歷，倚靠永生神","17:32–47"],["石","一塊石子打倒歌利亞，勝敗在乎耶和華","17:48–58"]],
       pic: "山谷中，一個牧羊少年手持機弦與石子，正面對一位身披銅甲、比他高出數倍的巨人，兩邊山上的軍隊屏息觀看。" },
  18: { ask: ["經文怎樣說大衛做事，耶和華與他如何？",14,14], cloze: ["無不精明","耶和華也與他同在"],
       keys: [["契","約拿單與大衛心心相契，結下盟約","18:1–5"],["嫉","婦女歌唱使掃羅發怒，開始怒視大衛","18:6–9"],["怕","耶和華離開掃羅，他懼怕大衛","18:10–16"]],
       pic: "一位王子脫下身上的外袍與弓，遞給站在他面前的牧童；遠處的王低頭坐著，眼睛盯著他們。" },
  19: { ask: ["約拿單向掃羅替大衛說了甚麼好話？",4,4], cloze: ["王不可得罪王的僕人大衛","他所行的都與你大有益處"],
       keys: [["說","約拿單向掃羅替大衛說好話","19:1–7"],["縋","米甲把大衛從窗戶縋下去","19:8–17"],["逃","大衛逃到拉瑪，見撒母耳","19:18–24"]],
       pic: "夜晚的窗邊，一位婦人用粗繩緩緩把一位年輕人縋到牆外，屋裡的床上有人形被蓋著。" },
  20: { ask: ["兩人分別時，約拿單提醒大衛甚麼？",42,42], cloze: ["願耶和華在你我中間","直到永遠"],
       keys: [["盟","約拿單與大衛在耶和華面前結盟","20:1–17"],["箭","三支箭，是兩人的暗號","20:18–40"],["淚","二人親嘴、哭泣，彼此道別","20:41–42"]],
       pic: "曠野的磐石旁，兩個青年緊緊擁抱流淚，遠處的天空有三支箭落在草地上。" },
  21: { ask: ["大衛將這話放在心裡，對迦特王亞吉有甚麼感受？",12,12], cloze: ["放在心裡","甚懼怕迦特王亞吉"],
       keys: [["餅","祭司把聖餅給了飢餓的大衛","21:1–6"],["刀","大衛取了歌利亞的刀","21:7–9"],["懼","逃到迦特，假裝瘋癲求保全","21:10–15"]],
       pic: "黃昏的城門口，一個衣衫破舊的男子在門扇上亂畫，路過的人皺眉退開，他的腰間帶著一把裹布的長刀。" },
  22: { ask: ["哪些人聚集到大衛那裡？",2,2], cloze: ["受窘迫的","欠債的","心裡苦惱的"],
       keys: [["洞","大衛躲在亞杜蘭洞，苦惱的人來聚集","22:1–5"],["屠","掃羅殺了挪伯的祭司，侍衛不肯動手","22:6–19"],["護","大衛接納亞比亞他，說不要懼怕","22:20–23"]],
       pic: "山洞口，一位青年坐在石頭上，周圍圍著疲憊的人們；遠處的夕陽映照出一隻逃出的鴿子。" },
  23: { ask: ["約拿單去見大衛，使他怎樣？",16,16], cloze: ["倚靠神","得以堅固"],
       keys: [["問","大衛先求問耶和華，才去救基伊拉","23:1–6"],["逃","神指示基伊拉人必交出，大衛離開","23:7–14"],["堅","約拿單使大衛倚靠神得以堅固","23:15–29"]],
       pic: "樹林裡，一位王子與一位逃亡者手握著手，一起仰望天空；遠處山頭上有搜索的火把。" },
  24: { ask: ["大衛說，他為甚麼在耶和華面前萬不敢伸手害掃羅？",6,6], cloze: ["耶和華的受膏者","萬不敢伸手害他"],
       keys: [["洞","掃羅進洞，大衛藏在深處","24:1–3"],["衣","大衛割下衣襟，卻心中自責，不肯害他","24:4–7"],["伏","大衛下拜，掃羅哭著承認他更公義","24:8–22"]],
       pic: "山洞裡，一個青年手裡握著一片外袍的衣襟，看著洞口外背對他的君王；他的臉上沒有得意，只有沉靜。" },
  25: { ask: ["大衛稱讚亞比該，因她攔阻他做甚麼？",33,33], cloze: ["你和你的見識也當稱讚","攔阻我親手報仇"],
       keys: [["愚","拿八愚頑，輕蔑大衛的請求","25:1–13"],["智","亞比該急忙預備禮物，向大衛進言","25:14–31"],["阻","大衛接受勸告，沒有親手報仇","25:32–44"]],
       pic: "山路上，一位婦人帶著滿載食物的驢隊，下驢向前面的一位持刀青年叩拜，他的刀停在半空。" },
  26: { ask: ["大衛說，今日耶和華將王交在他手裡，他卻不肯怎樣？",23,23], cloze: ["我卻不肯伸手害耶和華的受膏者","耶和華必照各人的公義誠實報應他"],
       keys: [["夜","夜裡進入掃羅營，眾人沉沉睡了","26:1–7, 12"],["槍","不取槍刺人，只取走槍與水瓶","26:8–16"],["敬","大衛尊重受膏者，把公義交給耶和華","26:17–25"]],
       pic: "月夜的營地，一位男子輕步走過熟睡的士兵，彎腰拿起插在地上的槍與水瓶；遠處山上，月光灑下。" },
  27: { ask: ["大衛心裡說，必有一日他會怎樣，不如怎樣？",1,1], cloze: ["必有一日我死在掃羅手裡","不如逃奔非利士地去"],
       keys: [["懼","大衛心裡說，必有一日死在掃羅手裡","27:1"],["逃","帶著六百人投奔迦特王亞吉","27:2–7"],["藏","在洗革拉住下，向亞吉隱藏實情","27:8–12"]],
       pic: "傍晚的山路上，一個疲憊的男子牽著驢，身後跟著一群老小，前方是陌生的城門；路旁一塊石頭上沒有任何標記。" },
  28: { ask: ["掃羅求問耶和華，耶和華怎樣回應？",6,6], cloze: ["不藉夢","或先知回答他"],
       keys: [["懼","非利士軍旅聚集，掃羅心中發顫","28:1–5"],["默","求問耶和華，神不藉夢或先知回答","28:6"],["暗","夜裡找交鬼的婦人，聽見沉重的預告","28:7–25"]],
       pic: "深夜的小屋裡，一個改了裝的男子伏在地上，面前有一盞昏暗的燈；窗外遠處，一片軍營的火光閃爍。" },
  29: { ask: ["亞吉對大衛的評價是甚麼？",6,6], cloze: ["回往非利士地去","上耶斯列去了"],
       keys: [["疑","非利士首領對大衛起疑，要他回去","29:1–5"],["退","亞吉說大衛是正直人，仍請他退回","29:6–10"],["護","大衛早晨回去，神使他不必與以色列對陣","29:11"]],
       pic: "清晨的軍營外，一位男子帶著隊伍轉身往回走，背後是列隊整齊的敵軍；天邊有一道淡淡的曙光。" },
  30: { ask: ["眾人為兒女苦惱時，大衛卻怎樣？",6,6], cloze: ["倚靠耶和華","心裡堅固"],
       keys: [["焚","洗革拉被焚燒，家人被擄去","30:1–5"],["固","大衛倚靠耶和華，心裡堅固，求問後追趕","30:6–20"],["分","大衛定下律例：上陣的與看守的平分","30:21–31"]],
       pic: "被燒毀的城邑前，一位男子跪在灰燼中仰望天空，周圍的人低頭哭泣；一隻手拿起放在石上的以弗得。" },
  31: { ask: ["基列‧雅比的人，把掃羅與他兒子的骸骨葬在哪裡？",13,13], cloze: ["葬在雅比的垂絲柳樹下","就禁食七日"],
       keys: [["敗","以色列在基利波敗給非利士人","31:1–7"],["辱","非利士人剝去軍裝，把屍身釘在城牆上","31:8–10"],["葬","雅比的勇士取回屍身，葬了並禁食七日","31:11–13"]],
       pic: "黎明的山丘上，幾位勇士低頭抬著用布包好的身體，走向一棵垂絲柳樹；遠方的城牆上還掛著破舊的旗子。" }
};
const MEM_TIPS = [
  ['闔上再想', '讀十遍不如闔上課文想一遍。想不起來也沒關係，「用力想」的那一下，正是記憶在生根。'],
  ['隔幾天再想', '剛讀完的一兩天忘得最快。在快忘未忘的時候拉回來一次，就能記得更久，所以複習要隔 1、3、7、21、60 天。'],
  ['少就是多', '一章只帶走一句金句、三個字。抓得住的，才帶得走。'],
  ['配一幅畫面', '文字加上畫面，記憶就多一個把手。想到那個畫面，經文就跟著回來。'],
  ['連到自己', '問一句「這跟我有甚麼關係」。與自己生命有關的，心會自動留下來。'],
  ['講給一個人', '能講給別人聽，才是真的懂了。講的時候，自己記得最牢。'],
  ['睡前三十秒', '睡前把金句在心裡過一遍，睡著的時候，大腦會替你把它存好。']
];

function memRoot(){ S.mem = S.mem || {}; S.mem.cards = S.mem.cards || {}; S.mem.ch = S.mem.ch || {}; S.mem.streak = S.mem.streak || { d:'', n:0 }; return S.mem; }
function memCh(n){ const r = memRoot(); return r.ch[n] = r.ch[n] || { rec:'', when:'', act:'', on:false }; }
function memDay(off){ const d = new Date(); d.setDate(d.getDate() + (off || 0)); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function memDiff(a, b){ const p = s => { const x = s.split('-'); return Date.UTC(+x[0], +x[1] - 1, +x[2]); }; return Math.round((p(a) - p(b)) / 86400000); }
function memRef(n){ return String(meta(n).mv.r).replace(/(\d+)--(\d+)/g,function(m,a,b){return a===b?a:a+'\u2013'+b;}).replace(/^撒上/, '撒母耳記上 '); }
function memAskRef(n){ const k = MEM_BANK[n].ask; return '撒母耳記上 ' + n + ':' + k[1] + (k[2] > k[1] ? '–' + k[2] : ''); }
function memAskTxt(n){ const k = MEM_BANK[n].ask, t = D.txt[n] || []; return t.slice(k[1] - 1, k[2]).join(''); }   /* 答案直接取經文（和合本），不另外改寫 */
function memAskHtml(n){ return `<p style="margin:0">「${esc(memAskTxt(n))}」</p><p class="muted sm" style="margin:6px 0 0">${esc(memAskRef(n))}</p>`; }
function memQuiz(n){ try { return (PHP_ASSESS[n] && PHP_ASSESS[n].quiz) || []; } catch(e){ return []; } }
function memBlank(n){ let t = meta(n).mv.t; MEM_BANK[n].cloze.forEach(w => { t = t.replace(w, '\u0001' + w + '\u0002'); }); return t; }
function memClozeHtml(n, open){
  const ref = memRef(n), i = ref.lastIndexOf(' '), bk = ref.slice(0, i), cv = ref.slice(i + 1);   /* 章節也要記：出處一起挖空 */
  return esc(memBlank(n)).replace(/\u0001([^\u0002]*)\u0002/g, (m, w) => open ? `<b class="mem-hit">${w}</b>` : `<span class="mem-gap">${'＿'.repeat(Math.max(2, w.length))}</span>`)
    + `<span class="mem-ref">${esc(bk)} ${open ? `<b class="mem-hit">${esc(cv)}</b>` : '<span class="mem-gap">＿:＿</span>'}</span>`;
}
function memVerseHtml(n){ return `${esc(meta(n).mv.t)}<span class="mem-ref">${esc(memRef(n))}</span>`; }

/* ---------- 卡片 ---------- */
function memIds(n){ const a = ['v', 'r', 'k', 'w']; memQuiz(n).forEach((q, i) => a.push('q' + i)); return a.map(x => n + '.' + x); }
function memCard(id){
  const p = id.split('.'), n = +p[0], k = p[1], b = MEM_BANK[n], m = meta(n);
  if (k === 'v') return { n, kind:'self', tag:'金句', q:`第 ${n} 章的金句怎麼說？連章節一起背出來。`, hint:memClozeHtml(n, false), a:`<p class="mem-verse">${esc(m.mv.t)}</p><p class="muted sm">${esc(memRef(n))}</p>` };
  if (k === 'r') return { n, kind:'self', tag:'章節', q:`「${m.mv.t}」這句話在聖經哪一卷、第幾章第幾節？`, a:`<p class="mem-verse">${esc(memRef(n))}</p>` };
  if (k === 'k') return { n, kind:'self', tag:'三字訣', q:`第 ${n} 章的三個字是哪三個？各代表甚麼？`, a:b.keys.map(x => `<p style="margin:8px 0"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></p>`).join('') };
  if (k === 'w') return { n, kind:'self', tag:'經文回想', q:b.ask[0] + '（第 ' + n + ' 章）', a:memAskHtml(n) };
  const q = memQuiz(n)[+k.slice(1)]; if (!q) return null;
  return { n, kind:'mc', tag:'回想題', q:q.q, o:q.o, ans:q.a, a:`<p>${esc(q.e)}</p>` };
}
function memSync(){ const r = memRoot(); let ch = 0; Object.keys(r.ch).forEach(n => { if (r.ch[n].on && MEM_BANK[n]) memIds(+n).forEach(id => { if (!r.cards[id]){ r.cards[id] = { lv:0, due:memDay(1), n:0 }; ch = 1; } }); }); if (ch) save(); }
function memDue(){ const t = memDay(), c = memRoot().cards; return Object.keys(c).filter(id => c[id].due <= t && memCard(id)); }
function memNext(){ const c = memRoot().cards; let d = ''; Object.keys(c).forEach(id => { if (!d || c[id].due < d) d = c[id].due; }); return d; }
function memDoneToday(){ return memRoot().streak.d === memDay(); }
function memOn(n){
  const r = memRoot(), st = memCh(n); if (st.on) return;
  st.on = true; st.onDate = memDay();
  memIds(n).forEach(id => { if (!r.cards[id]) r.cards[id] = { lv:0, due:memDay(1), n:0 }; });
  save(); toast('已加入複習，明天開始'); render();
}
function memRate(id, g){   /* g：2 記得　1 模糊　0 忘了 */
  const c = memRoot().cards[id]; if (!c) return;
  c.n = (c.n || 0) + 1; c.last = memDay();
  if (g === 2){ c.due = memDay(MEM_IV[Math.min(c.lv, MEM_IV.length - 1)]); c.lv = Math.min(c.lv + 1, MEM_IV.length); }
  else if (g === 1){ c.due = memDay(1); }
  else { c.lv = 0; c.due = memDay(1); }
  save();
}

/* ---------- 每章的「記憶」分頁 ---------- */
let MEM_TMR = 0;
function memFlush(){
  const root = $('#mem'); if (!root) return; const st = memCh(+root.getAttribute('data-n'));
  ['rec', 'when', 'act'].forEach(k => { const e = root.querySelector('[data-mf="' + k + '"]'); if (e) st[k] = e.value; });
}
function memInput(){ clearTimeout(MEM_TMR); MEM_TMR = setTimeout(() => { memFlush(); save(); }, 350); }
function memShow(btn){ const box = btn.parentNode.querySelector('.mem-ans'); if (box){ box.style.display = 'block'; btn.style.display = 'none'; } }
function memCloze(n){   /* 遮幾個字 →（看答案）整句顯示 →（再全部遮起來）整句遮住 →（看答案）整句顯示 … */
  const el = $('#mem-cz'); if (!el) return; const open = el.getAttribute('data-open') === '1';
  if (open){ el.setAttribute('data-open', '2'); el.classList.add('hid'); $('#mem-czb').textContent = '看答案'; }
  else { el.setAttribute('data-open', '1'); el.classList.remove('hid'); el.innerHTML = memClozeHtml(n, true); $('#mem-czb').textContent = '再全部遮起來'; }
}
function memHide(el){ el.classList.toggle('hid'); }   /* 點金句：整句遮住／恢復 */
function memSay(n){ const m = meta(n); try { speak(m.mv.t + '。' + memRef(n), '本章金句'); } catch(e){} }
function memShareText(n){
  const m = meta(n), b = MEM_BANK[n], st = memCh(n);
  let t = `【撒母耳記上 第 ${n} 章　${m.t}】\n「${m.mv.t}」（${memRef(n)}）\n三個字：${b.keys.map(x => x[0] + '—' + x[1]).join('；')}\n`;
  if (st.rec.trim()) t += `我的領受：${st.rec.trim()}\n`;
  if (st.when.trim() || st.act.trim()) t += `今天就做：${st.when.trim() || '＿＿'}的時候，我要${st.act.trim() || '＿＿'}。\n`;
  t += '—— 321撒母耳記上講義';
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function memShare(n){
  memFlush(); save(); const text = memShareText(n);
  if (navigator.share){ try { await navigator.share({ text:text }); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('已複製，貼給你想分享的那一位'); return; } catch(e){}
  prompt('請複製下面的內容', text);
}
function cMem(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n), st = memCh(n), ask = (q, a) => `<div class="mem-q"><p><b>${q}</b></p><button class="btn" onclick="memShow(this)">想好了，看答案</button><div class="mem-ans mem-tap" onclick="memHide(this)">${a}</div></div>`;
  let h = `<div id="mem" data-n="${n}">`;
  h += `<div class="card mem-c"><p class="eyebrow">一　一句帶走</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p>
    <p class="muted sm" style="margin:4px 0 12px">點一下，金句和章節就一起遮住，試著連章節背出來；再點一下恢復。</p>
    <p class="muted" style="margin:0 0 6px">遮住幾個字和章節，先在心裡補上，再看答案：</p>
    <p class="mem-verse mem-tap" id="mem-cz" data-open="0" onclick="memCloze(${n})">${memClozeHtml(n, false)}</p>
    <div class="row"><button class="btn" id="mem-czb" onclick="memCloze(${n})">看答案</button><button class="btn" onclick="memSay(${n})">🔊 聽金句</button></div></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">二　三字訣</p><p class="mem-keys">${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('<span class="muted">、</span>')}</p>
    <p class="muted" style="margin:0 0 4px">先想每個字代表甚麼，再點開。點答案可以再遮住。</p>
    ${b.keys.map(x => `<div class="mem-q" style="margin-top:8px"><button class="btn" onclick="memShow(this)"><b>${x[0]}</b>　是甚麼？</button><div class="mem-ans mem-tap" onclick="memHide(this)"><b class="mem-key">${x[0]}</b>　${esc(x[1])}<span class="muted sm">（${x[2]}）</span></div></div>`).join('')}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">三　一幅畫面</p><p style="margin:0">${esc(b.pic)}</p><p class="muted sm" style="margin:10px 0 0">閉上眼睛，把這幅畫面在心裡看一遍。</p></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">四　闔上回想</p><p class="muted" style="margin:0 0 4px">不翻課文，先說出來（說出聲音更好），再看答案。想不起來也沒關係。</p>
    <p class="muted sm" style="margin:0 0 4px">看過答案後，點一下答案就遮住，默想、說出來；再點一下，對照自己說的對不對。</p>
    ${ask('1　' + esc(b.ask[0]), memAskHtml(n))}
    ${ask('2　用自己的話說：這一章最重要的一件事是甚麼？', esc(m.truth).replace(/\n/g, '<br><br>'))}
    ${ask('3　這一章要我這一週做甚麼？', esc(m.prac.main))}</div>`;
  h += `<div class="card mem-c"><p class="eyebrow">五　對我說話</p><p class="muted" style="margin:0 0 8px">這一章，神對我說了甚麼？寫一句就好。</p>
    <textarea class="mem-in" rows="3" data-mf="rec" oninput="memInput()" placeholder="這一章，我最大的領受是……">${esc(st.rec)}</textarea></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">六　今天就做</p><p class="muted" style="margin:0 0 8px">講好時間和地方，就容易做到。</p>
    <p style="margin:0 0 6px">今天</p><input class="mem-in" data-mf="when" oninput="memInput()" placeholder="例如：晚飯後、開會前" value="${esc(st.when)}">
    <p style="margin:10px 0 6px">的時候，我要</p><input class="mem-in" data-mf="act" oninput="memInput()" placeholder="例如：向太太說一句感謝" value="${esc(st.act)}"></div>`;
  h += `<div class="card mem-c"><p class="eyebrow">七　講給一個人</p><p class="muted" style="margin:0 0 10px">把金句、三個字和你的領受，傳給你的「2」或小家。講過一次，自己記得最牢。</p>
    <button class="btn" onclick="memShare(${n})">分享這一章</button></div>`;
  h += `<div class="card mem-c mem-go"><p class="eyebrow">八　隔幾天再想一次</p>`
    + (st.on ? `<p style="margin:0 0 10px">✓ 這一章已加入複習。到期的卡片會出現在首頁「今日複習」。</p><button class="btn" onclick="go('today')">回首頁</button>`
             : `<p style="margin:0 0 10px">把這一章加入「今日複習」：明天、第 3 天、第 7 天、第 21 天、兩個月後，各回想一次，每次約三分鐘。</p><button class="btn pri" onclick="memOn(${n})">加入每日複習</button>`)
    + `<p class="muted sm" style="margin:12px 0 0">睡前三十秒：今晚睡前，把金句在心裡過一遍。</p></div>`;
  h += `<details class="card mem-c"><summary><b>為甚麼這樣記得住？七個要訣</b></summary>${MEM_TIPS.map((t, i) => `<p style="margin:10px 0 0"><b>${i + 1}　${t[0]}</b><br><span class="muted">${t[1]}</span></p>`).join('')}
    <p class="muted sm" style="margin:12px 0 0">方法只是鬆土澆水，叫真理生根結果的是聖靈。「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p></details>`;
  return h + '</div>';
}
/* 講義分頁最後的提要卡 */
function memTeaser(n){
  const b = MEM_BANK[n]; if (!b) return '';
  const m = meta(n);
  return `<div class="card mem-c" style="margin-top:18px"><p class="eyebrow">記在心裡</p>
    <p class="mem-verse mem-tap" onclick="memHide(this)">${memVerseHtml(n)}</p><p class="muted sm" style="margin:4px 0 10px">點金句可連章節一起遮住／恢復</p>
    <p style="margin:0 0 12px">三個字：${b.keys.map(x => `<b class="mem-key">${x[0]}</b>`).join('、')}</p>
    <button class="btn pri" onclick="go('course',${n},'mem')">做這一課的記憶練習</button>
    <p class="muted sm" style="margin:10px 0 0">讀完先別走：闔上課文想一遍，比再讀一遍記得更久。</p></div>`;
}
/* 首頁的「今日複習」 */
function memHome(){
  memSync(); const r = memRoot(), total = Object.keys(r.cards).length;
  if (!total) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">讀過容易忘。讀完一章，到那一章的「記憶」分頁做一次練習，再加入複習，真理就一步步存在心裡。</p><button class="btn" onclick="go('course',${S.last || 1},'mem')">看第 ${S.last || 1} 章的記憶練習</button></div>`;
  const due = memDue().length, sk = r.streak.n && memDiff(memDay(), r.streak.d) <= 1 ? r.streak.n : 0;
  if (due) return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0 0 10px">今天有 <b class="mem-key">${Math.min(due, MEM_MAX)}</b> 張卡片到期，約三分鐘。${sk ? `已連續 ${sk} 天。` : ''}</p><button class="btn pri" onclick="memOpen()">開始複習</button></div>`;
  const nx = memNext(), dd = nx ? memDiff(nx, memDay()) : 0;
  return `<div class="card mem-c mem-home"><p class="eyebrow">今日複習</p><p style="margin:0">${memDoneToday() ? '✓ 今天的複習做完了。' : '今天沒有到期的卡片。'}${sk ? `已連續 ${sk} 天。` : ''}${nx ? `下一次：${dd <= 1 ? '明天' : dd + ' 天後'}。` : ''}</p></div>`;
}

/* ---------- 複習畫面（蓋在最上層） ---------- */
let MEM_Q = [], MEM_I = 0, MEM_ST = { ok:0, all:0 }, MEM_AGAIN = {};
function memOpen(){
  let q = memDue(); if (!q.length){ toast('今天沒有到期的卡片'); return; }
  for (let i = q.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }   /* 不同章混著複習 */
  MEM_Q = q.slice(0, MEM_MAX); MEM_I = 0; MEM_ST = { ok:0, all:0 }; MEM_AGAIN = {};
  let ov = $('#mem-ov'); if (!ov){ ov = document.createElement('div'); ov.id = 'mem-ov'; document.body.appendChild(ov); }
  document.documentElement.style.overflow = 'hidden'; memDraw();
}
function memClose(){ const ov = $('#mem-ov'); if (ov) ov.remove(); document.documentElement.style.overflow = ''; render(); }
function memDraw(){
  const ov = $('#mem-ov'); if (!ov) return;
  if (MEM_I >= MEM_Q.length) return memFinish();
  const id = MEM_Q[MEM_I], c = memCard(id);
  let h = `<div class="mem-top"><span>今日複習　${MEM_I + 1} / ${MEM_Q.length}</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body"><p class="eyebrow">第 ${c.n} 章 · ${c.tag}</p><p class="mem-ques">${esc(c.q)}</p>`;
  if (c.kind === 'mc'){
    const od = c.o.map((o, j) => j); for (let i = od.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); const t = od[i]; od[i] = od[j]; od[j] = t; }   /* 選項每次換位置，免得只記住「第幾個」 */
    h += od.map(j => `<button class="mem-opt" data-j="${j}" onclick="memPick(${j})">${esc(c.o[j])}</button>`).join('') + `<div class="mem-ans" id="mem-a"></div>`;
  } else {
    h += (c.hint ? `<p class="mem-verse" style="opacity:.75">${c.hint}</p>` : '')
      + `<p class="muted">先在心裡（或開口）回答，再看答案。</p><button class="btn pri mem-wide" id="mem-sb" onclick="memReveal()">看答案</button>
      <div class="mem-ans" id="mem-a">${c.a}<p style="margin:16px 0 8px"><b>你記得多少？</b></p>
      <div class="mem-gr"><button class="btn" onclick="memAns(0)">忘了</button><button class="btn" onclick="memAns(1)">模糊</button><button class="btn pri" onclick="memAns(2)">記得</button></div></div>`;
  }
  ov.innerHTML = h + '</div>'; ov.scrollTop = 0;
}
function memReveal(){ $('#mem-a').style.display = 'block'; $('#mem-sb').style.display = 'none'; }
function memPick(j){
  const c = memCard(MEM_Q[MEM_I]), ok = j === c.ans, box = $('#mem-a'); if (box.getAttribute('data-done')) return; box.setAttribute('data-done', '1');
  document.querySelectorAll('#mem-ov .mem-opt').forEach(b => { const k = +b.getAttribute('data-j'); b.disabled = true; if (k === c.ans) b.classList.add('ok'); else if (k === j) b.classList.add('no'); });
  box.innerHTML = `<p><b>${ok ? '答對了。' : '再記一次：'}</b></p>${c.a}<button class="btn pri mem-wide" onclick="memAns(${ok ? 2 : 0})">下一張</button>`; box.style.display = 'block';
}
function memAns(g){
  const id = MEM_Q[MEM_I];
  if (!MEM_AGAIN[id]){ memRate(id, g); MEM_ST.all++; if (g === 2) MEM_ST.ok++; if (g === 0){ MEM_AGAIN[id] = 1; MEM_Q.push(id); } }   /* 忘了的，這一輪最後再看一次（不重複計分） */
  MEM_I++; memDraw();
}
function memFinish(){
  const r = memRoot(), t = memDay();
  if (r.streak.d !== t){ r.streak.n = (r.streak.d && memDiff(t, r.streak.d) === 1) ? r.streak.n + 1 : 1; r.streak.d = t; save(); }
  const nx = memNext(), dd = nx ? memDiff(nx, t) : 0, left = memDue().length;
  $('#mem-ov').innerHTML = `<div class="mem-top"><span>今日複習</span><button class="btn" onclick="memClose()">關閉</button></div>
    <div class="mem-body" style="text-align:center"><p style="font-size:44px;margin:26px 0 6px">✓</p><p class="mem-ques">今天的複習做完了</p>
    <p>${MEM_ST.all} 張裡記得 ${MEM_ST.ok} 張。${r.streak.n > 1 ? `已連續 ${r.streak.n} 天。` : ''}</p>
    <p class="muted">${left ? `還有 ${left} 張到期，可以明天再做。` : (nx ? `下一次複習：${dd <= 1 ? '明天' : dd + ' 天後'}。` : '')}</p>
    <p class="muted" style="margin:22px 0">「我將你的話藏在心裡，免得我得罪你。」（詩篇 119:11）</p>
    <button class="btn pri mem-wide" onclick="memClose()">完成</button></div>`;
}

(function(){
  const st = document.createElement('style'); st.id = 'mem321-css';
  st.textContent = `.mem-c{margin-top:14px;font-size:18px;line-height:1.75}.mem-c .eyebrow{margin:0 0 8px}
.mem-verse{font-size:21px;line-height:1.7;font-weight:700;margin:0}.mem-tap{cursor:pointer;border-radius:8px;-webkit-tap-highlight-color:transparent}.mem-tap.hid{color:transparent;background:repeating-linear-gradient(135deg,var(--line) 0 8px,var(--paper) 8px 16px);user-select:none;-webkit-user-select:none}
.mem-ref{display:block;font-size:.78em;font-weight:400;color:var(--dusk);margin-top:2px}.mem-tap.hid *{color:transparent!important;text-decoration-color:transparent!important}
.mem-gap{letter-spacing:1px;color:var(--brass)}.mem-hit{color:var(--pine);text-decoration:underline}
.mem-keys{font-size:30px;margin:0 0 6px}.mem-key{color:var(--pine);font-size:1.12em}
.mem-q{margin-top:12px}.mem-q p{margin:0 0 8px}.mem-ans{display:none;margin-top:10px;padding:12px 14px;border-radius:12px;border:1px solid var(--line);background:var(--paper)}
.mem-in{width:100%;box-sizing:border-box;font:inherit;font-size:18px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--paper);color:var(--ink)}
.mem-c .btn,.mem-top .btn,#mem-ov .btn{font-size:17px;padding:11px 16px}.mem-home{border-left:5px solid var(--brass)}.mem-go{border-left:5px solid var(--pine)}
details.mem-c summary{cursor:pointer}
#mem-ov{position:fixed;inset:0;z-index:9000;background:var(--paper);color:var(--ink);overflow:auto;-webkit-overflow-scrolling:touch;font-size:19px;line-height:1.75}
.mem-top{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;gap:10px;padding:calc(10px + env(safe-area-inset-top)) 16px 10px;background:var(--paper);border-bottom:1px solid var(--line);font-weight:700}
.mem-body{max-width:640px;margin:0 auto;padding:18px 16px calc(40px + env(safe-area-inset-bottom))}.mem-ques{font-size:22px;font-weight:700;line-height:1.6;margin:6px 0 16px}
.mem-opt{display:block;width:100%;box-sizing:border-box;text-align:left;font:inherit;font-size:19px;line-height:1.6;padding:13px 14px;margin:10px 0;border-radius:14px;border:1.5px solid var(--line);background:var(--card);color:var(--ink)}
.mem-opt.ok{border-color:var(--pine);background:color-mix(in srgb,var(--pine) 16%,var(--card))}.mem-opt.no{border-color:var(--clay);background:color-mix(in srgb,var(--clay) 16%,var(--card))}
.mem-wide{display:block;width:100%;margin-top:16px}.mem-gr{display:flex;gap:10px}.mem-gr .btn{flex:1 1 0;padding:14px 6px}`;
  document.head.appendChild(st);
  /* 本檔比主程式晚載入：首頁已經畫過一次，補畫一次讓「今日複習」出現 */
  try { if (typeof render === 'function' && typeof R !== 'undefined' && R && R.tab === 'today' && S.set.role) render(); } catch(e){}
})();

/* 生態系（due1231）：把各張卡的到期日統計放到共用的地方（eco321.due），空中團契首頁「接著上次」才知道這一卷今天有幾張要複習 */
function memEcoPub(){ try { const id = window.ECO321_ME || location.pathname.split('/').filter(Boolean)[0] || ''; if (!id) return; const c = memRoot().cards, by = {}; let n = 0; Object.keys(c).forEach(k => { if (c[k] && c[k].due){ by[c[k].due] = (by[c[k].due] || 0) + 1; n++; } }); const o = JSON.parse(localStorage.getItem('eco321.due') || '{}'); if (n) o[id] = by; else delete o[id]; localStorage.setItem('eco321.due', JSON.stringify(o)); } catch(e){} }
try { setTimeout(memEcoPub, 1500); document.addEventListener('visibilitychange', memEcoPub); window.addEventListener('pagehide', memEcoPub); } catch(e){}
