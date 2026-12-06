(function (global) {
  'use strict';
  global.KorakData = global.KorakData || {};
  global.KorakData.dialogues = global.KorakData.dialogues || {};
  global.KorakData.dialogues['ko-dialogues'] = [
  {
    "id": "dlg-a1-1",
    "code": "DLG_01",
    "level": "A1",
    "title": "Upoznavanje",
    "settingHr": "Prvi susret i pristojno predstavljanje u Seulu.",
    "speakers": {
      "SPK_A": "Suji (수지)",
      "SPK_B": "Tomislav (토미슬라브)"
    },
    "lines": [
      {
        "id": "dlg-a1-1-l1",
        "speaker": "SPK_A",
        "korean": "안녕하세요! 저는 수지예요. 이름이 뭐예요?",
        "romanization": "Annyeonghaseyo! Jeoneun Sujiyeyo. Ireumi mwoyeyo?",
        "translationHr": "Dobar dan! Ja sam Suji. Kako se zovete?"
      },
      {
        "id": "dlg-a1-1-l2",
        "speaker": "SPK_B",
        "korean": "안녕하세요, 저는 토미슬라브입니다. 만나서 반갑습니다.",
        "romanization": "Annyeonghaseyo, jeoneun Tomiseullabeuimnida. Mannaseo bangapseumnida.",
        "translationHr": "Dobar dan, ja sam Tomislav. Drago mi je što smo se upoznali."
      },
      {
        "id": "dlg-a1-1-l3",
        "speaker": "SPK_A",
        "korean": "반갑습니다! 어느 나라 사람이에요?",
        "romanization": "Bangapseumnida! Eoneu nara saramieyo?",
        "translationHr": "Drago mi je! Iz koje ste države?"
      },
      {
        "id": "dlg-a1-1-l4",
        "speaker": "SPK_B",
        "korean": "저는 크로아티아 사람이에요. 지금 한국어를 배워요.",
        "romanization": "Jeoneun Keuroatia saramieyo. Jigeum hangugeoreul baewoyo.",
        "translationHr": "Ja sam iz Hrvatske. Sada učim korejski jezik."
      },
      {
        "id": "dlg-a1-1-l5",
        "speaker": "SPK_A",
        "korean": "와, 크로아티아! 한국어를 아주 잘해요!",
        "romanization": "Wa, Keuroatia! Hangugeoreul aju jalhaeyo!",
        "translationHr": "Vau, Hrvatska! Jako dobro govorite korejski!"
      },
      {
        "id": "dlg-a1-1-l6",
        "speaker": "SPK_B",
        "korean": "아니에요, 감사합니다!",
        "romanization": "Anieyo, gamsahamnida!",
        "translationHr": "Ma ne (skromno), hvala vam!"
      }
    ],
    "questions": [
      {
        "id": "dq-a1-1-1",
        "question": "Iz koje države dolazi govornik SPK_B?",
        "options": [
          "Iz Japana",
          "Iz Hrvatske",
          "Iz Koreje",
          "Iz Njemačke"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-a1-1-2",
        "question": "Što SPK_B trenutno uči?",
        "options": [
          "Engleski jezik",
          "Korejski jezik",
          "Kuhanje",
          "Povijest"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "dlg-a1-2",
    "code": "DLG_02",
    "level": "A1",
    "title": "U kafiću",
    "settingHr": "Naručivanje kave za van i plaćanje karticom u lokalnom kafiću.",
    "speakers": {
      "SPK_A": "Konobarica (직원)",
      "SPK_B": "Gost (손님)"
    },
    "lines": [
      {
        "id": "dlg-a1-2-l1",
        "speaker": "SPK_A",
        "korean": "어서 오세요! 무엇을 드릴까요?",
        "romanization": "Eoseo oseyo! Mueoseul deurilkkayo?",
        "translationHr": "Dobro došli! Što vam mogu poslužiti?"
      },
      {
        "id": "dlg-a1-2-l2",
        "speaker": "SPK_B",
        "korean": "아이스 아메리카노 한 잔 주세요.",
        "romanization": "Aiseu amerikano han jan juseyo.",
        "translationHr": "Molim jedan ledeni americano."
      },
      {
        "id": "dlg-a1-2-l3",
        "speaker": "SPK_A",
        "korean": "여기서 드세요, 아니면 포장해 드릴까요?",
        "romanization": "Yeogiseo deuseyo, animyeon pojanghae deurilkkayo?",
        "translationHr": "Pijete li ovdje ili želite za van?"
      },
      {
        "id": "dlg-a1-2-l4",
        "speaker": "SPK_B",
        "korean": "포장해 주세요. 얼마예요?",
        "romanization": "Pojanghae juseyo. Eolmayeyo?",
        "translationHr": "Molim za van. Koliko košta?"
      },
      {
        "id": "dlg-a1-2-l5",
        "speaker": "SPK_A",
        "korean": "사천오백 원입니다.",
        "romanization": "Sacheonobaek wonimnida.",
        "translationHr": "4.500 wona."
      },
      {
        "id": "dlg-a1-2-l6",
        "speaker": "SPK_B",
        "korean": "네, 카드로 계산할게요. 감사합니다!",
        "romanization": "Ne, kadeuro gyesanhalgeyo. Gamsahamnida!",
        "translationHr": "Da, platit ću karticom. Hvala!"
      }
    ],
    "questions": [
      {
        "id": "dq-a1-2-1",
        "question": "Kako gost želi naručiti kavu?",
        "options": [
          "Pit će je u kafiću",
          "Želi je za van (포장)",
          "Želi dvije šalice čaja",
          "Odustaje od narudžbe"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-a1-2-2",
        "question": "Koliko košta naručena kava?",
        "options": [
          "3.500 wona",
          "4.000 wona",
          "4.500 wona",
          "5.000 wona"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "dlg-a1-3",
    "code": "DLG_03",
    "level": "A1",
    "title": "U restoranu",
    "settingHr": "Naručivanje tradicionalnog korejskog obroka i provjera ljutine.",
    "speakers": {
      "SPK_A": "Konobarica (직원)",
      "SPK_B": "Gost (손님)"
    },
    "lines": [
      {
        "id": "dlg-a1-3-l1",
        "speaker": "SPK_B",
        "korean": "여기요! 메뉴판 좀 주세요.",
        "romanization": "Yeogiyo! Menyupan jom juseyo.",
        "translationHr": "Oprostite! Molim vas jelovnik."
      },
      {
        "id": "dlg-a1-3-l2",
        "speaker": "SPK_A",
        "korean": "네, 여기 있습니다. 무엇을 주문하시겠어요?",
        "romanization": "Ne, yeogi itseumnida. Mueoseul jumunhasigesseoyo?",
        "translationHr": "Da, izvolite. Što biste željeli naručiti?"
      },
      {
        "id": "dlg-a1-3-l3",
        "speaker": "SPK_B",
        "korean": "비빔밥은 매워요?",
        "romanization": "Bibimbabeun maewoyo?",
        "translationHr": "Je li bibimbap ljut?"
      },
      {
        "id": "dlg-a1-3-l4",
        "speaker": "SPK_A",
        "korean": "아니요, 조금 매워요. 안 맵게 해 드릴 수 있어요.",
        "romanization": "Aniyo, jogeum maewoyo. An maepge hae deuril su isseoyo.",
        "translationHr": "Ne baš, samo malo ljut. Možemo ga pripremiti da ne bude ljut."
      },
      {
        "id": "dlg-a1-3-l5",
        "speaker": "SPK_B",
        "korean": "좋아요! 비빔밥 하나하고 물 주세요.",
        "romanization": "Joayo! Bibimbap hanahago mul juseyo.",
        "translationHr": "Super! Molim jedan bibimbap i vodu."
      },
      {
        "id": "dlg-a1-3-l6",
        "speaker": "SPK_A",
        "korean": "네, 잠시만 기다려 주세요.",
        "romanization": "Ne, jamsiman gidaryeo juseyo.",
        "translationHr": "U redu, pričekajte samo trenutak."
      }
    ],
    "questions": [
      {
        "id": "dq-a1-3-1",
        "question": "Što gost prvo traži kad dozove konobaricu?",
        "options": [
          "Račun",
          "Jelovnik (메뉴판)",
          "Kimchi",
          "Karticu"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-a1-3-2",
        "question": "Što je gost na kraju naručio?",
        "options": [
          "Bulgogi i kavu",
          "Jedan bibimbap i vodu",
          "Dva ramena",
          "Samo vodu"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "dlg-a1-4",
    "code": "DLG_04",
    "level": "A1",
    "title": "U trgovini",
    "settingHr": "Kupovina voća na tržnici i provjera cijene.",
    "speakers": {
      "SPK_A": "Prodavačica (점원)",
      "SPK_B": "Kupac (손님)"
    },
    "lines": [
      {
        "id": "dlg-a1-4-l1",
        "speaker": "SPK_B",
        "korean": "실례합니다. 이 사과 얼마예요?",
        "romanization": "Sillyehamnida. I sagwa eolmayeyo?",
        "translationHr": "Oprostite. Koliko koštaju ove jabuke?"
      },
      {
        "id": "dlg-a1-4-l2",
        "speaker": "SPK_A",
        "korean": "한 개에 이천 원이에요. 아주 달고 맛있어요.",
        "romanization": "Han gaee icheon wonieyo. Aju dalgo masisseoyo.",
        "translationHr": "Jedan komad je 2.000 wona. Jako su slatke i ukusne."
      },
      {
        "id": "dlg-a1-4-l3",
        "speaker": "SPK_B",
        "korean": "그럼 사과 세 개 주세요.",
        "romanization": "Geureom sagwa se gae juseyo.",
        "translationHr": "Onda molim tri jabuke."
      },
      {
        "id": "dlg-a1-4-l4",
        "speaker": "SPK_A",
        "korean": "네, 모두 육천 원입니다.",
        "romanization": "Ne, modu yukcheon wonimnida.",
        "translationHr": "U redu, ukupno je 6.000 wona."
      },
      {
        "id": "dlg-a1-4-l5",
        "speaker": "SPK_B",
        "korean": "여기 있습니다. 안녕히 계세요!",
        "romanization": "Yeogi itseumnida. Annyeonghi gyeseyo!",
        "translationHr": "Izvolite. Doviđenja!"
      },
      {
        "id": "dlg-a1-4-l6",
        "speaker": "SPK_A",
        "korean": "감사합니다! 안녕히 가세요!",
        "romanization": "Gamsahamnida! Annyeonghi gaseyo!",
        "translationHr": "Hvala vam! Sretan put / Doviđenja!"
      }
    ],
    "questions": [
      {
        "id": "dq-a1-4-1",
        "question": "Koliko jabuka je kupio kupac?",
        "options": [
          "Jednu jabuku",
          "Dvije jabuke",
          "Tri jabuke",
          "Četiri jabuke"
        ],
        "correctIndex": 2
      },
      {
        "id": "dq-a1-4-2",
        "question": "Zašto kupac na kraju kaže '안녕히 계세요'?",
        "options": [
          "Zato što on odlazi, a prodavačica ostaje u trgovini",
          "Zato što prodavačica odlazi",
          "Zato što traži popust",
          "Zato što želi platiti karticom"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "dlg-a2-1",
    "code": "DLG_05",
    "level": "A2",
    "title": "Traženje puta do metroa",
    "settingHr": "Pitanje prolaznika za smjer i udaljenost do najbliže stanice metroa.",
    "speakers": {
      "SPK_A": "Prolaznica (행인)",
      "SPK_B": "Putnik (여행객)"
    },
    "lines": [
      {
        "id": "dlg-a2-1-l1",
        "speaker": "SPK_B",
        "korean": "실례합니다, 이 근처에 지하철역이 어디에 있어요?",
        "romanization": "Sillyehamnida, i geuncheoe jihacheollyeogi eodie isseoyo?",
        "translationHr": "Oprostite, gdje se ovdje u blizini nalazi stanica metroa?"
      },
      {
        "id": "dlg-a2-1-l2",
        "speaker": "SPK_A",
        "korean": "여기서 똑바로 가세요. 그리고 큰 은행 옆에서 오른쪽으로 가세요.",
        "romanization": "Yeogiseo ttokbaro gaseyo. Geurigo keun eunhaeng yeopeseo oreunjjogeuro gaseyo.",
        "translationHr": "Idite ravno odavde. Zatim kod velike banke skrenite udesno."
      },
      {
        "id": "dlg-a2-1-l3",
        "speaker": "SPK_B",
        "korean": "여기서 지하철역까지 걸어서 얼마나 걸려요?",
        "romanization": "Yeogiseo jihacheollyeokkkaji georeoseo eolmana geollyeoyo?",
        "translationHr": "Koliko traje pješice odavde do stanice metroa?"
      },
      {
        "id": "dlg-a2-1-l4",
        "speaker": "SPK_A",
        "korean": "아주 가까워요. 걸어서 오 분쯤 걸려요.",
        "romanization": "Aju gakkawoyo. Georeoseo o bunjjeum geollyeoyo.",
        "translationHr": "Jako je blizu. Pješice traje otprilike pet minuta."
      },
      {
        "id": "dlg-a2-1-l5",
        "speaker": "SPK_B",
        "korean": "아, 삼 번 출구로 들어가면 돼요?",
        "romanization": "A, sam beon chulguro deureogamyeon dwaeyo?",
        "translationHr": "Aha, trebam li ući na ulaz/izlaz broj 3?"
      },
      {
        "id": "dlg-a2-1-l6",
        "speaker": "SPK_A",
        "korean": "네, 맞아요! 조심해서 가세요.",
        "romanization": "Ne, majayo! Josimhaeseo gaseyo.",
        "translationHr": "Da, točno! Sretno na putu."
      }
    ],
    "questions": [
      {
        "id": "dq-a2-1-1",
        "question": "U kojem smjeru putnik treba skrenuti pored velike banke?",
        "options": [
          "Ulijevo",
          "Udesno (오른쪽으로)",
          "Natrag",
          "Preko mosta"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-a2-1-2",
        "question": "Koliko otprilike traje pješice do stanice metroa?",
        "options": [
          "Oko 5 minuta",
          "Oko 15 minuta",
          "Oko 30 minuta",
          "1 sat"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "dlg-a2-2",
    "code": "DLG_06",
    "level": "A2",
    "title": "Dogovor za vikend",
    "settingHr": "Dvoje prijatelja dogovara plan za subotu (buduće vrijeme, želje i obećanje).",
    "speakers": {
      "SPK_A": "Mina (미나)",
      "SPK_B": "Junho (준호)"
    },
    "lines": [
      {
        "id": "dlg-a2-2-l1",
        "speaker": "SPK_A",
        "korean": "준호 씨, 이번 주말에 뭐 할 거예요?",
        "romanization": "Junho ssi, ibeon jumare mwo hal geoyeyo?",
        "translationHr": "Junho, što ćeš raditi ovaj vikend?"
      },
      {
        "id": "dlg-a2-2-l2",
        "speaker": "SPK_B",
        "korean": "토요일에는 쉬고 싶어요. 하지만 일요일에는 시간이 있어요.",
        "romanization": "Toyoireneun swigo sipeoyo. Hajiman iryoireneun sigani isseoyo.",
        "translationHr": "U subotu se želim odmoriti. Ali u nedjelju imam vremena."
      },
      {
        "id": "dlg-a2-2-l3",
        "speaker": "SPK_A",
        "korean": "그럼 일요일에 같이 한국 영화를 볼까요?",
        "romanization": "Geureom iryoire gachi hanguk yeonghwareul bolkkayo?",
        "translationHr": "Hoćemo li onda u nedjelju zajedno pogledati korejski film?"
      },
      {
        "id": "dlg-a2-2-l4",
        "speaker": "SPK_B",
        "korean": "좋아요! 영화 보고 맛있는 불고기도 먹어요.",
        "romanization": "Joayo! Yeonghwa bogo masinneun bulgogido meogeoyo.",
        "translationHr": "Odlično! Pogledajmo film i pojedimo i ukusan bulgogi."
      },
      {
        "id": "dlg-a2-2-l5",
        "speaker": "SPK_A",
        "korean": "네! 제가 영화 표를 미리 예약할게요.",
        "romanization": "Ne! Jega yeonghwa pyoreul miri yeyakhalgeyo.",
        "translationHr": "Da! Ja ću unaprijed rezervirati karte za kino."
      },
      {
        "id": "dlg-a2-2-l6",
        "speaker": "SPK_B",
        "korean": "고마워요! 일요일 두 시에 역 앞에서 만나요.",
        "romanization": "Gomawoyo! Iryoil du sie yeok apeseo mannayo.",
        "translationHr": "Hvala! Nađimo se u nedjelju u 2 sata ispred stanice."
      }
    ],
    "questions": [
      {
        "id": "dq-a2-2-1",
        "question": "Zašto se prijatelji nalaze u nedjelju, a ne u subotu?",
        "options": [
          "Junho u subotu radi",
          "Junho se u subotu želi odmoriti",
          "Kino je zatvoreno u subotu",
          "Mina putuje u subotu"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-a2-2-2",
        "question": "Što je Mina (SPK_A) obećala napraviti unaprijed?",
        "options": [
          "Rezervirati karte za film",
          "Skuhati bulgogi",
          "Kupiti kavu",
          "Doći autom po Junha"
        ],
        "correctIndex": 0
      }
    ]
  },
  {
    "id": "dlg-b1-1",
    "code": "DLG_07",
    "level": "B1",
    "title": "여행 계획 (Planiranje putovanja i dogovor)",
    "settingHr": "Dogovor dvoje prijatelja oko putovanja u Busan (-기로 하다, -아/어 두다).",
    "speakers": {
      "SPK_A": "지은 (Jieun)",
      "SPK_B": "민수 (Minsu)"
    },
    "lines": [
      {
        "id": "dlg-b1-1-l1",
        "speaker": "SPK_A",
        "korean": "민수 씨, 다음 주 연휴에 부산에 가기로 했잖아요. 기차표는 예매했어요?",
        "romanization": "Minsu ssi, daeum ju yeonhyue Busane gagiro haetjanayo. Gichapyoneun yemaehaesseoyo?",
        "translationHr": "Minsu, dogovorili smo se da sljedeći tjedan za praznike idemo u Busan. Jesi li rezervirao karte za vlak?"
      },
      {
        "id": "dlg-b1-1-l2",
        "speaker": "SPK_B",
        "korean": "네, 표가 빨리 매진될 것 같아서 미리 예약해 두었어요.",
        "romanization": "Ne, pyoga ppalli maejindoel geot gataseo miri yeyakhae dueosseoyo.",
        "translationHr": "Da, činilo se da će se karte brzo rasprodati pa sam ih unaprijed rezervirao."
      },
      {
        "id": "dlg-b1-1-l3",
        "speaker": "SPK_A",
        "korean": "정말 잘했어요! 숙소도 바다 근처로 정했어요?",
        "romanization": "Jeongmal jalhaesseoyo! Suksodo bada geuncheoro jeonghaesseoyo?",
        "translationHr": "Stvarno si dobro napravio! Jesi li i smještaj odabrao blizu mora?"
      },
      {
        "id": "dlg-b1-1-l4",
        "speaker": "SPK_B",
        "korean": "네, 아침에 바다가 잘 보이는 호텔로 예약해 놓았어요.",
        "romanization": "Ne, achime badaga jal boineun hotello yeyakhae noasseoyo.",
        "translationHr": "Da, rezervirao sam hotel iz kojeg se ujutro dobro vidi more."
      },
      {
        "id": "dlg-b1-1-l5",
        "speaker": "SPK_A",
        "korean": "와, 벌써 기대돼요! 도착하자마자 맛있는 회부터 먹으러 가요.",
        "romanization": "Wa, beolsseo gidaedwaeyo! Dochakhajamaja masinneun hoebuteo meogeureo gayo.",
        "translationHr": "Vau, već se veselim! Čim stignemo, idemo prvo jesti ukusnu svježu ribu."
      },
      {
        "id": "dlg-b1-1-l6",
        "speaker": "SPK_B",
        "korean": "좋아요! 제가 유명한 식당 목록도 미리 찾아 둘게요.",
        "romanization": "Joayo! Jega yumyeonghan sikdang mongnokdo miri chaja dulgeyo.",
        "translationHr": "Sjajno! Unaprijed ću pronaći i popis poznatih restorana."
      }
    ],
    "questions": [
      {
        "id": "dq-b1-1-1",
        "question": "Zašto je Minsu unaprijed rezervirao karte za vlak?",
        "options": [
          "Jer su bile besplatne",
          "Jer se činilo da će se karte brzo rasprodati",
          "Jer je htio putovati avionom",
          "Jer mu je prijatelj poklonio karte"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-b1-1-2",
        "question": "Kakav hotel je Minsu rezervirao?",
        "options": [
          "U samom centru bez prozora",
          "Hotel blizu planina",
          "Hotel iz kojeg se ujutro dobro vidi more",
          "Nije još rezervirao hotel"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "dlg-b1-2",
    "code": "DLG_08",
    "level": "B1",
    "title": "친구 소식 (Prepričavanje vijesti o prijatelju)",
    "settingHr": "Razgovor o novostima zajedničkog prijatelja (indirektni govor -대요 / -래요).",
    "speakers": {
      "SPK_A": "수진 (Sujin)",
      "SPK_B": "현우 (Hyunwoo)"
    },
    "lines": [
      {
        "id": "dlg-b1-2-l1",
        "speaker": "SPK_A",
        "korean": "현우 씨, 어제 태호 씨한테 연락이 왔는데 다음 달에 독일로 이사한대요.",
        "romanization": "Hyeonu ssi, eoje Taeho ssihante yeollagi wanneunde daeum dare Dogillo isahandaeyo.",
        "translationHr": "Hyunwoo, jučer mi se javio Taeho i kaže da se sljedeći mjesec seli u Njemačku."
      },
      {
        "id": "dlg-b1-2-l2",
        "speaker": "SPK_B",
        "korean": "정말요? 회사 때문에 가는 거래요, 아니면 공부하러 가는 거래요?",
        "romanization": "Jeongmallyo? Hoesa ttaemune ganeun georaeyo, animyeon gongbuhareo ganeun georaeyo?",
        "translationHr": "Stvarno? Kaže li da ide zbog posla ili da ide studirati?"
      },
      {
        "id": "dlg-b1-2-l3",
        "speaker": "SPK_A",
        "korean": "뮌헨에 있는 회사에 합격해서 거기서 일하게 됐대요.",
        "romanization": "Mwinhene inneun hoesae hapgyeokhaeseo geogiseo ilhage dwaetdaeyo.",
        "translationHr": "Kaže da je dobio posao u tvrtki u Münchenu pa će tamo raditi."
      },
      {
        "id": "dlg-b1-2-l4",
        "speaker": "SPK_B",
        "korean": "우와, 정말 축하할 일이네요! 떠나기 전에 다 같이 만나자고 했어요?",
        "romanization": "Uwa, jeongmal chukhahal irineyo! Tteonagi jeone da gachi mannajago haesseoyo?",
        "translationHr": "Vau, to je stvarno za čestitati! Je li predložio da se svi zajedno nađemo prije odlaska?"
      },
      {
        "id": "dlg-b1-2-l5",
        "speaker": "SPK_A",
        "korean": "네, 이번 토요일 저녁에 시간 되면 꼭 나오래요.",
        "romanization": "Ne, ibeon toyoil jeonyeoge sigan doemyeon kkok naoraeyo.",
        "translationHr": "Da, rekao je da obavezno dođemo ovu subotu navečer ako imamo vremena."
      },
      {
        "id": "dlg-b1-2-l6",
        "speaker": "SPK_B",
        "korean": "알겠어요. 저도 꼭 갈 거라고 전해 주세요!",
        "romanization": "Algesseoyo. Jeodo kkok gal georago jeonhae juseyo!",
        "translationHr": "Razumijem. Prenesi mu da ću i ja sigurno doći!"
      }
    ],
    "questions": [
      {
        "id": "dq-b1-2-1",
        "question": "Zašto se Taeho seli u Njemačku (München)?",
        "options": [
          "Na godišnji odmor",
          "Jer je dobio posao u tamošnjoj tvrtki",
          "Jer studira glazbu",
          "Jer mu tamo žive roditelji"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-b1-2-2",
        "question": "Kada se prijatelji trebaju naći prije Taehovog odlaska?",
        "options": [
          "U petak ujutro",
          "Ovu subotu navečer",
          "Sljedeći mjesec",
          "Nisu se dogovorili"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "dlg-b1-3",
    "code": "DLG_09",
    "level": "B1",
    "title": "지각한 이유 (Kašnjenje i opravdanje)",
    "settingHr": "Kašnjenje na dogovor (-느라고, -는 바람에, -(으)ㄹ 뻔했다).",
    "speakers": {
      "SPK_A": "유나 (Yuna)",
      "SPK_B": "준호 (Junho)"
    },
    "lines": [
      {
        "id": "dlg-b1-3-l1",
        "speaker": "SPK_B",
        "korean": "유나 씨, 정말 미안해요! 많이 기다렸죠?",
        "romanization": "Yuna ssi, jeongmal mianhaeyo! Mani gidaryeotjyo?",
        "translationHr": "Yuna, stvarno mi je žao! Dugo si čekala, zar ne?"
      },
      {
        "id": "dlg-b1-3-l2",
        "speaker": "SPK_A",
        "korean": "괜찮아요, 저도 방금 왔어요. 무슨 일 있었어요?",
        "romanization": "Gwaenchanayo, jeodo banggeum wasseoyo. Museun il isseosseoyo?",
        "translationHr": "U redu je, i ja sam tek stigla. Je li se nešto dogodilo?"
      },
      {
        "id": "dlg-b1-3-l3",
        "speaker": "SPK_B",
        "korean": "어젯밤에 발표 자료를 준비하느라고 너무 늦게 잤어요.",
        "romanization": "Eojetbame balpyo jaryoreul junbihaneurago neomu neutge jasseoyo.",
        "translationHr": "Sinoć sam pripremao materijale za prezentaciju pa sam prekasno legao spavati."
      },
      {
        "id": "dlg-b1-3-l4",
        "speaker": "SPK_A",
        "korean": "아이고, 그래서 아침에 늦잠을 잤군요?",
        "romanization": "Aigo, geuraeseo achime neutjameul jatgunyo?",
        "translationHr": "Joj, zato si jutros prespavao?"
      },
      {
        "id": "dlg-b1-3-l5",
        "speaker": "SPK_B",
        "korean": "네, 거기다가 갑자기 비가 오는 바람에 길까지 막혀서 지각할 뻔했어요.",
        "romanization": "Ne, geogidaga gapjagi biga oneun barame gilkkaji makhyeoseo jigakhal ppeonhaesseoyo.",
        "translationHr": "Da, a uz to je iznenada pala kiša pa je nastala i gužva u prometu i zamalo sam debelo zakasnio."
      },
      {
        "id": "dlg-b1-3-l6",
        "speaker": "SPK_A",
        "korean": "피곤할 텐데 빨리 들어가서 따뜻한 커피부터 마셔요!",
        "romanization": "Pigonhal tende ppalli deureogaseo ttatteutan keopibuteo masyeoyo!",
        "translationHr": "Sigurno si umoran, uđimo brzo i popijmo prvo toplu kavu!"
      }
    ],
    "questions": [
      {
        "id": "dq-b1-3-1",
        "question": "Zašto je Junho sinoć prekasno legao spavati?",
        "options": [
          "Gledao je film",
          "Pripremao je materijale za prezentaciju",
          "Bio je na zabavi",
          "Učio je njemački"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-b1-3-2",
        "question": "Što je dodatno uzrokovalo gužvu u prometu?",
        "options": [
          "Snijeg",
          "Iznenadna kiša",
          "Radovi na cesti",
          "Kvar autobusa"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "dlg-b1-4",
    "code": "DLG_10",
    "level": "B1",
    "title": "도시 vs 시골 (Usporedba života u gradu i prirodi)",
    "settingHr": "Rasprava o prednostima i manama grada i sela (-기는 하지만, -는 반면에).",
    "speakers": {
      "SPK_A": "지민 (Jimin)",
      "SPK_B": "도윤 (Doyun)"
    },
    "lines": [
      {
        "id": "dlg-b1-4-l1",
        "speaker": "SPK_A",
        "korean": "도윤 씨는 도시에서 사는 게 좋아요, 아니면 시골에서 사는 게 좋아요?",
        "romanization": "Doyun ssineun dosieseo saneun ge joayo, animyeon sigoreseo saneun ge joayo?",
        "translationHr": "Doyun, voliš li više živjeti u gradu ili na selu?"
      },
      {
        "id": "dlg-b1-4-l2",
        "speaker": "SPK_B",
        "korean": "도시는 교통이 편리하기는 하지만 사람이 너무 많고 시끄러워요.",
        "romanization": "Dosineun gyotongi pyeollihaginen hajiman sarami neomu manko sikkeureowoyo.",
        "translationHr": "Grad doduše ima praktičan prijevoz, ali ima previše ljudi i bučan je."
      },
      {
        "id": "dlg-b1-4-l3",
        "speaker": "SPK_A",
        "korean": "맞아요. 반면에 시골은 공기가 맑고 조용해서 살기 좋은 편이에요.",
        "romanization": "Majayo. Banmyeone sigoreun gonggiga malkko joyonghaeseo salgi joeun pyeonieyo.",
        "translationHr": "Slažem se. S druge strane, na selu je zrak čist i tiho je pa je prilično ugodno za život."
      },
      {
        "id": "dlg-b1-4-l4",
        "speaker": "SPK_B",
        "korean": "그런데 시골은 병원이나 큰 마트가 멀어서 조금 불편할 때도 있어요.",
        "romanization": "Geureonde sigoreun byeongwonina keun mateuga meoreoseo jogeum bulpyeonhal ttaedo isseoyo.",
        "translationHr": "Ali na selu su bolnica ili veliki supermarket daleko pa ponekad zna biti malo nezgodno."
      },
      {
        "id": "dlg-b1-4-l5",
        "speaker": "SPK_A",
        "korean": "그래서 저는 평일에는 도시에서 일하고 주말마다 시골에 가곤 해요.",
        "romanization": "Geuraeseo jeoneun pyeongireneun dosieseo ilhago jumalmada sigore gagon haeyo.",
        "translationHr": "Zato ja radnim danima radim u gradu, a svaki vikend obično idem na selo."
      },
      {
        "id": "dlg-b1-4-l6",
        "speaker": "SPK_B",
        "korean": "와, 두 곳의 장점을 다 누리는 셈이네요! 정말 좋은 방법이에요.",
        "romanization": "Wa, du goseui jangjeomeul da nurineun semineyo! Jeongmal joeun bangbeobieyo.",
        "translationHr": "Vau, onda praktički uživaš u prednostima oba mjesta! Stvarno odličan način."
      }
    ],
    "questions": [
      {
        "id": "dq-b1-4-1",
        "question": "Što Doyun navodi kao manu života na selu?",
        "options": [
          "Zrak nije čist",
          "Bolnica i veliki supermarket su daleko",
          "Previše je bučno",
          "Stanarine su previsoke"
        ],
        "correctIndex": 1
      },
      {
        "id": "dq-b1-4-2",
        "question": "Kako je Jimin spojila život u gradu i na selu?",
        "options": [
          "Radi od kuće na selu",
          "Radnim danima radi u gradu, a vikendom obično ide na selo",
          "Živi samo u gradu",
          "Preselila se na otok Jeju"
        ],
        "correctIndex": 1
      }
    ]
  }
];
})(window);
