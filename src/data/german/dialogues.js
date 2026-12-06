(function (global) {
  'use strict';
  global.KorakData = global.KorakData || {};
  global.KorakData.dialogues = global.KorakData.dialogues || {};
  global.KorakData.dialogues['de-dialogues'] = [
  {
    "id": "de-dlg-01",
    "code": "DE_DLG_01",
    "level": "A1",
    "title": "Kennenlernen (Upoznavanje i odakle si)",
    "titleDe": "Kennenlernen",
    "titleHr": "Upoznavanje i odakle si",
    "settingHr": "Prvi susret i upoznavanje (München).",
    "speakers": {
      "SPK_A": "Anna",
      "SPK_B": "Tomislav"
    },
    "lines": [
      {
        "id": "de-dlg-01-l1",
        "speaker": "SPK_A",
        "german": "Hallo! Ich bin Anna. Wie heißt du?",
        "translationHr": "Bok! Ja sam Anna. Kako se zoveš?"
      },
      {
        "id": "de-dlg-01-l2",
        "speaker": "SPK_B",
        "german": "Hallo Anna, ich heiße Tomislav. Freut mich!",
        "translationHr": "Bok Anna, zovem se Tomislav. Drago mi je!"
      },
      {
        "id": "de-dlg-01-l3",
        "speaker": "SPK_A",
        "german": "Woher kommst du, Tomislav?",
        "translationHr": "Odakle si, Tomislave?"
      },
      {
        "id": "de-dlg-01-l4",
        "speaker": "SPK_B",
        "german": "Ich komme aus Kroatien, aber ich wohne jetzt in München.",
        "translationHr": "Dolazim iz Hrvatske, ali sada živim u Münchenu."
      },
      {
        "id": "de-dlg-01-l5",
        "speaker": "SPK_A",
        "german": "Super! Du sprichst schon sehr gut Deutsch.",
        "translationHr": "Super! Već govoriš jako dobro njemački."
      },
      {
        "id": "de-dlg-01-l6",
        "speaker": "SPK_B",
        "german": "Danke! Ich lerne jeden Tag ein bisschen.",
        "translationHr": "Hvala! Učim svaki dan pomalo."
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-01-1",
        "question": "Odakle dolazi Tomislav?",
        "options": [
          "Iz Austrije",
          "Iz Hrvatske",
          "Iz Švicarske",
          "Iz Berlina"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-01-2",
        "question": "Koliko često Tomislav uči njemački?",
        "options": [
          "Samo vikendom",
          "Jednom tjedno",
          "Svaki dan pomalo",
          "Ne uči"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "de-dlg-02",
    "code": "DE_DLG_02",
    "level": "A1",
    "title": "In der Bäckerei (U pekari / kafiću)",
    "titleDe": "In der Bäckerei",
    "titleHr": "U pekari / kafiću",
    "settingHr": "Naručivanje peciva i kave te plaćanje karticom u pekari.",
    "speakers": {
      "SPK_A": "Verkäuferin (Prodavačica)",
      "SPK_B": "Kunde (Kupac)"
    },
    "lines": [
      {
        "id": "de-dlg-02-l1",
        "speaker": "SPK_A",
        "german": "Guten Morgen! Was möchten Sie heute?",
        "translationHr": "Dobro jutro! Što želite danas?"
      },
      {
        "id": "de-dlg-02-l2",
        "speaker": "SPK_B",
        "german": "Guten Morgen! Ich hätte gern zwei Brötchen und einen Kaffee mit Milch.",
        "translationHr": "Dobro jutro! Rado bih dva peciva i jednu kavu s mlijekom."
      },
      {
        "id": "de-dlg-02-l3",
        "speaker": "SPK_A",
        "german": "Zum Hieressen oder zum Mitnehmen?",
        "translationHr": "Za ovdje ili za van?"
      },
      {
        "id": "de-dlg-02-l4",
        "speaker": "SPK_B",
        "german": "Zum Mitnehmen, bitte. Was kostet das zusammen?",
        "translationHr": "Za van, molim. Koliko to košta ukupno?"
      },
      {
        "id": "de-dlg-02-l5",
        "speaker": "SPK_A",
        "german": "Das macht vier Euro fünfzig.",
        "translationHr": "To je četiri eura i pedeset centi."
      },
      {
        "id": "de-dlg-02-l6",
        "speaker": "SPK_B",
        "german": "Kann ich mit Karte zahlen? – Ja, natürlich. Danke, tschüss!",
        "translationHr": "Mogu li platiti karticom? – Da, naravno. Hvala, bok!"
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-02-1",
        "question": "Što je kupac naručio?",
        "options": [
          "Čaj i kolač",
          "Dva peciva i kavu s mlijekom",
          "Kruh i vodu",
          "Samo crnu kavu"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-02-2",
        "question": "Koliko iznosi račun?",
        "options": [
          "3,50 €",
          "4,50 €",
          "5,40 €",
          "4,00 €"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "de-dlg-03",
    "code": "DE_DLG_03",
    "level": "A1",
    "title": "Im Supermarkt (Kupovina u supermarketu)",
    "titleDe": "Im Supermarkt",
    "titleHr": "Kupovina u supermarketu",
    "settingHr": "Snalaženje i kupovina namirnica u supermarketu.",
    "speakers": {
      "SPK_A": "Mitarbeiterin (Zaposlenica)",
      "SPK_B": "Kunde (Kupac)"
    },
    "lines": [
      {
        "id": "de-dlg-03-l1",
        "speaker": "SPK_B",
        "german": "Entschuldigung, wo finde ich hier Milch und Käse?",
        "translationHr": "Oprostite, gdje ovdje mogu pronaći mlijeko i sir?"
      },
      {
        "id": "de-dlg-03-l2",
        "speaker": "SPK_A",
        "german": "Gehen Sie geradeaus und dann links, ganz hinten.",
        "translationHr": "Idite ravno i onda lijevo, skroz otraga."
      },
      {
        "id": "de-dlg-03-l3",
        "speaker": "SPK_B",
        "german": "Vielen Dank! Haben Sie auch frisches Brot?",
        "translationHr": "Puno hvala! Imate li i svježi kruh?"
      },
      {
        "id": "de-dlg-03-l4",
        "speaker": "SPK_A",
        "german": "Ja, die Bäckerei ist direkt rechts am Eingang.",
        "translationHr": "Da, pekara je odmah desno na ulazu."
      },
      {
        "id": "de-dlg-03-l5",
        "speaker": "SPK_B",
        "german": "Super, ich brauche noch eine Tüte, bitte.",
        "translationHr": "Super, trebam još jednu vrećicu, molim."
      },
      {
        "id": "de-dlg-03-l6",
        "speaker": "SPK_A",
        "german": "Die Tüten liegen direkt an der Kasse.",
        "translationHr": "Vrećice se nalaze odmah na blagajni."
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-03-1",
        "question": "Gdje se nalaze mlijeko i sir?",
        "options": [
          "Odmah desno na ulazu",
          "Ravno pa lijevo, skroz otraga",
          "Na blagajni",
          "Nemaju ih danas"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-03-2",
        "question": "Gdje kupac može uzeti vrećicu (die Tüte)?",
        "options": [
          "U pekari",
          "Kod voća",
          "Odmah na blagajni",
          "Na izlazu"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "de-dlg-04",
    "code": "DE_DLG_04",
    "level": "A1",
    "title": "Nach dem Weg fragen (Traženje puta do kolodvora)",
    "titleDe": "Nach dem Weg fragen",
    "titleHr": "Traženje puta do kolodvora",
    "settingHr": "Pitanje prolaznice za put do glavnog kolodvora.",
    "speakers": {
      "SPK_A": "Passantin (Prolaznica)",
      "SPK_B": "Reisender (Putnik)"
    },
    "lines": [
      {
        "id": "de-dlg-04-l1",
        "speaker": "SPK_B",
        "german": "Entschuldigung, wie komme ich zum Hauptbahnhof?",
        "translationHr": "Oprostite, kako da dođem do glavnog kolodvora?"
      },
      {
        "id": "de-dlg-04-l2",
        "speaker": "SPK_A",
        "german": "Das ist ganz einfach. Gehen Sie hier zwei Minuten geradeaus bis zur Ampel.",
        "translationHr": "To je jako jednostavno. Idite ovdje dvije minute ravno do semafora."
      },
      {
        "id": "de-dlg-04-l3",
        "speaker": "SPK_B",
        "german": "Und an der Ampel links oder rechts?",
        "translationHr": "A na semaforu lijevo ili desno?"
      },
      {
        "id": "de-dlg-04-l4",
        "speaker": "SPK_A",
        "german": "An der Ampel rechts. Dann sehen Sie schon die U-Bahn-Station.",
        "translationHr": "Na semaforu desno. Tada ćete već vidjeti stanicu metroa."
      },
      {
        "id": "de-dlg-04-l5",
        "speaker": "SPK_B",
        "german": "Kann ich auch zu Fuß gehen?",
        "translationHr": "Mogu li ići i pješice?"
      },
      {
        "id": "de-dlg-04-l6",
        "speaker": "SPK_A",
        "german": "Ja, zu Fuß sind es ungefähr zehn Minuten.",
        "translationHr": "Da, pješice je otprilike deset minuta."
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-04-1",
        "question": "Kamo treba skrenuti na semaforu (die Ampel)?",
        "options": [
          "Lijevo",
          "Desno",
          "Samo ravno",
          "Natrag"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-04-2",
        "question": "Koliko traje put pješice do kolodvora?",
        "options": [
          "2 minute",
          "5 minuta",
          "Otprilike 10 minuta",
          "20 minuta"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "de-dlg-05",
    "code": "DE_DLG_05",
    "level": "A2",
    "title": "Wie war das Wochenende? (Kako je prošao vikend?)",
    "titleDe": "Wie war das Wochenende?",
    "titleHr": "Kako je prošao vikend?",
    "settingHr": "Razgovor kolega u ponedjeljak ujutro o vikendu (Perfekt i Präteritum).",
    "speakers": {
      "SPK_A": "Laura",
      "SPK_B": "Lukas"
    },
    "lines": [
      {
        "id": "de-dlg-05-l1",
        "speaker": "SPK_A",
        "german": "Guten Morgen, Lukas! Wie war dein Wochenende?",
        "translationHr": "Dobro jutro, Lukase! Kako je bio tvoj vikend?"
      },
      {
        "id": "de-dlg-05-l2",
        "speaker": "SPK_B",
        "german": "Hallo Laura! Es war super. Am Samstag bin ich mit Freunden in die Berge gefahren.",
        "translationHr": "Bok Laura! Bilo je super. U subotu sam s prijateljima otišao u planine."
      },
      {
        "id": "de-dlg-05-l3",
        "speaker": "SPK_A",
        "german": "Oh, wie schön! Hattet ihr gutes Wetter?",
        "translationHr": "O, kako lijepo! Jeste li imali dobro vrijeme?"
      },
      {
        "id": "de-dlg-05-l4",
        "speaker": "SPK_B",
        "german": "Ja, die Sonne hat geschienen und wir haben viele Fotos gemacht. Und was hast du gemacht?",
        "translationHr": "Da, sunce je sjalo i napravili smo puno fotografija. A što si ti radila?"
      },
      {
        "id": "de-dlg-05-l5",
        "speaker": "SPK_A",
        "german": "Ich bin am Sonntag zu Hause geblieben, weil ich sehr müde war.",
        "translationHr": "U nedjelju sam ostala kod kuće jer sam bila jako umorna."
      },
      {
        "id": "de-dlg-05-l6",
        "speaker": "SPK_B",
        "german": "Das ist auch mal wichtig. Man muss sich manchmal einfach ausruhen!",
        "translationHr": "I to je ponekad važno. Čovjek se ponekad jednostavno mora odmoriti!"
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-05-1",
        "question": "Kamo je Lukas otišao u subotu?",
        "options": [
          "Na more",
          "U planine s prijateljima",
          "U kino",
          "Kod roditelja"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-05-2",
        "question": "Zašto je Laura u nedjelju ostala kod kuće?",
        "options": [
          "Jer je padala kiša",
          "Jer je morala raditi",
          "Jer je bila jako umorna",
          "Jer je bila bolesna"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "de-dlg-06",
    "code": "DE_DLG_06",
    "level": "A2",
    "title": "Beim Arzt (Kod liječnika)",
    "titleDe": "Beim Arzt",
    "titleHr": "Kod liječnika",
    "settingHr": "Pregled u ordinaciji — opisivanje simptoma, dativ i savjeti liječnice.",
    "speakers": {
      "SPK_A": "Ärztin (Liječnica)",
      "SPK_B": "Patient (Pacijent)"
    },
    "lines": [
      {
        "id": "de-dlg-06-l1",
        "speaker": "SPK_A",
        "german": "Guten Tag! Was fehlt Ihnen denn heute?",
        "translationHr": "Dobar dan! Što vas danas muči?"
      },
      {
        "id": "de-dlg-06-l2",
        "speaker": "SPK_B",
        "german": "Guten Tag, Frau Doktor. Ich fühle mich seit zwei Tagen schwach und mir tut der Hals weh.",
        "translationHr": "Dobar dan, doktorice. Već dva dana se osjećam slabo i boli me grlo."
      },
      {
        "id": "de-dlg-06-l3",
        "speaker": "SPK_A",
        "german": "Haben Sie auch Fieber oder Husten?",
        "translationHr": "Imate li i temperaturu ili kašalj?"
      },
      {
        "id": "de-dlg-06-l4",
        "speaker": "SPK_B",
        "german": "Ja, gestern Abend hatte ich leichtes Fieber und starke Kopfschmerzen.",
        "translationHr": "Da, sinoć sam imao blagu temperaturu i jaku glavobolju."
      },
      {
        "id": "de-dlg-06-l5",
        "speaker": "SPK_A",
        "german": "Sie haben eine Erkältung. Ich schreibe Ihnen ein Rezept und Sie sollten drei Tage im Bett bleiben.",
        "translationHr": "Imate prehladu. Napisat ću vam recept i trebali biste ostati tri dana u krevetu."
      },
      {
        "id": "de-dlg-06-l6",
        "speaker": "SPK_B",
        "german": "Vielen Dank, Frau Doktor! Ich hole das Medikament gleich in der Apotheke.",
        "translationHr": "Puno hvala, doktorice! Odmah ću podići lijek u ljekarni."
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-06-1",
        "question": "Koliko dugo se pacijent osjeća slabo?",
        "options": [
          "Od jutros",
          "Već dva dana",
          "Već tjedan dana",
          "Mjesec dana"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-06-2",
        "question": "Što je liječnica savjetovala pacijentu?",
        "options": [
          "Da ide odmah na posao",
          "Da ostane tri dana u krevetu",
          "Da ode na operaciju",
          "Da ne pije nikakve lijekove"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "de-dlg-07",
    "code": "DE_DLG_07",
    "level": "A2",
    "title": "Wohnungssuche (Traženje stana)",
    "titleDe": "Wohnungssuche",
    "titleHr": "Traženje stana",
    "settingHr": "Razgledavanje dvosobnog stana — namještaj, dvosmjerni prijedlozi i stanarina.",
    "speakers": {
      "SPK_A": "Vermieterin (Stanodavka)",
      "SPK_B": "Interessent (Zainteresirani stanar)"
    },
    "lines": [
      {
        "id": "de-dlg-07-l1",
        "speaker": "SPK_A",
        "german": "Herzlich willkommen! Hier links ist das Wohnzimmer und rechts die Küche.",
        "translationHr": "Dobro došli! Ovdje lijevo je dnevna soba, a desno kuhinja."
      },
      {
        "id": "de-dlg-07-l2",
        "speaker": "SPK_B",
        "german": "Die Wohnung ist wirklich sehr hell! Bleiben das Sofa und der Schrank hier?",
        "translationHr": "Stan je stvarno jako svijetao! Ostaju li kauč i ormar ovdje?"
      },
      {
        "id": "de-dlg-07-l3",
        "speaker": "SPK_A",
        "german": "Ja, die Küche und der große Schrank im Schlafzimmer gehören zur Wohnung.",
        "translationHr": "Da, kuhinja i veliki ormar u spavaćoj sobi pripadaju stanu."
      },
      {
        "id": "de-dlg-07-l4",
        "speaker": "SPK_B",
        "german": "Super! Wie hoch ist die Miete inklusive Nebenkosten?",
        "translationHr": "Super! Kolika je stanarina uključujući režije?"
      },
      {
        "id": "de-dlg-07-l5",
        "speaker": "SPK_A",
        "german": "Die Warmmiete beträgt neunhundert Euro im Monat. Die U-Bahn ist direkt vor dem Haus.",
        "translationHr": "Stanarina s režijama iznosi devetsto eura mjesečno. Metro je odmah ispred zgrade."
      },
      {
        "id": "de-dlg-07-l6",
        "speaker": "SPK_B",
        "german": "Das gefällt mir sehr gut! Ab wann könnte ich einziehen?",
        "translationHr": "To mi se jako sviđa! Od kada bih se mogao useliti?"
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-07-1",
        "question": "Kolika je ukupna stanarina s režijama (Warmmiete)?",
        "options": [
          "700 €",
          "800 €",
          "900 €",
          "1.100 €"
        ],
        "correctIndex": 2
      },
      {
        "id": "q-de-dlg-07-2",
        "question": "Gdje se nalazi stanica metroa?",
        "options": [
          "Deset minuta pješice",
          "Odmah ispred zgrade",
          "Iza parka",
          "Nema metroa u blizini"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "de-dlg-08",
    "code": "DE_DLG_08",
    "level": "A2",
    "title": "Im Hotel (Rezervacija hotela)",
    "titleDe": "Im Hotel",
    "titleHr": "Rezervacija hotela",
    "settingHr": "Prijava i pristojne zamolbe na recepciji hotela (Konjunktiv II).",
    "speakers": {
      "SPK_A": "Rezeptionistin (Recepcionerka)",
      "SPK_B": "Gast (Gost)"
    },
    "lines": [
      {
        "id": "de-dlg-08-l1",
        "speaker": "SPK_A",
        "german": "Guten Abend, Hotel Zentrum! Wie kann ich Ihnen helfen?",
        "translationHr": "Dobra večer, Hotel Zentrum! Kako vam mogu pomoći?"
      },
      {
        "id": "de-dlg-08-l2",
        "speaker": "SPK_B",
        "german": "Guten Abend! Ich würde gern ein Doppelzimmer für drei Nächte buchen.",
        "translationHr": "Dobra večer! Rado bih rezervirao dvokrevetnu sobu za tri noći."
      },
      {
        "id": "de-dlg-08-l3",
        "speaker": "SPK_A",
        "german": "Einen Moment, bitte. Ja, wir haben noch ein ruhiges Zimmer mit Balkon frei.",
        "translationHr": "Samo trenutak, molim. Da, imamo još jednu mirnu sobu s balkonom slobodnu."
      },
      {
        "id": "de-dlg-08-l4",
        "speaker": "SPK_B",
        "german": "Das wäre wunderbar! Ich hätte gern auch Frühstück dazu. Ab wann gibt es Frühstück?",
        "translationHr": "To bi bilo divno! Rado bih i doručak uz to. Od koliko sati je doručak?"
      },
      {
        "id": "de-dlg-08-l5",
        "speaker": "SPK_A",
        "german": "Das Frühstücksbuffet ist von sieben bis zehn Uhr geöffnet. Hier ist Ihr Schlüssel.",
        "translationHr": "Švedski stol za doručak otvoren je od sedam do deset sati. Evo vašeg ključa."
      },
      {
        "id": "de-dlg-08-l6",
        "speaker": "SPK_B",
        "german": "Könnten Sie mir bitte noch das WLAN-Passwort geben? Vielen Dank!",
        "translationHr": "Biste li mi molim vas još mogli dati lozinku za Wi-Fi? Puno hvala!"
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-08-1",
        "question": "Koliko noći gost želi rezervirati?",
        "options": [
          "Jednu noć",
          "Dvije noći",
          "Tri noći",
          "Pet noći"
        ],
        "correctIndex": 2
      },
      {
        "id": "q-de-dlg-08-2",
        "question": "Od koliko do koliko sati je doručak u hotelu?",
        "options": [
          "Od 6 do 9 sati",
          "Od 7 do 10 sati",
          "Od 8 do 11 sati",
          "Nema doručka"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "de-dlg-09",
    "code": "DE_DLG_09",
    "level": "B1",
    "title": "Das Vorstellungsgespräch (Razgovor za posao)",
    "titleDe": "Das Vorstellungsgespräch",
    "titleHr": "Razgovor za posao",
    "settingHr": "Razgovor za posao — iskustvo, motivacija i profesionalni planovi.",
    "speakers": {
      "SPK_A": "Personalleiterin (Voditeljica HR-a)",
      "SPK_B": "Bewerber (Kandidat)"
    },
    "lines": [
      {
        "id": "de-dlg-09-l1",
        "speaker": "SPK_A",
        "german": "Guten Tag, Herr Novak! Erzählen Sie bitte kurz etwas über Ihre bisherige Berufserfahrung.",
        "translationHr": "Dobar dan, gospodine Novak! Ispričajte nam ukratko nešto o svom dosadašnjem radnom iskustvu."
      },
      {
        "id": "de-dlg-09-l2",
        "speaker": "SPK_B",
        "german": "Guten Tag! Nachdem ich mein Studium abgeschlossen hatte, habe ich drei Jahre als Projektmanager gearbeitet.",
        "translationHr": "Dobar dan! Nakon što sam završio studij, radio sam tri godine kao voditelj projekata."
      },
      {
        "id": "de-dlg-09-l3",
        "speaker": "SPK_A",
        "german": "Das klingt sehr interessant. Warum möchten Sie sich jetzt beruflich verändern?",
        "translationHr": "To zvuči jako zanimljivo. Zašto sada želite promijeniti posao?"
      },
      {
        "id": "de-dlg-09-l4",
        "speaker": "SPK_B",
        "german": "Ich bewerbe mich bei Ihnen, um in einem internationalen Team neue Aufgaben zu übernehmen.",
        "translationHr": "Prijavljujem se kod vas kako bih u međunarodnom timu preuzeo nove zadatke."
      },
      {
        "id": "de-dlg-09-l5",
        "speaker": "SPK_A",
        "german": "Sprechen Sie sowohl Englisch als auch Deutsch im Arbeitsalltag?",
        "translationHr": "Govorite li i engleski i njemački u svakodnevnom poslu?"
      },
      {
        "id": "de-dlg-09-l6",
        "speaker": "SPK_B",
        "german": "Ja, beides. Außerdem lerne ich schnell, sodass ich mich rasch einarbeiten kann.",
        "translationHr": "Da, oba. Osim toga brzo učim, tako da se mogu brzo uhodati."
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-09-1",
        "question": "Koliko je dugo kandidat radio kao voditelj projekata?",
        "options": [
          "Jednu godinu",
          "Tri godine",
          "Pet godina",
          "Nema radnog iskustva"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-09-2",
        "question": "Zašto se kandidat prijavljuje za ovaj posao?",
        "options": [
          "Jer je tvrtka blizu kuće",
          "Kako bi u međunarodnom timu preuzeo nove zadatke",
          "Jer ne želi više raditi s ljudima",
          "Samo zbog kraćeg radnog vremena"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "de-dlg-10",
    "code": "DE_DLG_10",
    "level": "B1",
    "title": "Eine Reklamation (Reklamacija u trgovini)",
    "titleDe": "Eine Reklamation",
    "titleHr": "Reklamacija u trgovini",
    "settingHr": "Pristojna reklamacija neispravnog uređaja — Pasiv i rješavanje problema.",
    "speakers": {
      "SPK_A": "Verkäuferin (Prodavačica)",
      "SPK_B": "Kunde (Kupac)"
    },
    "lines": [
      {
        "id": "de-dlg-10-l1",
        "speaker": "SPK_B",
        "german": "Guten Tag! Diese Kaffeemaschine wurde letzte Woche hier gekauft, aber sie funktioniert leider nicht mehr.",
        "translationHr": "Dobar dan! Ovaj aparat za kavu kupljen je ovdje prošli tjedan, ali nažalost više ne radi."
      },
      {
        "id": "de-dlg-10-l2",
        "speaker": "SPK_A",
        "german": "Das tut mir sehr leid. Haben Sie den Kassenbon dabei?",
        "translationHr": "Jako mi je žao. Imate li račun sa sobom?"
      },
      {
        "id": "de-dlg-10-l3",
        "speaker": "SPK_B",
        "german": "Ja, natürlich. Könnte das Gerät repariert oder direkt umgetauscht werden?",
        "translationHr": "Da, naravno. Bi li se uređaj mogao popraviti ili odmah zamijeniti?"
      },
      {
        "id": "de-dlg-10-l4",
        "speaker": "SPK_A",
        "german": "Da der Kauf erst sieben Tage zurückliegt, wird das Gerät sofort gegen ein neues umgetauscht.",
        "translationHr": "Budući da je kupnja bila prije samo sedam dana, uređaj se odmah mijenja za novi."
      },
      {
        "id": "de-dlg-10-l5",
        "speaker": "SPK_B",
        "german": "Das wäre wunderbar! Muss dafür noch ein Formular ausgefüllt werden?",
        "translationHr": "To bi bilo divno! Mora li se za to još ispuniti neki obrazac?"
      },
      {
        "id": "de-dlg-10-l6",
        "speaker": "SPK_A",
        "german": "Ja, nur eine kurze Unterschrift hier. Alles andere wird von unserem Service erledigt.",
        "translationHr": "Da, samo kratak potpis ovdje. Sve ostalo rješava naš servis."
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-10-1",
        "question": "Što kupac reklamira u trgovini?",
        "options": [
          "Televizor",
          "Aparat za kavu",
          "Mobitel",
          "Perilicu rublja"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-10-2",
        "question": "Kako trgovina rješava reklamaciju?",
        "options": [
          "Kupac mora čekati mjesec dana",
          "Ne prihvaćaju reklamaciju bez kutije",
          "Uređaj se odmah mijenja za novi",
          "Vraćaju samo pola iznosa"
        ],
        "correctIndex": 2
      }
    ]
  },
  {
    "id": "de-dlg-11",
    "code": "DE_DLG_11",
    "level": "B1",
    "title": "Stadt oder Land? (Grad ili selo?)",
    "titleDe": "Stadt oder Land?",
    "titleHr": "Grad ili selo?",
    "settingHr": "Rasprava prijatelja o prednostima i manama života u gradu i na selu (zwar...aber, einerseits...andererseits).",
    "speakers": {
      "SPK_A": "Clara",
      "SPK_B": "Jonas"
    },
    "lines": [
      {
        "id": "de-dlg-11-l1",
        "speaker": "SPK_A",
        "german": "Jonas, würdest du eigentlich lieber in einer Großstadt oder auf dem Land leben?",
        "translationHr": "Jonase, bi li zapravo radije živio u velikom gradu ili na selu?"
      },
      {
        "id": "de-dlg-11-l2",
        "speaker": "SPK_B",
        "german": "Das ist schwer zu sagen. Einerseits liebe ich die Ruhe auf dem Land, andererseits brauche ich die Kultur in der Stadt.",
        "translationHr": "To je teško reći. S jedne strane volim mir na selu, s druge strane trebam kulturu u gradu."
      },
      {
        "id": "de-dlg-11-l3",
        "speaker": "SPK_A",
        "german": "Das Leben in der Stadt ist zwar sehr praktisch, aber die Mieten sind extrem hoch.",
        "translationHr": "Život u gradu je doduše jako praktičan, ali stanarine su iznimno visoke."
      },
      {
        "id": "de-dlg-11-l4",
        "speaker": "SPK_B",
        "german": "Stimmt! Auf dem Land hat man nicht nur mehr Platz, sondern auch bessere Luft.",
        "translationHr": "Istina! Na selu čovjek nema samo više prostora, nego i bolji zrak."
      },
      {
        "id": "de-dlg-11-l5",
        "speaker": "SPK_A",
        "german": "Trotz des langen Arbeitswegs ziehen viele Familien aus der Stadt weg.",
        "translationHr": "Unatoč dugom putu na posao, mnoge obitelji sele iz grada."
      },
      {
        "id": "de-dlg-11-l6",
        "speaker": "SPK_B",
        "german": "Je älter ich werde, desto besser gefällt mir die Idee eines kleinen Hauses am Stadtrand.",
        "translationHr": "Što sam stariji, to mi se više sviđa ideja male kuće na rubu grada."
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-11-1",
        "question": "Koju manu života u gradu navodi Clara?",
        "options": [
          "Nema javnog prijevoza",
          "Stanarine su iznimno visoke",
          "Nema dovoljno trgovina",
          "Previše je tiho"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-11-2",
        "question": "Koje idealno rješenje na kraju spominje Jonas?",
        "options": [
          "Stan u samom centru",
          "Mala kuća na rubu grada (am Stadtrand)",
          "Preseljenje u drugu državu",
          "Život u hotelu"
        ],
        "correctIndex": 1
      }
    ]
  },
  {
    "id": "de-dlg-12",
    "code": "DE_DLG_12",
    "level": "B1",
    "title": "Zug verpasst (Propušteni vlak)",
    "titleDe": "Zug verpasst",
    "titleHr": "Propušteni vlak",
    "settingHr": "Prepričavanje kašnjenja i propuštene veze (Plusquamperfekt i Konjunktiv II u prošlosti).",
    "speakers": {
      "SPK_A": "Sabine",
      "SPK_B": "Markus"
    },
    "lines": [
      {
        "id": "de-dlg-12-l1",
        "speaker": "SPK_A",
        "german": "Hallo Markus! Warum kommst du erst jetzt? Wir dachten schon, du kommst gar nicht mehr.",
        "translationHr": "Bok Markuse! Zašto dolaziš tek sada? Već smo mislili da uopće nećeš doći."
      },
      {
        "id": "de-dlg-12-l2",
        "speaker": "SPK_B",
        "german": "Es tut mir leid! Als ich am Bahnhof ankam, war mein Anschlusszug leider schon abgefahren.",
        "translationHr": "Žao mi je! Kad sam stigao na kolodvor, moj povezani vlak je nažalost već bio otišao."
      },
      {
        "id": "de-dlg-12-l3",
        "speaker": "SPK_A",
        "german": "Oh nein! Hatte der erste Zug wieder Verspätung?",
        "translationHr": "O ne! Je li prvi vlak opet kasnio?"
      },
      {
        "id": "de-dlg-12-l4",
        "speaker": "SPK_B",
        "german": "Ja, wegen eines technischen Problems standen wir dreißig Minuten still. Wenn ich doch nur einen Zug früher genommen hätte!",
        "translationHr": "Da, zbog tehničkog problema stajali smo trideset minuta. Da sam barem uzeo jedan vlak ranije!"
      },
      {
        "id": "de-dlg-12-l5",
        "speaker": "SPK_A",
        "german": "Du hättest mir kurz schreiben können, dann hätte ich dich abgeholt!",
        "translationHr": "Mogao si mi kratko napisati poruku, pa bih došla po tebe!"
      },
      {
        "id": "de-dlg-12-l6",
        "speaker": "SPK_B",
        "german": "Das hätte ich gern getan, aber mein Akku war leer. Zum Glück bin ich jetzt endlich da!",
        "translationHr": "Rado bih to učinio, ali baterija mi je bila prazna. Na sreću sada sam napokon tu!"
      }
    ],
    "questions": [
      {
        "id": "q-de-dlg-12-1",
        "question": "Zašto je Markusov prvi vlak stajao 30 minuta?",
        "options": [
          "Zbog snijega",
          "Zbog tehničkog problema",
          "Zbog štrajka",
          "Jer je Markus zakasnio na peron"
        ],
        "correctIndex": 1
      },
      {
        "id": "q-de-dlg-12-2",
        "question": "Zašto Markus nije poslao poruku Sabine?",
        "options": [
          "Zaboravio je mobitel kod kuće",
          "Nije imao njezin broj",
          "Baterija mu je bila prazna (Akku war leer)",
          "Nije imao interneta u vlaku"
        ],
        "correctIndex": 2
      }
    ]
  }
];
})(window);
