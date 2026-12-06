(function (global) {
  'use strict';
  const PART_1_MODULES = [
  {
    "id": "ko-a1-m01",
    "code": "M_01",
    "order": 1,
    "title": "Hangul – Osnovni znakovi i slogovi",
    "description": "10 osnovnih samoglasnika, 14 suglasnika i pravilo slaganja u blokove.",
    "introHr": "Hangul je fonetsko pismo. Slova se ne pišu jedno iza drugog kao u latinici, već se slažu u kvadratne blokove (slogove). Svaki slog mora započeti suglasnikom; ako slog zvuči kao samoglasnik (npr. 'a'), na početak se stavlja nečujni znak ㅇ (아).",
    "items": [
      {
        "id": "m01-1",
        "korean": "ㅏ / ㅑ",
        "romanization": "a / ya",
        "pronunciationHr": "a / ja",
        "translationHr": "Osnovni samoglasnici A i JA",
        "exampleKorean": "아이",
        "exampleHr": "ai (dijete)",
        "note": "Dodavanjem druge kratke crtice ispred samoglasnika dodaje se glas 'j'."
      },
      {
        "id": "m01-2",
        "korean": "ㅓ / ㅕ",
        "romanization": "eo / yeo",
        "pronunciationHr": "o (otvoreno) / jo",
        "translationHr": "Samoglasnici EO i JEO",
        "exampleKorean": "어머니",
        "exampleHr": "omoni (majka)",
        "note": "Izgovara se opuštenih usana, između hrvatskog 'a' i 'o'."
      },
      {
        "id": "m01-3",
        "korean": "ㅗ / ㅛ",
        "romanization": "o / yo",
        "pronunciationHr": "o (zaobljeno) / jo",
        "translationHr": "Samoglasnici O i JO",
        "exampleKorean": "오이",
        "exampleHr": "oi (krastavac)",
        "note": "Usne su jasno zaobljene prema naprijed."
      },
      {
        "id": "m01-4",
        "korean": "ㅜ / ㅠ",
        "romanization": "u / yu",
        "pronunciationHr": "u / ju",
        "translationHr": "Samoglasnici U i JU",
        "exampleKorean": "우유",
        "exampleHr": "uju (mlijeko)",
        "note": "Kratke crtice usmjerene su prema dolje."
      },
      {
        "id": "m01-5",
        "korean": "ㅡ / ㅣ",
        "romanization": "eu / i",
        "pronunciationHr": "u (ravne usne) / i",
        "translationHr": "Samoglasnici EU i I",
        "exampleKorean": "이름",
        "exampleHr": "irum (ime)",
        "note": "Za 'ㅡ' razvuci usne kao za 'i', ali izgovori 'u'."
      },
      {
        "id": "m01-6",
        "korean": "ㄱ / ㅋ",
        "romanization": "g,k / k",
        "pronunciationHr": "g,k / kh (s dahom)",
        "translationHr": "Suglasnici G/K i jako K",
        "exampleKorean": "가구 / 커피",
        "exampleHr": "kagu (namještaj) / khophi (kava)",
        "note": "ㅋ je aspirirano (izgovara se uz snažan izdah)."
      },
      {
        "id": "m01-7",
        "korean": "ㄴ / ㄷ / ㅌ",
        "romanization": "n / d,t / t",
        "pronunciationHr": "n / d,t / th",
        "translationHr": "Suglasnici N, D/T i jako T",
        "exampleKorean": "나라 / 다리",
        "exampleHr": "nara (država) / tari (most/noga)",
        "note": "ㄷ na početku riječi zvuči bliže 't', u sredini kao 'd'."
      },
      {
        "id": "m01-8",
        "korean": "ㄹ / ㅁ",
        "romanization": "r,l / m",
        "pronunciationHr": "r,l / m",
        "translationHr": "Suglasnici R/L i M",
        "exampleKorean": "라면 / 마음",
        "exampleHr": "ramjon (ramen) / maum (srce/um)",
        "note": "ㄹ je mekano 'r' između samoglasnika, a 'l' na kraju sloga."
      },
      {
        "id": "m01-9",
        "korean": "ㅂ / ㅍ",
        "romanization": "b,p / p",
        "pronunciationHr": "b,p / ph",
        "translationHr": "Suglasnici B/P i jako P",
        "exampleKorean": "바다 / 포도",
        "exampleHr": "pada (more) / phodo (grožđe)",
        "note": "ㅍ se izgovara uz primjetan izdah zraka."
      },
      {
        "id": "m01-10",
        "korean": "ㅅ / ㅇ / ㅎ",
        "romanization": "s / -,ng / h",
        "pronunciationHr": "s (š) / nečujno, ng / h",
        "translationHr": "Suglasnici S, NG i H",
        "exampleKorean": "시간 / 하늘",
        "exampleHr": "šigan (vrijeme) / hanul (nebo)",
        "note": "ㅅ ispred samoglasnika 'i' (ㅣ) uvijek zvuči kao hrvatsko 'š'."
      },
      {
        "id": "m01-11",
        "korean": "ㅈ / ㅊ",
        "romanization": "j / ch",
        "pronunciationHr": "dž,č / čh",
        "translationHr": "Suglasnici J i jako CH",
        "exampleKorean": "지도 / 차",
        "exampleHr": "čido (karta) / čha (čaj/auto)",
        "note": "ㅊ ima kratku crticu na vrhu koja označava jači izdah."
      },
      {
        "id": "m01-12",
        "korean": "가 / 한",
        "romanization": "ga / han",
        "pronunciationHr": "ka / han",
        "translationHr": "Struktura sloga (CV i CVC)",
        "exampleKorean": "한글",
        "exampleHr": "hangul (korejsko pismo)",
        "note": "가 = ㄱ+ㅏ (CV). 한 = ㅎ+ㅏ+ㄴ (CVC). Donji suglasnik zove se batchim."
      }
    ],
    "quiz": [
      {
        "id": "q-m01-1",
        "type": "multiple_choice",
        "question": "Kako se čita riječ '우유' (mlijeko)?",
        "options": [
          "oi",
          "uju",
          "ai",
          "irum"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m01-2",
        "type": "multiple_choice",
        "question": "Koji glas daje suglasnik 'ㅅ' ispred samoglasnika 'ㅣ' (시)?",
        "options": [
          "s",
          "z",
          "š",
          "č"
        ],
        "correctIndex": 2
      },
      {
        "id": "q-m01-3",
        "type": "listening",
        "audioText": "바다",
        "question": "Poslušaj izgovor i odaberi točan zapis:",
        "options": [
          "바다",
          "포도",
          "나라",
          "다리"
        ],
        "correctIndex": 0
      },
      {
        "id": "q-m01-4",
        "type": "multiple_choice",
        "question": "Zašto riječ '아이' (dijete) počinje znakom 'ㅇ'?",
        "options": [
          "Zato što se čita kao 'ng'",
          "Zato što svaki slog mora početi suglasnikom, a ㅇ je nečujni držač mjesta",
          "Zato što označava dugo 'a'",
          "Zato što je to znak za množinu"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m01-5",
        "type": "listening",
        "audioText": "한글",
        "question": "Poslušaj i odaberi ispravan Hangul:",
        "options": [
          "하늘",
          "한글",
          "한국",
          "시간"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "ko-a1-m02",
    "code": "M_02",
    "order": 2,
    "title": "Hangul – Napredno čitanje i Batchim",
    "description": "Složeni samoglasnici, udvojeni suglasnici i pravila završnog suglasnika (받침).",
    "introHr": "U ovom modulu učiš udvojene (napete) suglasnike i složene samoglasnike, te kako se ponaša završni suglasnik na dnu sloga (Batchim). Kad iza batchima slijedi slog koji počinje s ㅇ, batchim se u izgovoru 'prelijeva' u sljedeći slog.",
    "items": [
      {
        "id": "m02-1",
        "korean": "ㅐ / ㅔ",
        "romanization": "ae / e",
        "pronunciationHr": "e / e",
        "translationHr": "Samoglasnici AE i E",
        "exampleKorean": "개 / 세",
        "exampleHr": "ke (pas) / se (tri)",
        "note": "U modernom govornom korejskom zvuče gotovo identično (kao hrvatsko 'e')."
      },
      {
        "id": "m02-2",
        "korean": "ㅘ / ㅝ",
        "romanization": "wa / wo",
        "pronunciationHr": "va / vo",
        "translationHr": "Složeni samoglasnici WA i WO",
        "exampleKorean": "사과 / 원",
        "exampleHr": "sagva (jabuka) / von (korejska valuta)",
        "note": "ㅘ = ㅗ + ㅏ; ㅝ = ㅜ + ㅓ."
      },
      {
        "id": "m02-3",
        "korean": "ㅚ / ㅟ / ㅢ",
        "romanization": "oe / wi / ui",
        "pronunciationHr": "ve / vi / ui",
        "translationHr": "Složeni samoglasnici OE, WI, UI",
        "exampleKorean": "회사 / 의자",
        "exampleHr": "hvesa (tvrtka) / uidža (stolica)",
        "note": "ㅚ se izgovara kao 've' (we)."
      },
      {
        "id": "m02-4",
        "korean": "ㄲ / ㄸ / ㅃ",
        "romanization": "kk / tt / pp",
        "pronunciationHr": "napeto k / t / p",
        "translationHr": "Udvojeni suglasnici KK, TT, PP",
        "exampleKorean": "빵 / 딸기",
        "exampleHr": "ppang (kruh) / ttalgi (jagoda)",
        "note": "Izgovaraju se kratko, napeto i BEZ izdaha zraka."
      },
      {
        "id": "m02-5",
        "korean": "ㅆ / ㅉ",
        "romanization": "ss / jj",
        "pronunciationHr": "oštro s / napeto dž",
        "translationHr": "Udvojeni suglasnici SS i JJ",
        "exampleKorean": "비싸요 / 짜요",
        "exampleHr": "pissajo (skupo je) / ččajo (slano je)",
        "note": "ㅆ je oštrije i napetije od običnog ㅅ."
      },
      {
        "id": "m02-6",
        "korean": "받침 (ㄱ, ㄴ, ㄷ, ㄹ, ㅁ, ㅂ, ㅇ)",
        "romanization": "batchim",
        "pronunciationHr": "pačhim",
        "translationHr": "7 završnih zvukova na dnu sloga",
        "exampleKorean": "책 / 밥 / 방",
        "exampleHr": "čhek (knjiga) / pap (riža) / pang (soba)",
        "note": "Bez obzira koji suglasnik stoji na dnu, uvijek se izgovara kao jedan od ovih 7 zvukova."
      },
      {
        "id": "m02-7",
        "korean": "한국어 → [한구거]",
        "romanization": "hangugeo",
        "pronunciationHr": "han-gu-go",
        "translationHr": "Pravilo povezivanja glasova (Liaison)",
        "exampleKorean": "한국어를 배워요",
        "exampleHr": "Učim korejski jezik.",
        "note": "Završno ㄱ iz 국 prelazi na mjesto nečujnog ㅇ u 어."
      },
      {
        "id": "m02-8",
        "korean": "있어요 → [이써요]",
        "romanization": "isseoyo",
        "pronunciationHr": "i-sso-jo",
        "translationHr": "Povezivanje udvojenog batchima",
        "exampleKorean": "시간이 있어요",
        "exampleHr": "Imam vremena.",
        "note": "ㅆ prelazi u sljedeći slog pa se čita 'i-sso-jo'."
      },
      {
        "id": "m02-9",
        "korean": "감사합니다 → [감사함니다]",
        "romanization": "gamsahamnida",
        "pronunciationHr": "kamsa-ham-nida",
        "translationHr": "Asimilacija ㅂ + ㄴ → ㅁ + ㄴ",
        "exampleKorean": "정말 감사합니다",
        "exampleHr": "Puno vam hvala.",
        "note": "Kad nakon ㅂ dolazi ㄴ, ㅂ se radi lakšeg izgovora pretvara u 'm'."
      },
      {
        "id": "m02-10",
        "korean": "같이 → [가치]",
        "romanization": "gachi",
        "pronunciationHr": "ka-či",
        "translationHr": "Palatalizacija (ㅌ + ㅣ → 치)",
        "exampleKorean": "같이 가요",
        "exampleHr": "Idemo zajedno.",
        "note": "Kad ㄷ ili ㅌ kao batchim susretnu 이, izgovaraju se kao 지/치."
      }
    ],
    "quiz": [
      {
        "id": "q-m02-1",
        "type": "multiple_choice",
        "question": "Kako se u govoru izgovara '한국어' (korejski jezik)?",
        "options": [
          "han-guk-o",
          "han-gu-go",
          "han-ku-ko",
          "han-gu-ngo"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m02-2",
        "type": "multiple_choice",
        "question": "Što znači riječ '빵'?",
        "options": [
          "Jabuka",
          "Kruh",
          "Jagoda",
          "Soba"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m02-3",
        "type": "listening",
        "audioText": "사과",
        "question": "Poslušaj i odaberi točnu riječ:",
        "options": [
          "사과",
          "회사",
          "의자",
          "딸기"
        ],
        "correctIndex": 0
      },
      {
        "id": "q-m02-4",
        "type": "multiple_choice",
        "question": "Zašto se '합니다' čita kao 'hamnida', a ne 'habnida'?",
        "options": [
          "Zato što se ㅂ ispred ㄴ pretvara u zvuk 'm'",
          "Zato što je ㅂ uvijek nečujno",
          "Zato što je to iznimka bez pravila",
          "Zato što se ㄴ čita kao 'm'"
        ],
        "correctIndex": 0
      },
      {
        "id": "q-m02-5",
        "type": "listening",
        "audioText": "같이 가요",
        "question": "Što si čuo/čula?",
        "options": [
          "같이 가요 (Idemo zajedno)",
          "비싸요 (Skupo je)",
          "시간이 있어요 (Imam vremena)",
          "정말 감사합니다 (Puno hvala)"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "ko-a1-m03",
    "code": "M_03",
    "order": 3,
    "title": "Pozdravi, predstavljanje i bonton",
    "description": "Pristojno obraćanje, predstavljanje imena, države i svakodnevni bonton.",
    "introHr": "U korejskom je razina pristojnosti ključna. Kao početnik uvijek koristi završetke '-요' (standardno pristojno) ili '-습니다/ㅂ니다' (formalno). Nikada ne koristi neformalni govor (banmal) s nepoznatim ili starijim osobama.",
    "items": [
      {
        "id": "m03-1",
        "korean": "안녕하세요",
        "romanization": "annyeonghaseyo",
        "pronunciationHr": "anjong-hasejo",
        "translationHr": "Bok / Dobar dan / Dobra večer",
        "exampleKorean": "안녕하세요! 처음 뵙겠습니다.",
        "exampleHr": "Dobar dan! Drago mi je što se upoznajemo.",
        "note": "Univerzalan pristojan pozdrav za svako doba dana."
      },
      {
        "id": "m03-2",
        "korean": "저는 [ime]입니다",
        "romanization": "jeoneun [ime]-imnida",
        "pronunciationHr": "čonun [ime]-imnida",
        "translationHr": "Ja sam [ime]",
        "exampleKorean": "저는 토미슬라브입니다.",
        "exampleHr": "Ja sam Tomislav.",
        "note": "저 je skromni, pristojni oblik zamjenice 'ja'."
      },
      {
        "id": "m03-3",
        "korean": "크로아티아 사람이에요",
        "romanization": "keuroatia saramieyo",
        "pronunciationHr": "khuroatia saramijejo",
        "translationHr": "Ja sam iz Hrvatske / Hrvat(ica) sam",
        "exampleKorean": "저는 크로아티아 사람이에요.",
        "exampleHr": "Ja sam iz Hrvatske.",
        "note": "Država + 사람 (osoba) + 이에요 (sam/je)."
      },
      {
        "id": "m03-4",
        "korean": "만나서 반갑습니다",
        "romanization": "mannaseo bangapseumnida",
        "pronunciationHr": "manaso pangapsumnida",
        "translationHr": "Drago mi je što smo se upoznali",
        "exampleKorean": "안녕하세요, 만나서 반갑습니다.",
        "exampleHr": "Dobar dan, drago mi je.",
        "note": "Standardna fraza pri upoznavanju, često uz lagani naklon."
      },
      {
        "id": "m03-5",
        "korean": "감사합니다 / 고마워요",
        "romanization": "gamsahamnida / gomawoyo",
        "pronunciationHr": "kamsa-hamnida / komavojo",
        "translationHr": "Hvala (formalno / pristojno)",
        "exampleKorean": "도와주셔서 감사합니다.",
        "exampleHr": "Hvala vam na pomoći.",
        "note": "감사합니다 je najsigurniji oblik u svim situacijama."
      },
      {
        "id": "m03-6",
        "korean": "죄송합니다 / 미안해요",
        "romanization": "joesonghamnida / mianhaeyo",
        "pronunciationHr": "čvesong-hamnida / mianhejo",
        "translationHr": "Oprostite / Žao mi je",
        "exampleKorean": "늦어서 죄송합니다.",
        "exampleHr": "Oprostite što kasnim.",
        "note": "죄송합니다 je formalnije od 미안해요."
      },
      {
        "id": "m03-7",
        "korean": "실례합니다",
        "romanization": "sillyehamnida",
        "pronunciationHr": "šilje-hamnida",
        "translationHr": "Oprostite (za privlačenje pažnje / prolazak)",
        "exampleKorean": "실례합니다, 화장실이 어디예요?",
        "exampleHr": "Oprostite, gdje je WC?",
        "note": "Koristi se kao englesko 'Excuse me'."
      },
      {
        "id": "m03-8",
        "korean": "괜찮아요",
        "romanization": "gwaenchanayo",
        "pronunciationHr": "kvenčanajo",
        "translationHr": "U redu je / Nema na čemu",
        "exampleKorean": "아니요, 괜찮아요.",
        "exampleHr": "Ne, u redu je.",
        "note": "Može se koristiti i kao pitanje: 괜찮아요? (Jesi li dobro?)."
      },
      {
        "id": "m03-9",
        "korean": "네 / 아니요",
        "romanization": "ne / aniyo",
        "pronunciationHr": "ne / anijo",
        "translationHr": "Da / Ne",
        "exampleKorean": "네, 맞아요.",
        "exampleHr": "Da, točno je.",
        "note": "네 znači DA (često se čuje i kao 'de')."
      },
      {
        "id": "m03-10",
        "korean": "안녕히 가세요",
        "romanization": "annyeonghi gaseyo",
        "pronunciationHr": "anjonghi kasejo",
        "translationHr": "Doviđenja (osobi koja odlazi)",
        "exampleKorean": "조심해서 가세요. 안녕히 가세요!",
        "exampleHr": "Pazi na putu. Doviđenja!",
        "note": "가다 = ići. Kažeš osobi koja napušta prostor."
      },
      {
        "id": "m03-11",
        "korean": "안녕히 계세요",
        "romanization": "annyeonghi gyeseyo",
        "pronunciationHr": "anjonghi kjesejo",
        "translationHr": "Doviđenja (osobi koja ostaje)",
        "exampleKorean": "먼저 갈게요. 안녕히 계세요.",
        "exampleHr": "Idem prvi. Doviđenja.",
        "note": "계시다 = ostati/biti (počasno). Kažeš kad TI odlaziš."
      }
    ],
    "quiz": [
      {
        "id": "q-m03-1",
        "type": "multiple_choice",
        "question": "Odlaziš iz kafića i pozdravljaš konobara koji ostaje unutra. Što kažeš?",
        "options": [
          "안녕히 가세요",
          "안녕히 계세요",
          "실례합니다",
          "만나서 반갑습니다"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m03-2",
        "type": "multiple_choice",
        "question": "Kako na korejskom kažeš 'Oprostite' kad želiš nekoga nešto pitati na ulici?",
        "options": [
          "감사합니다",
          "괜찮아요",
          "실례합니다",
          "아니요"
        ],
        "correctIndex": 2
      },
      {
        "id": "q-m03-3",
        "type": "listening",
        "audioText": "크로아티아 사람이에요",
        "question": "Poslušaj rečenicu i odaberi točan prijevod:",
        "options": [
          "Drago mi je",
          "Ja sam iz Hrvatske",
          "Hvala vam puno",
          "Oprostite što kasnim"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m03-4",
        "type": "sentence_build",
        "question": "Složi rečenicu: 'Ja sam iz Hrvatske'",
        "blocks": [
          "저는",
          "크로아티아",
          "사람이에요"
        ],
        "correctOrder": [
          "저는",
          "크로아티아",
          "사람이에요"
        ]
      },
      {
        "id": "q-m03-5",
        "type": "multiple_choice",
        "question": "Što znači '괜찮아요'?",
        "options": [
          "Hvala",
          "U redu je",
          "Dobar dan",
          "Žao mi je"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "ko-a1-m04",
    "code": "M_04",
    "order": 4,
    "title": "Brojevi, vrijeme, dani i datumi",
    "description": "Dva sustava brojeva, osnovni brojači, dani u tjednu i čitanje sata.",
    "introHr": "Korejski koristi dva sustava brojeva. Sino-korejski (일, 이, 삼...) služi za novac, datume, mjesece, minute i brojeve iznad 99. Izvorni korejski (하나, 둘, 셋...) služi za sate, godine starosti i brojanje predmeta/ljudi uz brojače.",
    "items": [
      {
        "id": "m04-1",
        "korean": "일, 이, 삼, 사, 오",
        "romanization": "il, i, sam, sa, o",
        "pronunciationHr": "il, i, sam, sa, o",
        "translationHr": "1, 2, 3, 4, 5 (Sino-korejski)",
        "exampleKorean": "삼월 오일",
        "exampleHr": "5. ožujka (3. mjesec, 5. dan)",
        "note": "Koristi se za datume, cijene i minute."
      },
      {
        "id": "m04-2",
        "korean": "육, 칠, 팔, 구, 십",
        "romanization": "yuk, chil, pal, gu, sip",
        "pronunciationHr": "juk, čhil, phal, ku, šip",
        "translationHr": "6, 7, 8, 9, 10 (Sino-korejski)",
        "exampleKorean": "십오 분",
        "exampleHr": "15 minuta (10 + 5)",
        "note": "Brojevi 11–99 tvore se jednostavno: npr. 25 = 이십오 (2-10-5)."
      },
      {
        "id": "m04-3",
        "korean": "백 / 천 / 만",
        "romanization": "baek / cheon / man",
        "pronunciationHr": "pek / čhon / man",
        "translationHr": "100 / 1.000 / 10.000",
        "exampleKorean": "오천 원이에요",
        "exampleHr": "Košta 5.000 wona.",
        "note": "U Koreji se velike cifre grupiraju po 10.000 (만)."
      },
      {
        "id": "m04-4",
        "korean": "하나, 둘, 셋, 넷, 다섯",
        "romanization": "hana, dul, set, net, daseot",
        "pronunciationHr": "hana, tul, set, net, tasot",
        "translationHr": "1, 2, 3, 4, 5 (Izvorni korejski)",
        "exampleKorean": "커피 한 잔 주세요",
        "exampleHr": "Molim jednu šalicu kave.",
        "note": "Ispred brojača 1–4 se skraćuju: 한, 두, 세, 네!"
      },
      {
        "id": "m04-5",
        "korean": "여섯, 일곱, 여덟, 아홉, 열",
        "romanization": "yeoseot, ilgop, yeodeol, ahop, yeol",
        "pronunciationHr": "josot, ilgop, jodol, ahop, jol",
        "translationHr": "6, 7, 8, 9, 10 (Izvorni korejski)",
        "exampleKorean": "열 시",
        "exampleHr": "10 sati",
        "note": "20 je 스물 (skraćeno 스무 ispred brojača)."
      },
      {
        "id": "m04-6",
        "korean": "개 / 명 / 잔",
        "romanization": "gae / myeong / jan",
        "pronunciationHr": "ke / mjong / čan",
        "translationHr": "Brojači: komad / osoba / šalica(čaša)",
        "exampleKorean": "사과 두 개, 물 세 잔",
        "exampleHr": "Dvije jabuke, tri čaše vode",
        "note": "Redoslijed je uvijek: Imenica + Broj + Brojač."
      },
      {
        "id": "m04-7",
        "korean": "시 / 분",
        "romanization": "si / bun",
        "pronunciationHr": "ši / pun",
        "translationHr": "Sat (izvorni) / Minuta (sino)",
        "exampleKorean": "세 시 이십 분",
        "exampleHr": "3:20 (tri sata i dvadeset minuta)",
        "note": "Sati koriste izvorne brojeve (세), a minute sino-korejske (이십)."
      },
      {
        "id": "m04-8",
        "korean": "오늘 / 내일 / 어제",
        "romanization": "oneul / naeil / eoje",
        "pronunciationHr": "onul / neil / odže",
        "translationHr": "Danas / Sutra / Jučer",
        "exampleKorean": "오늘 날씨가 좋아요",
        "exampleHr": "Danas je lijepo vrijeme.",
        "note": "Osnovni prilozi za vrijeme."
      },
      {
        "id": "m04-9",
        "korean": "월요일 ~ 일요일",
        "romanization": "woryoil ~ iryoil",
        "pronunciationHr": "vorjoil ~ irjoil",
        "translationHr": "Dani u tjednu (Pon–Ned)",
        "exampleKorean": "월(Pon) 화(Uto) 수(Sri) 목(Čet) 금(Pet) 토(Sub) 일(Ned)",
        "exampleHr": "Svi dani završavaju na 요일 (dan u tjednu).",
        "note": "Petak je 금요일 (kumjoil), subota 토요일 (thojoil)."
      },
      {
        "id": "m04-10",
        "korean": "몇 시예요?",
        "romanization": "myeot siyeyo?",
        "pronunciationHr": "mjot šijejo?",
        "translationHr": "Koliko je sati?",
        "exampleKorean": "지금 몇 시예요?",
        "exampleHr": "Koliko je sada sati?",
        "note": "지금 = sada; 몇 = koliko."
      }
    ],
    "quiz": [
      {
        "id": "q-m04-1",
        "type": "multiple_choice",
        "question": "Kako se pravilno kaže '3:20' na korejskom?",
        "options": [
          "삼 시 이십 분",
          "세 시 이십 분",
          "세 시 스물 분",
          "삼 시 둘 분"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m04-2",
        "type": "multiple_choice",
        "question": "Koji brojač koristiš za šalice kave ili čaše vode?",
        "options": [
          "개 (gae)",
          "명 (myeong)",
          "잔 (jan)",
          "원 (won)"
        ],
        "correctIndex": 2
      },
      {
        "id": "q-m04-3",
        "type": "listening",
        "audioText": "오천 원이에요",
        "question": "Kolika je cijena koju si čuo/čula?",
        "options": [
          "500 wona",
          "5.000 wona",
          "50.000 wona",
          "1.500 wona"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m04-4",
        "type": "sentence_build",
        "question": "Složi frazu: 'Molim jednu šalicu kave'",
        "blocks": [
          "커피",
          "한",
          "잔",
          "주세요"
        ],
        "correctOrder": [
          "커피",
          "한",
          "잔",
          "주세요"
        ]
      },
      {
        "id": "q-m04-5",
        "type": "multiple_choice",
        "question": "Što znači '내일' (naeil)?",
        "options": [
          "Jučer",
          "Danas",
          "Sutra",
          "Sada"
        ],
        "correctIndex": 2
      }
    ]
  }
];
  global.KorakData = global.KorakData || {};
  global.KorakData.koreanA1Parts = global.KorakData.koreanA1Parts || [];
  global.KorakData.koreanA1Parts.push(...PART_1_MODULES);
})(window);
