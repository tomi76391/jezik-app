(function (global) {
  'use strict';
  const PART_2_MODULES = [
  {
    "id": "ko-a1-m05",
    "code": "M_05",
    "order": 5,
    "title": "Obitelj, ljudi i svakodnevni predmeti",
    "description": "Članovi obitelji, osnovne zamjenice i ključne imenice za kuću i grad.",
    "introHr": "U korejskom se nazivi za stariju braću i sestre razlikuju ovisno o tome je li govornik muško ili žensko. Također, pokazne zamjenice (ovo, to, ono) vrlo su važne u svakodnevnom govoru.",
    "items": [
      {
        "id": "m05-1",
        "korean": "가족",
        "romanization": "gajok",
        "pronunciationHr": "kadžok",
        "translationHr": "Obitelj",
        "exampleKorean": "우리 가족은 네 명이에요.",
        "exampleHr": "Moja (naša) obitelj ima četiri člana.",
        "note": "Korejci često kažu 우리 (naš) umjesto 내 (moj) za obitelj i državu."
      },
      {
        "id": "m05-2",
        "korean": "어머니 / 아버지",
        "romanization": "eomeoni / abeoji",
        "pronunciationHr": "omoni / abodži",
        "translationHr": "Majka / Otac",
        "exampleKorean": "어머니는 집에 계세요.",
        "exampleHr": "Majka je kod kuće.",
        "note": "Neformalnije (mama/tata): 엄마 (omma) / 아빠 (appa)."
      },
      {
        "id": "m05-3",
        "korean": "형 / 오빠",
        "romanization": "hyeong / oppa",
        "pronunciationHr": "hjong / oppa",
        "translationHr": "Stariji brat (za muške / za ženske)",
        "exampleKorean": "형은 대학생이에요.",
        "exampleHr": "Stariji brat je student.",
        "note": "Muškarci kažu 형, žene kažu 오빠. Za stariju sestru: 누나 (m) / 언니 (ž)."
      },
      {
        "id": "m05-4",
        "korean": "동생",
        "romanization": "dongsaeng",
        "pronunciationHr": "tongseng",
        "translationHr": "Mlađi brat ili mlađa sestra",
        "exampleKorean": "남동생이 한 명 있어요.",
        "exampleHr": "Imam jednog mlađeg brata.",
        "note": "남동생 = mlađi brat, 여동생 = mlađa sestra."
      },
      {
        "id": "m05-5",
        "korean": "친구 / 사람",
        "romanization": "chingu / saram",
        "pronunciationHr": "čhingu / saram",
        "translationHr": "Prijatelj / Osoba",
        "exampleKorean": "이 사람은 제 친구예요.",
        "exampleHr": "Ova osoba je moj prijatelj.",
        "note": "U Koreji je 'chingu' najčešće vršnjak (isto godište)."
      },
      {
        "id": "m05-6",
        "korean": "이것 / 그것 / 저것",
        "romanization": "igeot / geugeot / jeogeot",
        "pronunciationHr": "igot / kugot / čogot",
        "translationHr": "Ovo / To / Ono",
        "exampleKorean": "이것은 책이에요.",
        "exampleHr": "Ovo je knjiga.",
        "note": "이 (blizu mene), 그 (blizu tebe), 저 (daleko od oboje)."
      },
      {
        "id": "m05-7",
        "korean": "집 / 방",
        "romanization": "jip / bang",
        "pronunciationHr": "čip / pang",
        "translationHr": "Kuća (dom) / Soba",
        "exampleKorean": "제 방은 작아요.",
        "exampleHr": "Moja soba je mala.",
        "note": "PC방 (PC bang) = internet caffe / igraonica."
      },
      {
        "id": "m05-8",
        "korean": "학교 / 회사",
        "romanization": "hakgyo / hoesa",
        "pronunciationHr": "hakkjo / hvesa",
        "translationHr": "Škola / Tvrtka (posao)",
        "exampleKorean": "내일 회사에 가요.",
        "exampleHr": "Sutra idem na posao (u tvrtku).",
        "note": "대학교 = sveučilište."
      },
      {
        "id": "m05-9",
        "korean": "책 / 가방 / 휴대폰",
        "romanization": "chaek / gabang / hyudaepon",
        "pronunciationHr": "čhek / kabang / hjudephon",
        "translationHr": "Knjiga / Torba / Mobitel",
        "exampleKorean": "가방 안에 휴대폰이 있어요.",
        "exampleHr": "U torbi je mobitel.",
        "note": "Mobitel se često kaže i 핸드폰 (handphone)."
      },
      {
        "id": "m05-10",
        "korean": "돈 / 시간",
        "romanization": "don / sigan",
        "pronunciationHr": "ton / šigan",
        "translationHr": "Novac / Vrijeme",
        "exampleKorean": "오늘은 시간이 없어요.",
        "exampleHr": "Danas nemam vremena.",
        "note": "Dvije najčešće imenice u svakodnevnom govoru."
      }
    ],
    "quiz": [
      {
        "id": "q-m05-1",
        "type": "multiple_choice",
        "question": "Što znači riječ '가방'?",
        "options": [
          "Knjiga",
          "Torba",
          "Soba",
          "Novac"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m05-2",
        "type": "multiple_choice",
        "question": "Kako muškarac zove svog starijeg brata?",
        "options": [
          "오빠 (oppa)",
          "형 (hyeong)",
          "동생 (dongsaeng)",
          "친구 (chingu)"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m05-3",
        "type": "listening",
        "audioText": "이것은 책이에요",
        "question": "Poslušaj rečenicu i odaberi točan prijevod:",
        "options": [
          "Ovo je knjiga",
          "Ono je torba",
          "Moja soba je mala",
          "Danas nemam vremena"
        ],
        "correctIndex": 0
      },
      {
        "id": "q-m05-4",
        "type": "sentence_build",
        "question": "Složi rečenicu: 'Ova osoba je moj prijatelj'",
        "blocks": [
          "이",
          "사람은",
          "제",
          "친구예요"
        ],
        "correctOrder": [
          "이",
          "사람은",
          "제",
          "친구예요"
        ]
      },
      {
        "id": "q-m05-5",
        "type": "multiple_choice",
        "question": "Koji izraz označava nešto što je daleko od oba sugovornika ('ono')?",
        "options": [
          "이것",
          "그것",
          "저것",
          "우리"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "ko-a1-m06",
    "code": "M_06",
    "order": 6,
    "title": "Hrana, kafić, restoran i kupovina",
    "description": "Naručivanje, okusi, cijene i praktične fraze u restoranu i trgovini.",
    "introHr": "U Koreji je naručivanje jednostavno: imenica + broj/brojač + 주세요 (molim vas). Kad želiš privući pažnju konobara, sasvim je pristojno glasno reći 여기요! (Ovdje!).",
    "items": [
      {
        "id": "m06-1",
        "korean": "물 / 커피 / 차",
        "romanization": "mul / keopi / cha",
        "pronunciationHr": "mul / khophi / čha",
        "translationHr": "Voda / Kava / Čaj",
        "exampleKorean": "아이스 아메리카노 한 잔 주세요.",
        "exampleHr": "Molim jedan ledeni americano.",
        "note": "Ledeni americano je neslužbeno nacionalno piće u Koreji."
      },
      {
        "id": "m06-2",
        "korean": "밥 / 고기 / 김치",
        "romanization": "bap / gogi / gimchi",
        "pronunciationHr": "pap / kogi / kimči",
        "translationHr": "Riža (obrok) / Meso / Kimchi",
        "exampleKorean": "불고기하고 밥 주세요.",
        "exampleHr": "Molim bulgogi i rižu.",
        "note": "고기 znači meso općenito (소고기 govedina, 돼지고기 svinjetina)."
      },
      {
        "id": "m06-3",
        "korean": "주세요",
        "romanization": "juseyo",
        "pronunciationHr": "čusejo",
        "translationHr": "Molim vas / Dajte mi",
        "exampleKorean": "메뉴판 좀 주세요.",
        "exampleHr": "Molim vas jelovnik.",
        "note": "좀 (malo) čini zahtjev još mekšim i pristojnijim."
      },
      {
        "id": "m06-4",
        "korean": "여기요",
        "romanization": "yeogiyo",
        "pronunciationHr": "jogijo",
        "translationHr": "Oprostite! (dozivanje konobara)",
        "exampleKorean": "여기요, 물 좀 주세요!",
        "exampleHr": "Oprostite, molim vas malo vode!",
        "note": "Doslovno znači 'Ovdje!'."
      },
      {
        "id": "m06-5",
        "korean": "맛있어요 / 맛없어요",
        "romanization": "masisseoyo / maseopseoyo",
        "pronunciationHr": "mašisojo / madopsojo",
        "translationHr": "Ukusno je / Nije ukusno",
        "exampleKorean": "이 김치는 정말 맛있어요.",
        "exampleHr": "Ovaj kimchi je stvarno ukusan.",
        "note": "맛 = okus; 있어요 = ima; 없어요 = nema."
      },
      {
        "id": "m06-6",
        "korean": "매워요 / 달아요 / 짜요",
        "romanization": "maewoyo / darayo / jjayo",
        "pronunciationHr": "mevojo / tarajo / ččajo",
        "translationHr": "Ljuto je / Slatko je / Slano je",
        "exampleKorean": "안 매워요?",
        "exampleHr": "Nije ljuto?",
        "note": "Korisna fraza za restorane: 안 맵게 해 주세요 (Molim da ne bude ljuto)."
      },
      {
        "id": "m06-7",
        "korean": "얼마예요?",
        "romanization": "eolmayeyo?",
        "pronunciationHr": "olmajejo?",
        "translationHr": "Koliko košta?",
        "exampleKorean": "이거 얼마예요?",
        "exampleHr": "Koliko ovo košta?",
        "note": "이거 je skraćeni govorni oblik od 이것은."
      },
      {
        "id": "m06-8",
        "korean": "비싸요 / 싸요",
        "romanization": "bissayo / ssayo",
        "pronunciationHr": "pissajo / ssajo",
        "translationHr": "Skupo je / Jeftino je",
        "exampleKorean": "조금 비싸요.",
        "exampleHr": "Malo je skupo.",
        "note": "조금 = malo."
      },
      {
        "id": "m06-9",
        "korean": "카드로 계산할게요",
        "romanization": "kadeuro gyesanhalgeyo",
        "pronunciationHr": "khaduro kjesanhalgejo",
        "translationHr": "Platit ću karticom",
        "exampleKorean": "영수증 주세요.",
        "exampleHr": "Molim vas račun.",
        "note": "U Koreji se kartice primaju gotovo svugdje."
      },
      {
        "id": "m06-10",
        "korean": "포장해 주세요",
        "romanization": "pojanghae juseyo",
        "pronunciationHr": "phodžanghe čusejo",
        "translationHr": "Molim za van (takeout)",
        "exampleKorean": "여기서 먹고 갈게요.",
        "exampleHr": "Jest ću ovdje.",
        "note": "포장 = pakiranje za van."
      }
    ],
    "quiz": [
      {
        "id": "q-m06-1",
        "type": "multiple_choice",
        "question": "Što znači '매워요'?",
        "options": [
          "Slatko je",
          "Slano je",
          "Ljuto je",
          "Skupo je"
        ],
        "correctIndex": 2
      },
      {
        "id": "q-m06-2",
        "type": "multiple_choice",
        "question": "Kako pitaš 'Koliko ovo košta?'",
        "options": [
          "이거 맛있어요?",
          "이거 얼마예요?",
          "이거 주세요",
          "이거 싸요?"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m06-3",
        "type": "listening",
        "audioText": "포장해 주세요",
        "question": "Poslušaj frazu i odaberi značenje:",
        "options": [
          "Molim vas račun",
          "Molim za van",
          "Platit ću karticom",
          "Malo je skupo"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m06-4",
        "type": "sentence_build",
        "question": "Složi rečenicu: 'Ovaj kimchi je stvarno ukusan'",
        "blocks": [
          "이",
          "김치는",
          "정말",
          "맛있어요"
        ],
        "correctOrder": [
          "이",
          "김치는",
          "정말",
          "맛있어요"
        ]
      },
      {
        "id": "q-m06-5",
        "type": "multiple_choice",
        "question": "Koja je suprotnost od '비싸요' (skupo je)?",
        "options": [
          "싸요",
          "짜요",
          "달아요",
          "맛없어요"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "ko-a1-m07",
    "code": "M_07",
    "order": 7,
    "title": "Osnovni glagoli, pridjevi i sadašnje vrijeme",
    "description": "Najčešći A1 glagoli i pridjevi te pravilo konjugacije u -아요 / -어요 / -해요.",
    "introHr": "Svi glagoli i pridjevi u rječniku završavaju na 다 (npr. 먹다 = jesti). Da bi ih stavio u pristojno sadašnje vrijeme, makni 다 i dodaj: 1) -아요 ako je zadnji samoglasnik osnove ㅏ ili ㅗ; 2) -어요 za sve ostale samoglasnike; 3) -해요 ako glagol završava na 하다. Prošlo vrijeme koristi isto pravilo s -았어요 / -었어요 / -했어요.",
    "items": [
      {
        "id": "m07-1",
        "korean": "가다 → 가요",
        "romanization": "gada → gayo",
        "pronunciationHr": "kada → kajo",
        "translationHr": "Ići → Idem/Ideš/Ide",
        "exampleKorean": "지금 집에 가요.",
        "exampleHr": "Sada idem kući.",
        "note": "가 + 아요 spaja se u 가요. Prošlo: 갔어요 (išao sam)."
      },
      {
        "id": "m07-2",
        "korean": "오다 → 와요",
        "romanization": "oda → wayo",
        "pronunciationHr": "oda → vajo",
        "translationHr": "Doći → Dolazim",
        "exampleKorean": "친구가 집에 와요.",
        "exampleHr": "Prijatelj dolazi kući.",
        "note": "오 + 아요 spaja se u 와요. Prošlo: 왔어요."
      },
      {
        "id": "m07-3",
        "korean": "먹다 → 먹어요",
        "romanization": "meokda → meogeoyo",
        "pronunciationHr": "mokta → mogojo",
        "translationHr": "Jesti → Jedem",
        "exampleKorean": "아침에 빵을 먹어요.",
        "exampleHr": "Ujutro jedem kruh.",
        "note": "Osnova ima ㅓ pa dobiva -어요. Prošlo: 먹었어요."
      },
      {
        "id": "m07-4",
        "korean": "마시다 → 마셔요",
        "romanization": "masida → masyeoyo",
        "pronunciationHr": "mašida → mašojo",
        "translationHr": "Piti → Pijem",
        "exampleKorean": "매일 커피를 마셔요.",
        "exampleHr": "Svaki dan pijem kavu.",
        "note": "시 + 어요 spaja se u 셔요."
      },
      {
        "id": "m07-5",
        "korean": "보다 → 봐요",
        "romanization": "boda → bwayo",
        "pronunciationHr": "poda → pvajo",
        "translationHr": "Gledati / Vidjeti → Gledam",
        "exampleKorean": "주말에 영화를 봐요.",
        "exampleHr": "Vikendom gledam filmove.",
        "note": "보 + 아요 spaja se u 봐요."
      },
      {
        "id": "m07-6",
        "korean": "하다 → 해요",
        "romanization": "hada → haeyo",
        "pronunciationHr": "hada → hejo",
        "translationHr": "Raditi / Činiti → Radim",
        "exampleKorean": "한국어를 공부해요.",
        "exampleHr": "Učim korejski (공부하다 = učiti).",
        "note": "Mnogi glagoli su imenica + 하다 (일하다 = raditi, 운동하다 = vježbati)."
      },
      {
        "id": "m07-7",
        "korean": "있다 / 없다 → 있어요 / 없어요",
        "romanization": "itda / eopda",
        "pronunciationHr": "itta / opta",
        "translationHr": "Imati (postojati) / Nemati",
        "exampleKorean": "시간이 있어요? 아니요, 없어요.",
        "exampleHr": "Imaš li vremena? Ne, nemam.",
        "note": "Koristi se i za lokaciju: 집에 있어요 (Kod kuće sam)."
      },
      {
        "id": "m07-8",
        "korean": "좋다 → 좋아요",
        "romanization": "jota → joayo",
        "pronunciationHr": "čotha → čoajo",
        "translationHr": "Biti dobar / Sviđati se",
        "exampleKorean": "오늘 날씨가 아주 좋아요.",
        "exampleHr": "Danas je vrijeme jako lijepo.",
        "note": "U korejskom se pridjevi konjugiraju isto kao glagoli!"
      },
      {
        "id": "m07-9",
        "korean": "크다 / 작다 → 커요 / 작아요",
        "romanization": "keuda / jakda",
        "pronunciationHr": "khuda / čakta",
        "translationHr": "Biti velik / Biti malen",
        "exampleKorean": "이 커피는 커요.",
        "exampleHr": "Ova kava je velika.",
        "note": "크다 gubi 'ㅡ' ispred 어요 pa postaje 커요."
      },
      {
        "id": "m07-10",
        "korean": "자다 / 사다 → 자요 / 사요",
        "romanization": "jada / sada",
        "pronunciationHr": "čada / sada",
        "translationHr": "Spavati / Kupiti",
        "exampleKorean": "어제 새 가방을 샀어요.",
        "exampleHr": "Jučer sam kupio/kupila novu torbu.",
        "note": "샀어요 je prošlo vrijeme od 사다 (kupiti)."
      }
    ],
    "quiz": [
      {
        "id": "q-m07-1",
        "type": "multiple_choice",
        "question": "Kako glasi pristojno sadašnje vrijeme glagola '먹다' (jesti)?",
        "options": [
          "먹아요",
          "먹어요",
          "먹해요",
          "먹요"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m07-2",
        "type": "multiple_choice",
        "question": "Što znači '공부해요'?",
        "options": [
          "Spavam",
          "Učim",
          "Kupujem",
          "Dolazim"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m07-3",
        "type": "listening",
        "audioText": "어제 새 가방을 샀어요",
        "question": "Poslušaj rečenicu u prošlom vremenu i odaberi prijevod:",
        "options": [
          "Sutra idem u školu",
          "Jučer sam kupio novu torbu",
          "Svaki dan pijem kavu",
          "Vikendom gledam filmove"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m07-4",
        "type": "sentence_build",
        "question": "Složi rečenicu: 'Sada idem kući'",
        "blocks": [
          "지금",
          "집에",
          "가요"
        ],
        "correctOrder": [
          "지금",
          "집에",
          "가요"
        ]
      },
      {
        "id": "q-m07-5",
        "type": "multiple_choice",
        "question": "Koji je točan oblik sadašnjeg vremena za '보다' (gledati)?",
        "options": [
          "보어요",
          "봐요",
          "보해요",
          "바요"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "ko-a1-m08",
    "code": "M_08",
    "order": 8,
    "title": "Ključna A1 gramatika (Čestice, pitanja i negacija)",
    "description": "Red riječi SOV, čestice teme/subjekta/objekta/lokacije, upitne riječi i negacija.",
    "introHr": "Korejska rečenica uvijek završava glagolom ili pridjevom (Subjekt – Objekt – Glagol). Ulogu svake imenice u rečenici određuju kratke čestice koje se lijepe na njezin kraj (bez razmaka).",
    "items": [
      {
        "id": "m08-1",
        "korean": "은 / 는",
        "romanization": "eun / neun",
        "pronunciationHr": "un / nun",
        "translationHr": "Čestica teme ('što se tiče...')",
        "exampleKorean": "저는 학생이에요.",
        "exampleHr": "Ja sam student.",
        "note": "은 nakon suglasnika (학생은), 는 nakon samoglasnika (저는)."
      },
      {
        "id": "m08-2",
        "korean": "이 / 가",
        "romanization": "i / ga",
        "pronunciationHr": "i / ka",
        "translationHr": "Čestica subjekta (tko/što)",
        "exampleKorean": "날씨가 좋아요.",
        "exampleHr": "Vrijeme je lijepo.",
        "note": "이 nakon suglasnika (책이), 가 nakon samoglasnika (날씨가)."
      },
      {
        "id": "m08-3",
        "korean": "을 / 를",
        "romanization": "eul / reul",
        "pronunciationHr": "ul / rul",
        "translationHr": "Čestica objekta (koga/što)",
        "exampleKorean": "저는 한국어를 배워요.",
        "exampleHr": "Ja učim korejski.",
        "note": "을 nakon suglasnika (밥을), 를 nakon samoglasnika (커피를)."
      },
      {
        "id": "m08-4",
        "korean": "에",
        "romanization": "e",
        "pronunciationHr": "e",
        "translationHr": "U / Na / Prema (odredište, vrijeme, statična lokacija)",
        "exampleKorean": "학교에 가요. / 일곱 시에 일어나요.",
        "exampleHr": "Idem u školu. / Budim se u 7 sati.",
        "note": "Koristi se uz glagole kretanja (가다, 오다), postojanja (있다) i za vrijeme."
      },
      {
        "id": "m08-5",
        "korean": "에서",
        "romanization": "eseo",
        "pronunciationHr": "eso",
        "translationHr": "U / Na (mjesto radnje) ili 'Iz'",
        "exampleKorean": "카페에서 커피를 마셔요.",
        "exampleHr": "Pijem kavu u kafiću.",
        "note": "Razlika: 집에 있어요 (statično: kod kuće sam) vs 집에서 공부해요 (radnja: učim kod kuće)."
      },
      {
        "id": "m08-6",
        "korean": "하고 / 와 / 과",
        "romanization": "hago / wa / gwa",
        "pronunciationHr": "hago / va / kva",
        "translationHr": "I / S (povezivanje imenica)",
        "exampleKorean": "친구하고 같이 영화를 봐요.",
        "exampleHr": "Gledam film zajedno s prijateljem.",
        "note": "하고 je najčešći u govoru i ne ovisi o tome završava li riječ na suglasnik ili samoglasnik."
      },
      {
        "id": "m08-7",
        "korean": "뭐 / 어디 / 언제",
        "romanization": "mwo / eodi / eonje",
        "pronunciationHr": "mvo / odi / ondže",
        "translationHr": "Što / Gdje / Kada",
        "exampleKorean": "어디에 가요?",
        "exampleHr": "Kamo ideš?",
        "note": "U korejskom upitna rečenica ima isti red riječi kao izjavna, samo se intonacija podigne na kraju."
      },
      {
        "id": "m08-8",
        "korean": "누구 / 왜 / 어떻게",
        "romanization": "nugu / wae / eotteoke",
        "pronunciationHr": "nugu / ve / otokhe",
        "translationHr": "Tko / Zašto / Kako",
        "exampleKorean": "이 사람은 누구예요?",
        "exampleHr": "Tko je ova osoba?",
        "note": "누구 + 가 (subjekt) skraćuje se u 누가."
      },
      {
        "id": "m08-9",
        "korean": "안 + glagol/pridjev",
        "romanization": "an",
        "pronunciationHr": "an",
        "translationHr": "Ne (negacija radnje ili stanja)",
        "exampleKorean": "저는 고기를 안 먹어요.",
        "exampleHr": "Ja ne jedem meso.",
        "note": "Kod 하다 glagola, 안 ide ispred 하다: 공부 안 해요 (Ne učim)."
      },
      {
        "id": "m08-10",
        "korean": "이/가 아니에요",
        "romanization": "i/ga anieyo",
        "pronunciationHr": "i/ka anijejo",
        "translationHr": "Nije / Nisam (negacija imenice)",
        "exampleKorean": "저는 학생이 아니에요.",
        "exampleHr": "Ja nisam student.",
        "note": "Negacija od 이에요/예요 (biti)."
      }
    ],
    "quiz": [
      {
        "id": "q-m08-1",
        "type": "multiple_choice",
        "question": "Koju česticu koristiš za mjesto gdje se odvija neka AKTIVNOST (npr. 'Pijem kavu u kafiću')?",
        "options": [
          "에",
          "에서",
          "을/를",
          "은/는"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m08-2",
        "type": "multiple_choice",
        "question": "Kako kažeš 'Ja ne jedem meso'?",
        "options": [
          "저는 고기를 먹어요 안",
          "저는 고기를 안 먹어요",
          "저는 고기가 아니에요",
          "안 저는 고기를 먹어요"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m08-3",
        "type": "listening",
        "audioText": "어디에 가요?",
        "question": "Što znači pitanje koje si čuo/čula?",
        "options": [
          "Što jedeš?",
          "Kamo ideš?",
          "Kada dolaziš?",
          "Tko je ovo?"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-m08-4",
        "type": "sentence_build",
        "question": "Složi rečenicu: 'Pijem kavu u kafiću'",
        "blocks": [
          "카페에서",
          "커피를",
          "마셔요"
        ],
        "correctOrder": [
          "카페에서",
          "커피를",
          "마셔요"
        ]
      },
      {
        "id": "q-m08-5",
        "type": "multiple_choice",
        "question": "Što znači rečenica '저는 학생이 아니에요'?",
        "options": [
          "Ja sam student",
          "Ja nisam student",
          "On je moj prijatelj",
          "Idem u školu"
        ],
        "correctIndex": 1
      }
    ]
  }
];
  global.KorakData = global.KorakData || {};
  global.KorakData.koreanA1Parts = global.KorakData.koreanA1Parts || [];
  global.KorakData.koreanA1Parts.push(...PART_2_MODULES);
})(window);
