(function (global) {
  'use strict';
  global.KorakData = global.KorakData || {};
  global.KorakData.courses = global.KorakData.courses || {};
  global.KorakData.courses['de-A1'] = {
  "languageId": "de",
  "level": "A1",
  "modules": [
    {
      "id": "de-a1-m01",
      "code": "DE_M01",
      "order": 1,
      "title": "Izgovor, posebna slova i pozdravi",
      "description": "Pravila čitanja, umlauti, osnovni pozdravi, predstavljanje i razlika du vs Sie.",
      "introHr": "Njemački se čita vrlo dosljedno kad jednom naučiš par kombinacija slova (ei = aj, ie = dugo i, sch = š, eu/äu = oj). U obraćanju je važno razlikovati 'du' (ti – prijatelji, obitelj) i 'Sie' (Vi – nepoznati, formalno, uvijek se piše velikim slovom).",
      "items": [
        {
          "id": "de-m01-1",
          "german": "ä / ö / ü / ß",
          "meta": "Umlauti i Eszett",
          "pronunciationHr": "e / zaobljeno e / zaobljeno i / oštro s",
          "translationHr": "Posebna njemačka slova",
          "exampleGerman": "Straße / schön / über",
          "exampleHr": "štrase (ulica) / šön (lijepo) / über (iznad)",
          "note": "ß se uvijek čita kao oštro 's' (nikad kao 'z').",
          "examples": [
            {
              "text": "Straße / schön / über",
              "hr": "štrase (ulica) / šön (lijepo) / über (iznad)"
            },
            {
              "text": "Möchten Sie einen heißen Tee?",
              "hr": "Želite li vrući čaj?"
            },
            {
              "text": "Wie spät ist es in München?",
              "hr": "Koliko je sati u Münchenu?"
            }
          ]
        },
        {
          "id": "de-m01-2",
          "german": "ei / ie / eu / äu",
          "meta": "Dvoglasi",
          "pronunciationHr": "aj / dugo i / oj / oj",
          "translationHr": "Kombinacije samoglasnika",
          "exampleGerman": "mein / Bier / neu / Häuser",
          "exampleHr": "majn (moj) / bir (pivo) / noj (novo) / hojzer (kuće)",
          "note": "Pazi: 'ei' je AJ, a 'ie' je dugo I.",
          "examples": [
            {
              "text": "mein / Bier / neu / Häuser",
              "hr": "majn (moj) / bir (pivo) / noj (novo) / hojzer (kuće)"
            },
            {
              "text": "Ich habe heute keine Zeit.",
              "hr": "Danas nemam vremena."
            },
            {
              "text": "Die neuen Häuser sind sehr schön.",
              "hr": "Nove kuće su jako lijepe."
            }
          ]
        },
        {
          "id": "de-m01-3",
          "german": "sch / sp / st / z / w / v",
          "meta": "Suglasnici",
          "pronunciationHr": "š / šp / št / c / v / f",
          "translationHr": "Ključna pravila čitanja suglasnika",
          "exampleGerman": "Schule / Stadt / Zeit / Wasser / Vater",
          "exampleHr": "šule (škola) / štat (grad) / cajt (vrijeme) / vaser (voda) / fater (otac)",
          "note": "sp i st čitaju se kao šp/št na početku riječi ili sloga.",
          "examples": [
            {
              "text": "Schule / Stadt / Zeit / Wasser / Vater",
              "hr": "šule (škola) / štat (grad) / cajt (vrijeme) / vaser (voda) / fater (otac)"
            },
            {
              "text": "Sprechen Sie Deutsch oder Englisch?",
              "hr": "Govorite li njemački ili engleski?"
            },
            {
              "text": "Der Zug kommt um zwölf Uhr.",
              "hr": "Vlak dolazi u dvanaest sati."
            }
          ]
        },
        {
          "id": "de-m01-4",
          "german": "Hallo / Guten Morgen / Guten Tag",
          "meta": "Pozdravi",
          "pronunciationHr": "halo / guten morgen / guten tak",
          "translationHr": "Bok / Dobro jutro / Dobar dan",
          "exampleGerman": "Guten Tag, Herr Müller!",
          "exampleHr": "Dobar dan, gospodine Müller!",
          "note": "Guten Abend = Dobra večer; Gute Nacht = Laku noć.",
          "examples": [
            {
              "text": "Guten Tag, Herr Müller!",
              "hr": "Dobar dan, gospodine Müller!"
            },
            {
              "text": "Guten Tag, Frau Weber! Wie geht es Ihnen?",
              "hr": "Dobar dan, gospođo Weber! Kako ste?"
            },
            {
              "text": "Guten Abend! Haben Sie noch einen Tisch frei?",
              "hr": "Dobra večer! Imate li još jedan slobodan stol?"
            }
          ]
        },
        {
          "id": "de-m01-5",
          "german": "Tschüss / Auf Wiedersehen",
          "meta": "Oproštaj (neformalno / formalno)",
          "pronunciationHr": "čüs / auf viderzeen",
          "translationHr": "Bok (na odlasku) / Doviđenja",
          "exampleGerman": "Bis bald! Tschüss!",
          "exampleHr": "Vidimo se uskoro! Bok!",
          "note": "Auf Wiedersehen se koristi u trgovinama i formalnim situacijama.",
          "examples": [
            {
              "text": "Bis bald! Tschüss!",
              "hr": "Vidimo se uskoro! Bok!"
            },
            {
              "text": "Tschüss, bis morgen!",
              "hr": "Bok, vidimo se sutra!"
            },
            {
              "text": "Auf Wiedersehen und einen schönen Tag noch!",
              "hr": "Doviđenja i ugodan ostatak dana!"
            }
          ]
        },
        {
          "id": "de-m01-6",
          "german": "Ich heiße... / Mein Name ist...",
          "meta": "Predstavljanje",
          "pronunciationHr": "ih hajse / majn name ist",
          "translationHr": "Zovem se... / Moje ime je...",
          "exampleGerman": "Hallo, ich heiße Tomislav.",
          "exampleHr": "Bok, zovem se Tomislav.",
          "note": "Pitanje: Wie heißt du? (Kako se zoveš?) / Wie heißen Sie? (Kako se zovete?).",
          "examples": [
            {
              "text": "Hallo, ich heiße Tomislav.",
              "hr": "Bok, zovem se Tomislav."
            },
            {
              "text": "Wie heißen Sie? – Mein Name ist Lukas.",
              "hr": "Kako se zovete? – Moje ime je Lukas."
            },
            {
              "text": "Hallo, ich heiße Anna. Und wie heißt du?",
              "hr": "Bok, zovem se Anna. A kako se ti zoveš?"
            }
          ]
        },
        {
          "id": "de-m01-7",
          "german": "Ich komme aus Kroatien",
          "meta": "Porijeklo",
          "pronunciationHr": "ih kome aus kroacijen",
          "translationHr": "Dolazim iz Hrvatske",
          "exampleGerman": "Woher kommst du? – Ich komme aus Kroatien.",
          "exampleHr": "Odakle si? – Dolazim iz Hrvatske.",
          "note": "Ich wohne in... = Živim u...",
          "examples": [
            {
              "text": "Woher kommst du? – Ich komme aus Kroatien.",
              "hr": "Odakle si? – Dolazim iz Hrvatske."
            },
            {
              "text": "Kommst du aus Deutschland? – Nein, ich komme aus Kroatien.",
              "hr": "Dolaziš li iz Njemačke? – Ne, dolazim iz Hrvatske."
            },
            {
              "text": "Woher kommen Sie? – Ich komme aus Zagreb.",
              "hr": "Odakle ste? – Dolazim iz Zagreba."
            }
          ]
        },
        {
          "id": "de-m01-8",
          "german": "Wie geht es dir? / Wie geht es Ihnen?",
          "meta": "du / Sie",
          "pronunciationHr": "vi get es dir / vi get es inen",
          "translationHr": "Kako si? / Kako ste?",
          "exampleGerman": "Danke, mir geht es gut. Und dir?",
          "exampleHr": "Hvala, dobro sam. A ti?",
          "note": "Kratki svakodnevni oblik: Wie geht's? – Gut, danke!",
          "examples": [
            {
              "text": "Danke, mir geht es gut. Und dir?",
              "hr": "Hvala, dobro sam. A ti?"
            },
            {
              "text": "Danke, mir geht es sehr gut. Und dir?",
              "hr": "Hvala, jako sam dobro. A ti?"
            },
            {
              "text": "Es geht mir heute nicht so gut.",
              "hr": "Danas nisam baš dobro."
            }
          ]
        },
        {
          "id": "de-m01-9",
          "german": "Bitte / Danke / Entschuldigung",
          "meta": "Bonton",
          "pronunciationHr": "bite / danke / entšuldigung",
          "translationHr": "Molim / Hvala / Oprostite",
          "exampleGerman": "Vielen Dank! – Bitte schön!",
          "exampleHr": "Puno hvala! – Nema na čemu!",
          "note": "Bitte znači i 'molim' i 'izvolite' i 'nema na čemu'.",
          "examples": [
            {
              "text": "Vielen Dank! – Bitte schön!",
              "hr": "Puno hvala! – Nema na čemu!"
            },
            {
              "text": "Entschuldigung, wo ist die Toilette?",
              "hr": "Oprostite, gdje je toalet?"
            },
            {
              "text": "Vielen Dank für deine Hilfe! – Bitte schön!",
              "hr": "Puno hvala na pomoći! – Molim, nema na čemu!"
            }
          ]
        },
        {
          "id": "de-m01-10",
          "german": "Ja / Nein / Genau",
          "meta": "Odgovori",
          "pronunciationHr": "ja / najn / genau",
          "translationHr": "Da / Ne / Točno tako",
          "exampleGerman": "Sprechen Sie Deutsch? – Ja, ein bisschen.",
          "exampleHr": "Govorite li njemački? – Da, malo.",
          "note": "ein bisschen = malo.",
          "examples": [
            {
              "text": "Sprechen Sie Deutsch? – Ja, ein bisschen.",
              "hr": "Govorite li njemački? – Da, malo."
            },
            {
              "text": "Kommst du aus Split? – Nein, aus Rijeka.",
              "hr": "Jesi li iz Splita? – Ne, iz Rijeke."
            },
            {
              "text": "Lernst du Deutsch? – Ja, genau!",
              "hr": "Učiš li njemački? – Da, točno!"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m01-1",
          "type": "multiple_choice",
          "question": "Kako se čita kombinacija slova 'ei' u riječi 'mein'?",
          "options": [
            "ej",
            "aj",
            "i",
            "oj"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m01-2",
          "type": "multiple_choice",
          "question": "Kako ćeš pristojno (na 'Vi') pitati nepoznatu osobu kako se zove?",
          "options": [
            "Wie heißt du?",
            "Wie heißen Sie?",
            "Woher kommst du?",
            "Wie geht es dir?"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m01-3",
          "type": "listening",
          "audioText": "Ich komme aus Kroatien",
          "question": "Poslušaj rečenicu i odaberi točan prijevod:",
          "options": [
            "Živim u Njemačkoj",
            "Dolazim iz Hrvatske",
            "Govorim malo njemački",
            "Drago mi je"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m01-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Hvala, dobro sam'",
          "blocks": [
            "Danke,",
            "mir",
            "geht",
            "es",
            "gut"
          ],
          "correctOrder": [
            "Danke,",
            "mir",
            "geht",
            "es",
            "gut"
          ]
        },
        {
          "id": "q-de-m01-5",
          "type": "multiple_choice",
          "question": "Što znači 'Entschuldigung'?",
          "options": [
            "Doviđenja",
            "Puno hvala",
            "Oprostite",
            "Nema na čemu"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m01-6",
          "type": "multiple_choice",
          "question": "Koji pozdrav koristiš u formalnoj situaciji pri odlasku?",
          "options": [
            "Tschüss!",
            "Hallo!",
            "Auf Wiedersehen!",
            "Guten Morgen!"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m01-7",
          "type": "listening",
          "audioText": "Entschuldigung, wo ist die Toilette?",
          "question": "Poslušaj pitanje i odaberi značenje:",
          "options": [
            "Oprostite, gdje je toalet?",
            "Dobar dan, kako ste?",
            "Odakle dolazite?",
            "Puno hvala na pomoći!"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m01-8",
          "type": "listening",
          "audioText": "Danke, mir geht es sehr gut",
          "question": "Poslušaj odgovor i odaberi prijevod:",
          "options": [
            "Danas nisam baš dobro",
            "Hvala, jako sam dobro",
            "Vidimo se sutra",
            "Dolazim iz Zagreba"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m01-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Moje ime je Lukas'",
          "blocks": [
            "Mein",
            "Name",
            "ist",
            "Lukas"
          ],
          "correctOrder": [
            "Mein",
            "Name",
            "ist",
            "Lukas"
          ]
        },
        {
          "id": "q-de-m01-10",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Govorite li njemački?'",
          "blocks": [
            "Sprechen",
            "Sie",
            "Deutsch?"
          ],
          "correctOrder": [
            "Sprechen",
            "Sie",
            "Deutsch?"
          ]
        }
      ]
    },
    {
      "id": "de-a1-m02",
      "code": "DE_M02",
      "order": 2,
      "title": "Brojevi, vrijeme, dani i datumi",
      "description": "Brojevi 0–100+, obrnuto čitanje dvoznamenkastih brojeva, dani u tjednu i čitanje sata.",
      "introHr": "Najveća posebnost njemačkih brojeva je da se od 21 do 99 prvo čitaju jedinice, pa 'und', pa desetice (npr. 21 = ein-und-zwanzig, doslovno 'jedan i dvadeset'). Kod vremena pazi: 'halb vier' znači 3:30 (pola prema 4), a ne 4:30!",
      "items": [
        {
          "id": "de-m02-1",
          "german": "eins, zwei, drei, vier, fünf",
          "meta": "1 – 5",
          "pronunciationHr": "ajns, cvaj, draj, fir, fünf",
          "translationHr": "1, 2, 3, 4, 5",
          "exampleGerman": "Ich habe zwei Brüder.",
          "exampleHr": "Imam dva brata.",
          "note": "0 je 'null'.",
          "examples": [
            {
              "text": "Ich habe zwei Brüder.",
              "hr": "Imam dva brata."
            },
            {
              "text": "Ich habe zwei Brüder und eine Schwester.",
              "hr": "Imam dva brata i jednu sestru."
            },
            {
              "text": "Wir brauchen noch vier Stühle.",
              "hr": "Trebamo još četiri stolice."
            }
          ]
        },
        {
          "id": "de-m02-2",
          "german": "sechs, sieben, acht, neun, zehn",
          "meta": "6 – 10",
          "pronunciationHr": "zeks, ziben, aht, nojn, cen",
          "translationHr": "6, 7, 8, 9, 10",
          "exampleGerman": "Der Kurs beginnt um zehn Uhr.",
          "exampleHr": "Tečaj počinje u 10 sati.",
          "note": "11 = elf, 12 = zwölf.",
          "examples": [
            {
              "text": "Der Kurs beginnt um zehn Uhr.",
              "hr": "Tečaj počinje u 10 sati."
            },
            {
              "text": "Der Film beginnt um acht Uhr.",
              "hr": "Film počinje u osam sati."
            },
            {
              "text": "Ich arbeite nicht zehn Stunden, sondern acht.",
              "hr": "Ne radim deset sati, nego osam."
            }
          ]
        },
        {
          "id": "de-m02-3",
          "german": "dreizehn ... neunzehn",
          "meta": "13 – 19",
          "pronunciationHr": "drajcen ... nojncen",
          "translationHr": "13 – 19 (broj + zehn)",
          "exampleGerman": "sechzehn (16), siebzehn (17)",
          "exampleHr": "Pazi: 16 gubi 's', a 17 gubi 'en'.",
          "note": "Ostali su pravilni: vierzehn, fünfzehn, achtzehn, neunzehn.",
          "examples": [
            {
              "text": "sechzehn (16), siebzehn (17)",
              "hr": "Pazi: 16 gubi 's', a 17 gubi 'en'."
            },
            {
              "text": "Mein Sohn ist vierzehn Jahre alt.",
              "hr": "Moj sin ima četrnaest godina."
            },
            {
              "text": "Das Buch kostet sechzehn Euro.",
              "hr": "Knjiga košta šesnaest eura."
            }
          ]
        },
        {
          "id": "de-m02-4",
          "german": "zwanzig, dreißig, vierzig, fünfzig",
          "meta": "20, 30, 40, 50",
          "pronunciationHr": "cvancig, drajsig, fircig, fünfcig",
          "translationHr": "Desetice (20 – 50)",
          "exampleGerman": "einundzwanzig (21), fünfunddreißig (35)",
          "exampleHr": "Jedinica + und + desetica.",
          "note": "Samo 30 završava na -ßig, sve ostale na -zig (sechzig, siebzig, achtzig, neunzig).",
          "examples": [
            {
              "text": "einundzwanzig (21), fünfunddreißig (35)",
              "hr": "Jedinica + und + desetica."
            },
            {
              "text": "Ich bin dreißig Jahre alt.",
              "hr": "Imam trideset godina."
            },
            {
              "text": "Der Bus kommt in zwanzig Minuten.",
              "hr": "Autobus dolazi za dvadeset minuta."
            }
          ]
        },
        {
          "id": "de-m02-5",
          "german": "hundert / tausend",
          "meta": "100 / 1.000",
          "pronunciationHr": "hundert / tauzent",
          "translationHr": "Sto / Tisuću",
          "exampleGerman": "Das kostet zweihundert Euro.",
          "exampleHr": "To košta dvjesto eura.",
          "note": "Brojevi se u njemačkom pišu kao jedna duga riječ.",
          "examples": [
            {
              "text": "Das kostet zweihundert Euro.",
              "hr": "To košta dvjesto eura."
            },
            {
              "text": "Die Jacke kostet hundert Euro.",
              "hr": "Jakna košta sto eura."
            },
            {
              "text": "In dieser Stadt wohnen tausend Studenten.",
              "hr": "U ovom gradu živi tisuću studenata."
            }
          ]
        },
        {
          "id": "de-m02-6",
          "german": "Wie spät ist es?",
          "meta": "Vrijeme (sat)",
          "pronunciationHr": "vi špet ist es",
          "translationHr": "Koliko je sati?",
          "exampleGerman": "Es ist acht Uhr dreißig.",
          "exampleHr": "Osam i trideset je (službeno).",
          "note": "Može i: Wie viel Uhr ist es?",
          "examples": [
            {
              "text": "Es ist acht Uhr dreißig.",
              "hr": "Osam i trideset je (službeno)."
            },
            {
              "text": "Entschuldigung, wie spät ist es jetzt?",
              "hr": "Oprostite, koliko je sada sati?"
            },
            {
              "text": "Es ist genau zwölf Uhr mittags.",
              "hr": "Točno je dvanaest sati u podne."
            }
          ]
        },
        {
          "id": "de-m02-7",
          "german": "halb / Viertel nach / Viertel vor",
          "meta": "Govorno vrijeme",
          "pronunciationHr": "halp / firtel nah / firtel for",
          "translationHr": "Pola / Kvarat poslije / Kvarat do",
          "exampleGerman": "Es ist halb vier (3:30). / Viertel nach fünf (5:15).",
          "exampleHr": "Pola četiri je (3:30). / Pet i petnaest je.",
          "note": "Viertel vor sechs = 5:45 (petnaest do šest).",
          "examples": [
            {
              "text": "Es ist halb vier (3:30). / Viertel nach fünf (5:15).",
              "hr": "Pola četiri je (3:30). / Pet i petnaest je."
            },
            {
              "text": "Es ist Viertel nach neun.",
              "hr": "Devet sati i petnaest minuta je."
            },
            {
              "text": "Der Zug fährt um Viertel vor sieben ab.",
              "hr": "Vlak polazi u šest i četrdeset pet."
            }
          ]
        },
        {
          "id": "de-m02-8",
          "german": "Montag, Dienstag, Mittwoch, Donnerstag",
          "meta": "Pon – Čet (svi su der)",
          "pronunciationHr": "montak, dinstak, mitvoh, donerstak",
          "translationHr": "Ponedjeljak, utorak, srijeda, četvrtak",
          "exampleGerman": "Am Montag arbeite ich.",
          "exampleHr": "U ponedjeljak radim.",
          "note": "Uz dane u tjednu uvijek ide prijedlog 'am' (am Montag).",
          "examples": [
            {
              "text": "Am Montag arbeite ich.",
              "hr": "U ponedjeljak radim."
            },
            {
              "text": "Hast du am Dienstag Zeit?",
              "hr": "Imaš li vremena u utorak?"
            },
            {
              "text": "Am Donnerstag habe ich einen Deutschkurs.",
              "hr": "U četvrtak imam tečaj njemačkog."
            }
          ]
        },
        {
          "id": "de-m02-9",
          "german": "Freitag, Samstag, Sonntag",
          "meta": "Pet – Ned (svi su der)",
          "pronunciationHr": "frajtak, zamstak, zontak",
          "translationHr": "Petak, subota, nedjelja",
          "exampleGerman": "Am Wochenende habe ich frei.",
          "exampleHr": "Za vikend sam slobodan.",
          "note": "das Wochenende = vikend.",
          "examples": [
            {
              "text": "Am Wochenende habe ich frei.",
              "hr": "Za vikend sam slobodan."
            },
            {
              "text": "Am Freitagabend gehen wir ins Restaurant.",
              "hr": "U petak navečer idemo u restoran."
            },
            {
              "text": "Am Sonntag arbeite ich nicht.",
              "hr": "U nedjelju ne radim."
            }
          ]
        },
        {
          "id": "de-m02-10",
          "german": "heute / morgen / gestern",
          "meta": "Prilozi za vrijeme",
          "pronunciationHr": "hojte / morgen / gestern",
          "translationHr": "Danas / Sutra / Jučer",
          "exampleGerman": "Heute ist schönes Wetter.",
          "exampleHr": "Danas je lijepo vrijeme.",
          "note": "Pazi: 'morgen' (malo m) = sutra; 'der Morgen' (veliko M) = jutro.",
          "examples": [
            {
              "text": "Heute ist schönes Wetter.",
              "hr": "Danas je lijepo vrijeme."
            },
            {
              "text": "Morgen habe ich leider keine Zeit.",
              "hr": "Sutra nažalost nemam vremena."
            },
            {
              "text": "Gestern war ich den ganzen Tag zu Hause.",
              "hr": "Jučer sam cijeli dan bio kod kuće."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m02-1",
          "type": "multiple_choice",
          "question": "Koji je broj 'vierunddreißig'?",
          "options": [
            "43",
            "34",
            "44",
            "24"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m02-2",
          "type": "multiple_choice",
          "question": "Koliko je sati kad netko kaže 'Es ist halb sieben'?",
          "options": [
            "7:30",
            "6:30",
            "6:15",
            "7:15"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m02-3",
          "type": "listening",
          "audioText": "Am Freitag habe ich frei",
          "question": "Poslušaj i odaberi točan prijevod:",
          "options": [
            "U ponedjeljak radim",
            "U petak sam slobodan",
            "Sutra je nedjelja",
            "Tečaj počinje u 10"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m02-4",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Koliko je sati?'",
          "blocks": [
            "Wie",
            "spät",
            "ist",
            "es?"
          ],
          "correctOrder": [
            "Wie",
            "spät",
            "ist",
            "es?"
          ]
        },
        {
          "id": "q-de-m02-5",
          "type": "multiple_choice",
          "question": "Koji prijedlog ide ispred dana u tjednu (npr. 'u srijedu')?",
          "options": [
            "in",
            "um",
            "am",
            "auf"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m02-6",
          "type": "multiple_choice",
          "question": "Koliko je sati kad Nijemac kaže 'Es ist Viertel nach neun'?",
          "options": [
            "08:45",
            "09:15",
            "09:30",
            "09:45"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m02-7",
          "type": "listening",
          "audioText": "Der Bus kommt in zwanzig Minuten",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Autobus dolazi za dvadeset minuta",
            "Film počinje u osam sati",
            "Sutra nažalost nemam vremena",
            "Knjiga košta šesnaest eura"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m02-8",
          "type": "listening",
          "audioText": "Am Sonntag arbeite ich nicht",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "U ponedjeljak imam tečaj",
            "U nedjelju ne radim",
            "U petak idemo u restoran",
            "Jučer sam bio kod kuće"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m02-9",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Imaš li vremena u utorak?'",
          "blocks": [
            "Hast",
            "du",
            "am",
            "Dienstag",
            "Zeit?"
          ],
          "correctOrder": [
            "Hast",
            "du",
            "am",
            "Dienstag",
            "Zeit?"
          ]
        },
        {
          "id": "q-de-m02-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Film počinje u osam sati'",
          "blocks": [
            "Der",
            "Film",
            "beginnt",
            "um",
            "acht",
            "Uhr"
          ],
          "correctOrder": [
            "Der",
            "Film",
            "beginnt",
            "um",
            "acht",
            "Uhr"
          ]
        }
      ]
    },
    {
      "id": "de-a1-m03",
      "code": "DE_M03",
      "order": 3,
      "title": "Članovi (der / die / das), množina i negacija",
      "description": "Određeni i neodređeni članovi, svakodnevni predmeti, množina i razlika nicht vs kein.",
      "introHr": "U njemačkom se SVE imenice pišu velikim početnim slovom i uvijek ih treba učiti zajedno s članom: der (muški), die (ženski), das (srednji). U množini sve imenice imaju član 'die'. Za negaciju imenica koristi se 'kein/keine', a za glagole i pridjeve 'nicht'.",
      "items": [
        {
          "id": "de-m03-1",
          "german": "der / die / das",
          "meta": "Određeni članovi [M / F / N]",
          "pronunciationHr": "der / di / das",
          "translationHr": "Taj / Ta / To (određeni član)",
          "exampleGerman": "der Tisch, die Lampe, das Buch",
          "exampleHr": "stol (m), lampa (ž), knjiga (s)",
          "note": "Rod u njemačkom se često ne poklapa s hrvatskim (npr. das Mädchen = djevojčica, srednji rod).",
          "examples": [
            {
              "text": "der Tisch, die Lampe, das Buch",
              "hr": "stol (m), lampa (ž), knjiga (s)"
            },
            {
              "text": "Die Lampe ist neu, aber der Tisch ist alt.",
              "hr": "Lampa je nova, ali stol je star."
            },
            {
              "text": "Wo ist das Fenster? – Dort links.",
              "hr": "Gdje je prozor? – Tamo lijevo."
            }
          ]
        },
        {
          "id": "de-m03-2",
          "german": "ein / eine / ein",
          "meta": "Neodređeni članovi [M / F / N]",
          "pronunciationHr": "ajn / ajne / ajn",
          "translationHr": "Jedan / Jedna / Jedno (neki)",
          "exampleGerman": "Das ist ein Stuhl und eine Tasche.",
          "exampleHr": "Ovo je stolica i torba.",
          "note": "U množini ne postoji neodređeni član.",
          "examples": [
            {
              "text": "Das ist ein Stuhl und eine Tasche.",
              "hr": "Ovo je stolica i torba."
            },
            {
              "text": "Ist das eine Katze? – Nein, das ist ein Hund.",
              "hr": "Je li to mačka? – Ne, to je pas."
            },
            {
              "text": "Ich suche ein Hotel im Zentrum.",
              "hr": "Tražim hotel u centru."
            }
          ]
        },
        {
          "id": "de-m03-3",
          "german": "der Tisch, -e / der Stuhl, -̈e",
          "meta": "[M] Množina: die Tische, die Stühle",
          "pronunciationHr": "tiš / štul",
          "translationHr": "Stol / Stolica",
          "exampleGerman": "Der Tisch ist groß.",
          "exampleHr": "Stol je velik.",
          "note": "U rječniku '-̈e' znači da samoglasnik dobiva umlaut + e.",
          "examples": [
            {
              "text": "Der Tisch ist groß.",
              "hr": "Stol je velik."
            },
            {
              "text": "Der Tisch ist sehr groß.",
              "hr": "Stol je jako velik."
            },
            {
              "text": "Ist dieser Stuhl noch frei?",
              "hr": "Je li ova stolica još slobodna?"
            }
          ]
        },
        {
          "id": "de-m03-4",
          "german": "das Haus, -̈er / das Zimmer, -",
          "meta": "[N] Množina: die Häuser, die Zimmer",
          "pronunciationHr": "haus / cimer",
          "translationHr": "Kuća / Soba",
          "exampleGerman": "Das Haus hat vier Zimmer.",
          "exampleHr": "Kuća ima četiri sobe.",
          "note": "Oznaka '-' znači da je množina ista kao jednina (samo s članom die).",
          "examples": [
            {
              "text": "Das Haus hat vier Zimmer.",
              "hr": "Kuća ima četiri sobe."
            },
            {
              "text": "Mein Zimmer ist klein, aber hell.",
              "hr": "Moja soba je mala, ali svijetla."
            },
            {
              "text": "Wohnen Sie in einem Haus?",
              "hr": "Živite li u kući?"
            }
          ]
        },
        {
          "id": "de-m03-5",
          "german": "die Wohnung, -en / die Küche, -n",
          "meta": "[F] Množina: die Wohnungen, die Küchen",
          "pronunciationHr": "vonung / kühe",
          "translationHr": "Stan / Kuhinja",
          "exampleGerman": "Die Wohnung ist neu und hell.",
          "exampleHr": "Stan je nov i svijetao.",
          "note": "Imenice koje završavaju na -ung uvijek su ženskog roda (die).",
          "examples": [
            {
              "text": "Die Wohnung ist neu und hell.",
              "hr": "Stan je nov i svijetao."
            },
            {
              "text": "Unsere Küche ist modern und groß.",
              "hr": "Naša kuhinja je moderna i velika."
            },
            {
              "text": "Die Wohnung liegt im dritten Stock.",
              "hr": "Stan se nalazi na trećem katu."
            }
          ]
        },
        {
          "id": "de-m03-6",
          "german": "das Buch, -̈er / das Handy, -s",
          "meta": "[N] Množina: die Bücher, die Handys",
          "pronunciationHr": "buh / hendi",
          "translationHr": "Knjiga / Mobitel",
          "exampleGerman": "Wo ist mein Handy?",
          "exampleHr": "Gdje je moj mobitel?",
          "note": "Strane riječi u množini najčešće dobivaju -s.",
          "examples": [
            {
              "text": "Wo ist mein Handy?",
              "hr": "Gdje je moj mobitel?"
            },
            {
              "text": "Wo ist mein Handy? Ich finde es nicht.",
              "hr": "Gdje je moj mobitel? Ne mogu ga pronaći."
            },
            {
              "text": "Liest du gern ein gutes Buch?",
              "hr": "Čitaš li rado dobru knjigu?"
            }
          ]
        },
        {
          "id": "de-m03-7",
          "german": "der Schlüssel, - / die Tasche, -n",
          "meta": "[M] / [F]",
          "pronunciationHr": "šlüsel / taše",
          "translationHr": "Ključ / Torba",
          "exampleGerman": "Der Schlüssel ist in der Tasche.",
          "exampleHr": "Ključ je u torbi.",
          "note": "Svakodnevni predmeti koje često tražiš.",
          "examples": [
            {
              "text": "Der Schlüssel ist in der Tasche.",
              "hr": "Ključ je u torbi."
            },
            {
              "text": "Hast du den Schlüssel dabei?",
              "hr": "Imaš li ključ sa sobom?"
            },
            {
              "text": "Die Tasche ist heute sehr schwer.",
              "hr": "Torba je danas jako teška."
            }
          ]
        },
        {
          "id": "de-m03-8",
          "german": "kein / keine",
          "meta": "Negacija imenica",
          "pronunciationHr": "kajn / kajne",
          "translationHr": "Nijedan / Nema (ispred imenice)",
          "exampleGerman": "Ich habe kein Auto. / Ich habe keine Zeit.",
          "exampleHr": "Nemam auto. / Nemam vremena.",
          "note": "kein ide uz muški i srednji rod, keine uz ženski rod i množinu.",
          "examples": [
            {
              "text": "Ich habe kein Auto. / Ich habe keine Zeit.",
              "hr": "Nemam auto. / Nemam vremena."
            },
            {
              "text": "Ich habe kein Auto und kein Fahrrad.",
              "hr": "Nemam auto ni bicikl."
            },
            {
              "text": "Er trinkt keine Milch zum Kaffee.",
              "hr": "On ne pije mlijeko uz kavu."
            }
          ]
        },
        {
          "id": "de-m03-9",
          "german": "nicht",
          "meta": "Negacija glagola i pridjeva",
          "pronunciationHr": "niht",
          "translationHr": "Ne (ispred pridjeva ili na kraju za glagol)",
          "exampleGerman": "Das ist nicht teuer. / Ich komme heute nicht.",
          "exampleHr": "To nije skupo. / Danas ne dolazim.",
          "note": "Nikad ne koristi 'nicht ein' – uvijek reci 'kein'!",
          "examples": [
            {
              "text": "Das ist nicht teuer. / Ich komme heute nicht.",
              "hr": "To nije skupo. / Danas ne dolazim."
            },
            {
              "text": "Ich wohne nicht in Berlin, sondern in Wien.",
              "hr": "Ne živim u Berlinu, nego u Beču."
            },
            {
              "text": "Das Wetter ist heute nicht warm.",
              "hr": "Vrijeme danas nije toplo."
            }
          ]
        },
        {
          "id": "de-m03-10",
          "german": "Das ist... / Das sind...",
          "meta": "Jednina / Množina",
          "pronunciationHr": "das ist / das zint",
          "translationHr": "Ovo je... / Ovo su...",
          "exampleGerman": "Das sind meine Bücher.",
          "exampleHr": "Ovo su moje knjige.",
          "note": "Jednostavna struktura za pokazivanje predmeta.",
          "examples": [
            {
              "text": "Das sind meine Bücher.",
              "hr": "Ovo su moje knjige."
            },
            {
              "text": "Sind das deine Bücher? – Ja, das sind meine.",
              "hr": "Jesu li to tvoje knjige? – Da, to su moje."
            },
            {
              "text": "Das ist mein neuer Kollege aus Graz.",
              "hr": "Ovo je moj novi kolega iz Graza."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m03-1",
          "type": "multiple_choice",
          "question": "Koji je član u množini za SVE imenice u njemačkom?",
          "options": [
            "der",
            "die",
            "das",
            "ein"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m03-2",
          "type": "multiple_choice",
          "question": "Kako se ispravno kaže 'Nemam vremena' (die Zeit)?",
          "options": [
            "Ich habe nicht Zeit",
            "Ich habe kein Zeit",
            "Ich habe keine Zeit",
            "Ich bin keine Zeit"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m03-3",
          "type": "listening",
          "audioText": "Die Wohnung ist neu und hell",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Kuća ima četiri sobe",
            "Stan je nov i svijetao",
            "Stol je velik",
            "To nije skupo"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m03-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'To nije skupo'",
          "blocks": [
            "Das",
            "ist",
            "nicht",
            "teuer"
          ],
          "correctOrder": [
            "Das",
            "ist",
            "nicht",
            "teuer"
          ]
        },
        {
          "id": "q-de-m03-5",
          "type": "multiple_choice",
          "question": "Kojeg su roda u njemačkom uvijek imenice koje završavaju na '-ung' (npr. Wohnung)?",
          "options": [
            "Muškog (der)",
            "Ženskog (die)",
            "Srednjeg (das)",
            "Nemaju rod"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m03-6",
          "type": "multiple_choice",
          "question": "Kada za negaciju koristiš 'kein/keine', a ne 'nicht'?",
          "options": [
            "Ispred pridjeva",
            "Ispred imenica s neodređenim ili bez člana",
            "Ispred glagola",
            "Samo u pitanjima"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m03-7",
          "type": "listening",
          "audioText": "Unsere Küche ist modern und groß",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Moja soba je mala i svijetla",
            "Naša kuhinja je moderna i velika",
            "Torba je danas jako teška",
            "Stol je jako velik"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m03-8",
          "type": "listening",
          "audioText": "Ich habe kein Auto und kein Fahrrad",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Imam novi auto i bicikl",
            "Nemam auto ni bicikl",
            "Ne živim u Berlinu",
            "Gdje je moj mobitel?"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m03-9",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Je li ova stolica još slobodna?'",
          "blocks": [
            "Ist",
            "dieser",
            "Stuhl",
            "noch",
            "frei?"
          ],
          "correctOrder": [
            "Ist",
            "dieser",
            "Stuhl",
            "noch",
            "frei?"
          ]
        },
        {
          "id": "q-de-m03-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Vrijeme danas nije toplo'",
          "blocks": [
            "Das",
            "Wetter",
            "ist",
            "heute",
            "nicht",
            "warm"
          ],
          "correctOrder": [
            "Das",
            "Wetter",
            "ist",
            "heute",
            "nicht",
            "warm"
          ]
        }
      ]
    },
    {
      "id": "de-a1-m04",
      "code": "DE_M04",
      "order": 4,
      "title": "Osnovni glagoli i sadašnje vrijeme (Präsens)",
      "description": "Glagoli sein i haben, pravilna konjugacija i najvažniji A1 glagoli.",
      "introHr": "U njemačkom glagoli u infinitivu završavaju na -en (npr. machen). Za sadašnje vrijeme makni -en i dodaj nastavke: ich -e, du -st, er/sie/es -t, wir -en, ihr -t, sie/Sie -en. U izjavnoj rečenici konjugirani glagol je UVIJEK na 2. mjestu!",
      "items": [
        {
          "id": "de-m04-1",
          "german": "sein (bin, bist, ist, sind, seid, sind)",
          "meta": "Biti (nepravilan)",
          "pronunciationHr": "zajn (bin, bist, ist...)",
          "translationHr": "Biti",
          "exampleGerman": "Ich bin müde. Wir sind zu Hause.",
          "exampleHr": "Umoran sam. Kod kuće smo.",
          "note": "Najvažniji glagol u njemačkom – treba ga naučiti napamet.",
          "examples": [
            {
              "text": "Ich bin müde. Wir sind zu Hause.",
              "hr": "Umoran sam. Kod kuće smo."
            },
            {
              "text": "Bist du heute Abend zu Hause?",
              "hr": "Jesi li večeras kod kuće?"
            },
            {
              "text": "Wir sind Studenten aus Kroatien.",
              "hr": "Mi smo studenti iz Hrvatske."
            }
          ]
        },
        {
          "id": "de-m04-2",
          "german": "haben (habe, hast, hat, haben, habt, haben)",
          "meta": "Imati (nepravilan u 2. i 3. licu)",
          "pronunciationHr": "haben (habe, hast, hat...)",
          "translationHr": "Imati",
          "exampleGerman": "Hast du heute Zeit?",
          "exampleHr": "Imaš li danas vremena?",
          "note": "U 'du hast' i 'er/sie/es hat' nestaje slovo 'b'.",
          "examples": [
            {
              "text": "Hast du heute Zeit?",
              "hr": "Imaš li danas vremena?"
            },
            {
              "text": "Hast du morgen Nachmittag Zeit?",
              "hr": "Imaš li sutra popodne vremena?"
            },
            {
              "text": "Sie hat zwei Kinder und einen Hund.",
              "hr": "Ona ima dvoje djece i psa."
            }
          ]
        },
        {
          "id": "de-m04-3",
          "german": "machen / arbeiten",
          "meta": "ich mache / ich arbeite, du arbeitest",
          "pronunciationHr": "mahen / arbajten",
          "translationHr": "Raditi (činiti) / Raditi (posao)",
          "exampleGerman": "Was machst du? – Ich arbeite am Computer.",
          "exampleHr": "Što radiš? – Radim na računalu.",
          "note": "Kad osnova završava na -t ili -d (arbeit-), ubacuje se -e- radi lakšeg izgovora (arbeitest, arbeitet).",
          "examples": [
            {
              "text": "Was machst du? – Ich arbeite am Computer.",
              "hr": "Što radiš? – Radim na računalu."
            },
            {
              "text": "Was machst du am Wochenende?",
              "hr": "Što radiš za vikend?"
            },
            {
              "text": "Er arbeitet nicht am Samstag.",
              "hr": "On ne radi u subotu."
            }
          ]
        },
        {
          "id": "de-m04-4",
          "german": "gehen / kommen",
          "meta": "ich gehe / ich komme",
          "pronunciationHr": "geen / komen",
          "translationHr": "Ići / Dolaziti",
          "exampleGerman": "Ich gehe nach Hause.",
          "exampleHr": "Idem kući.",
          "note": "nach Hause = kući (smjer); zu Hause = kod kuće (mjesto).",
          "examples": [
            {
              "text": "Ich gehe nach Hause.",
              "hr": "Idem kući."
            },
            {
              "text": "Wann kommst du nach Hause?",
              "hr": "Kada dolaziš kući?"
            },
            {
              "text": "Wir gehen heute Abend zusammen ins Kino.",
              "hr": "Večeras idemo zajedno u kino."
            }
          ]
        },
        {
          "id": "de-m04-5",
          "german": "wohnen / lernen",
          "meta": "ich wohne / ich lerne",
          "pronunciationHr": "vonen / lernen",
          "translationHr": "Stanovati (živjeti) / Učiti",
          "exampleGerman": "Ich lerne jeden Tag Deutsch.",
          "exampleHr": "Svaki dan učim njemački.",
          "note": "Potpuno pravilni glagoli.",
          "examples": [
            {
              "text": "Ich lerne jeden Tag Deutsch.",
              "hr": "Svaki dan učim njemački."
            },
            {
              "text": "Wo wohnen deine Eltern?",
              "hr": "Gdje žive tvoji roditelji?"
            },
            {
              "text": "Wir lernen zusammen neue Wörter.",
              "hr": "Zajedno učimo nove riječi."
            }
          ]
        },
        {
          "id": "de-m04-6",
          "german": "sprechen (du sprichst, er spricht)",
          "meta": "Promjena e → i",
          "pronunciationHr": "šprehen (šprihst, špriht)",
          "translationHr": "Govoriti",
          "exampleGerman": "Er spricht sehr gut Englisch.",
          "exampleHr": "On govori jako dobro engleski.",
          "note": "Kod jakih glagola samoglasnik se mijenja samo u 2. i 3. licu jednine (du, er/sie/es).",
          "examples": [
            {
              "text": "Er spricht sehr gut Englisch.",
              "hr": "On govori jako dobro engleski."
            },
            {
              "text": "Sprichst du auch Italienisch?",
              "hr": "Govoriš li i talijanski?"
            },
            {
              "text": "Meine Schwester spricht drei Sprachen.",
              "hr": "Moja sestra govori tri jezika."
            }
          ]
        },
        {
          "id": "de-m04-7",
          "german": "essen (du isst, er isst) / trinken",
          "meta": "e → i / pravilan",
          "pronunciationHr": "esen / trinken",
          "translationHr": "Jesti / Piti",
          "exampleGerman": "Ich esse Brot und trinke Kaffee.",
          "exampleHr": "Jedem kruh i pijem kavu.",
          "note": "du isst i er isst imaju isti oblik.",
          "examples": [
            {
              "text": "Ich esse Brot und trinke Kaffee.",
              "hr": "Jedem kruh i pijem kavu."
            },
            {
              "text": "Was isst du gern zum Frühstück?",
              "hr": "Što rado jedeš za doručak?"
            },
            {
              "text": "Er trinkt morgens immer schwarzen Kaffee.",
              "hr": "On ujutro uvijek pije crnu kavu."
            }
          ]
        },
        {
          "id": "de-m04-8",
          "german": "lesen (du liest, er liest) / sehen (sieht)",
          "meta": "Promjena e → ie",
          "pronunciationHr": "lezen (list) / zeen (zit)",
          "translationHr": "Čitati / Vidjeti (gledati)",
          "exampleGerman": "Sie liest gern Bücher.",
          "exampleHr": "Ona rado čita knjige.",
          "note": "gern = rado (koristi se za izražavanje da nešto voliš raditi).",
          "examples": [
            {
              "text": "Sie liest gern Bücher.",
              "hr": "Ona rado čita knjige."
            },
            {
              "text": "Liest du morgens die Zeitung?",
              "hr": "Čitaš li ujutro novine?"
            },
            {
              "text": "Er sieht am Abend gern einen Film.",
              "hr": "On navečer rado gleda film."
            }
          ]
        },
        {
          "id": "de-m04-9",
          "german": "fahren (du fährst, er fährt)",
          "meta": "Promjena a → ä",
          "pronunciationHr": "faren (ferst, fert)",
          "translationHr": "Voziti / Putovati (vozilom)",
          "exampleGerman": "Wir fahren mit dem Zug nach Berlin.",
          "exampleHr": "Putujemo vlakom u Berlin.",
          "note": "Isto pravilo a → ä ima glagol 'schlafen' (spavati: du schläfst).",
          "examples": [
            {
              "text": "Wir fahren mit dem Zug nach Berlin.",
              "hr": "Putujemo vlakom u Berlin."
            },
            {
              "text": "Fährst du mit dem Bus zur Arbeit?",
              "hr": "Ideš li autobusom na posao?"
            },
            {
              "text": "Am Samstag fährt sie nach Salzburg.",
              "hr": "U subotu ona putuje u Salzburg."
            }
          ]
        },
        {
          "id": "de-m04-10",
          "german": "verstehen / wissen (ich weiß)",
          "meta": "pravilan / nepravilan",
          "pronunciationHr": "feršteen / visen (vajs)",
          "translationHr": "Razumjeti / Znati",
          "exampleGerman": "Ich verstehe das nicht. / Ich weiß es nicht.",
          "exampleHr": "Ne razumijem to. / Ne znam.",
          "note": "wissen: ich weiß, du weißt, er weiß, wir wissen.",
          "examples": [
            {
              "text": "Ich verstehe das nicht. / Ich weiß es nicht.",
              "hr": "Ne razumijem to. / Ne znam."
            },
            {
              "text": "Verstehst du diese Frage? – Nein, leider nicht.",
              "hr": "Razumiješ li ovo pitanje? – Ne, nažalost ne."
            },
            {
              "text": "Ich weiß nicht, wo der Bahnhof ist.",
              "hr": "Ne znam gdje je kolodvor."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m04-1",
          "type": "multiple_choice",
          "question": "Kako glasi 3. lice jednine (er/sie/es) glagola 'sprechen' (govoriti)?",
          "options": [
            "sprecht",
            "spricht",
            "sprechen",
            "sprach"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m04-2",
          "type": "multiple_choice",
          "question": "Koja je razlika između 'nach Hause' i 'zu Hause'?",
          "options": [
            "Nema razlike",
            "nach Hause = kući (kretanje), zu Hause = kod kuće (mjesto)",
            "nach Hause = kod kuće, zu Hause = kući",
            "nach Hause je samo za množinu"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m04-3",
          "type": "listening",
          "audioText": "Ich lerne jeden Tag Deutsch",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Svaki dan pijem kavu",
            "Svaki dan učim njemački",
            "Putujemo vlakom u Berlin",
            "Ne razumijem to"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m04-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'On govori jako dobro engleski'",
          "blocks": [
            "Er",
            "spricht",
            "sehr",
            "gut",
            "Englisch"
          ],
          "correctOrder": [
            "Er",
            "spricht",
            "sehr",
            "gut",
            "Englisch"
          ]
        },
        {
          "id": "q-de-m04-5",
          "type": "multiple_choice",
          "question": "Kako se kaže 'Ne znam' na njemačkom?",
          "options": [
            "Ich verstehe nicht",
            "Ich weiß es nicht",
            "Ich habe es nicht",
            "Ich bin nicht"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m04-6",
          "type": "multiple_choice",
          "question": "Kako glasi 2. lice jednine (du) glagola 'fahren' (voziti se)?",
          "options": [
            "fahrst",
            "fährst",
            "fährt",
            "fahren"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m04-7",
          "type": "listening",
          "audioText": "Meine Schwester spricht drei Sprachen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Moja sestra govori tri jezika",
            "Moj brat uči njemački svaki dan",
            "Večeras idemo zajedno u kino",
            "Ne znam gdje je kolodvor"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m04-8",
          "type": "listening",
          "audioText": "Er trinkt morgens immer schwarzen Kaffee",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Ujutro rado jede pecivo",
            "Ujutro uvijek pije crnu kavu",
            "Navečer rado gleda film",
            "Subotom putuje u Salzburg"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m04-9",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Kada dolaziš kući?'",
          "blocks": [
            "Wann",
            "kommst",
            "du",
            "nach",
            "Hause?"
          ],
          "correctOrder": [
            "Wann",
            "kommst",
            "du",
            "nach",
            "Hause?"
          ]
        },
        {
          "id": "q-de-m04-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Ne znam gdje je kolodvor'",
          "blocks": [
            "Ich",
            "weiß",
            "nicht,",
            "wo",
            "der",
            "Bahnhof",
            "ist"
          ],
          "correctOrder": [
            "Ich",
            "weiß",
            "nicht,",
            "wo",
            "der",
            "Bahnhof",
            "ist"
          ]
        }
      ]
    },
    {
      "id": "de-a1-m05",
      "code": "DE_M05",
      "order": 5,
      "title": "Obitelj, ljudi i opisivanje",
      "description": "Članovi obitelji, posvojne zamjenice, osnovni pridjevi i zanimanja.",
      "introHr": "Posvojne zamjenice (mein, dein...) dobivaju nastavak '-e' ispred imenica ženskog roda i u množini (npr. mein Vater, ali meine Mutter i meine Eltern). Pridjevi koji stoje na kraju rečenice iza glagola 'sein' ne mijenjaju oblik.",
      "items": [
        {
          "id": "de-m05-1",
          "german": "die Familie, -n / die Eltern (Pl.)",
          "meta": "[F] / [Pl.]",
          "pronunciationHr": "familije / eltern",
          "translationHr": "Obitelj / Roditelji",
          "exampleGerman": "Meine Familie ist groß.",
          "exampleHr": "Moja obitelj je velika.",
          "note": "'Eltern' se uvijek koristi u množini.",
          "examples": [
            {
              "text": "Meine Familie ist groß.",
              "hr": "Moja obitelj je velika."
            },
            {
              "text": "Wo wohnen deine Eltern jetzt?",
              "hr": "Gdje sada žive tvoji roditelji?"
            },
            {
              "text": "Am Sonntag besuche ich meine Familie.",
              "hr": "U nedjelju posjećujem svoju obitelj."
            }
          ]
        },
        {
          "id": "de-m05-2",
          "german": "die Mutter, -̈ / der Vater, -̈",
          "meta": "[F] / [M]",
          "pronunciationHr": "muter / fater",
          "translationHr": "Majka / Otac",
          "exampleGerman": "Mein Vater arbeitet als Ingenieur.",
          "exampleHr": "Moj otac radi kao inženjer.",
          "note": "Neformalno: Mama / Papa.",
          "examples": [
            {
              "text": "Mein Vater arbeitet als Ingenieur.",
              "hr": "Moj otac radi kao inženjer."
            },
            {
              "text": "Meine Mutter kocht wirklich fantastisch.",
              "hr": "Moja majka kuha stvarno fantastično."
            },
            {
              "text": "Kommt dein Vater heute auch mit?",
              "hr": "Ide li danas i tvoj otac s nama?"
            }
          ]
        },
        {
          "id": "de-m05-3",
          "german": "der Bruder, -̈ / die Schwester, -n",
          "meta": "[M] / [F]",
          "pronunciationHr": "bruder / švester",
          "translationHr": "Brat / Sestra",
          "exampleGerman": "Ich habe einen Bruder und eine Schwester.",
          "exampleHr": "Imam brata i sestru.",
          "note": "die Geschwister (Pl.) = braća i sestre.",
          "examples": [
            {
              "text": "Ich habe einen Bruder und eine Schwester.",
              "hr": "Imam brata i sestru."
            },
            {
              "text": "Hast du Geschwister? – Nein, ich bin Einzelkind.",
              "hr": "Imaš li braće ili sestara? – Ne, jedinac sam."
            },
            {
              "text": "Meine Schwester studiert in Wien.",
              "hr": "Moja sestra studira u Beču."
            }
          ]
        },
        {
          "id": "de-m05-4",
          "german": "der Freund, -e / die Freundin, -nen",
          "meta": "[M] / [F]",
          "pronunciationHr": "frojnt / frojndin",
          "translationHr": "Prijatelj (dečko) / Prijateljica (cura)",
          "exampleGerman": "Das ist mein guter Freund.",
          "exampleHr": "Ovo je moj dobar prijatelj.",
          "note": "'mein Freund' često znači 'moj dečko'; za prijatelja se kaže 'ein Freund von mir'.",
          "examples": [
            {
              "text": "Das ist mein guter Freund.",
              "hr": "Ovo je moj dobar prijatelj."
            },
            {
              "text": "Meine Freundin kommt am Freitag zu Besuch.",
              "hr": "Moja prijateljica (cura) dolazi u petak u posjet."
            },
            {
              "text": "Hast du viele Freunde in dieser Stadt?",
              "hr": "Imaš li mnogo prijatelja u ovom gradu?"
            }
          ]
        },
        {
          "id": "de-m05-5",
          "german": "mein / dein / sein / ihr / unser",
          "meta": "Posvojne zamjenice",
          "pronunciationHr": "majn / dajn / zajn / ir / unzer",
          "translationHr": "Moj / Tvoj / Njegov / Njezin / Naš",
          "exampleGerman": "Ist das deine Tasche?",
          "exampleHr": "Je li to tvoja torba?",
          "note": "Za ženski rod i množinu dodaje se -e (meine, deine, seine, ihre, unsere).",
          "examples": [
            {
              "text": "Ist das deine Tasche?",
              "hr": "Je li to tvoja torba?"
            },
            {
              "text": "Unser Haus ist nicht weit vom Park.",
              "hr": "Naša kuća nije daleko od parka."
            },
            {
              "text": "Sein Bruder arbeitet in München.",
              "hr": "Njegov brat radi u Münchenu."
            }
          ]
        },
        {
          "id": "de-m05-6",
          "german": "groß / klein",
          "meta": "Pridjevi",
          "pronunciationHr": "gros / klajn",
          "translationHr": "Velik (visok) / Malen (nizak)",
          "exampleGerman": "Mein Bruder ist sehr groß.",
          "exampleHr": "Moj brat je jako visok.",
          "note": "Koristi se i za predmete i za visinu ljudi.",
          "examples": [
            {
              "text": "Mein Bruder ist sehr groß.",
              "hr": "Moj brat je jako visok."
            },
            {
              "text": "Ist die Wohnung groß oder klein?",
              "hr": "Je li stan velik ili malen?"
            },
            {
              "text": "Das kleine Café nebenan ist sehr gemütlich.",
              "hr": "Mali kafić pored je jako ugodan."
            }
          ]
        },
        {
          "id": "de-m05-7",
          "german": "gut / schlecht",
          "meta": "Pridjevi",
          "pronunciationHr": "gut / šleht",
          "translationHr": "Dobar / Loš",
          "exampleGerman": "Der Film ist wirklich gut.",
          "exampleHr": "Film je stvarno dobar.",
          "note": "wirklich = stvarno, zaista.",
          "examples": [
            {
              "text": "Der Film ist wirklich gut.",
              "hr": "Film je stvarno dobar."
            },
            {
              "text": "Das Wetter ist heute leider sehr schlecht.",
              "hr": "Vrijeme je danas nažalost jako loše."
            },
            {
              "text": "Ist das Restaurant gut? – Ja, sehr gut!",
              "hr": "Je li restoran dobar? – Da, jako dobar!"
            }
          ]
        },
        {
          "id": "de-m05-8",
          "german": "neu / alt / jung",
          "meta": "Pridjevi",
          "pronunciationHr": "noj / alt / jung",
          "translationHr": "Nov / Star / Mlad",
          "exampleGerman": "Wie alt bist du? – Ich bin zwanzig Jahre alt.",
          "exampleHr": "Koliko imaš godina? – Imam dvadeset godina.",
          "note": "U njemačkom se za godine koristi glagol 'sein' (biti star), a ne 'haben'.",
          "examples": [
            {
              "text": "Wie alt bist du? – Ich bin zwanzig Jahre alt.",
              "hr": "Koliko imaš godina? – Imam dvadeset godina."
            },
            {
              "text": "Mein Handy ist nicht neu, es ist schon vier Jahre alt.",
              "hr": "Moj mobitel nije nov, već je star četiri godine."
            },
            {
              "text": "Die Lehrerin ist noch sehr jung.",
              "hr": "Učiteljica je još jako mlada."
            }
          ]
        },
        {
          "id": "de-m05-9",
          "german": "schnell / langsam",
          "meta": "Pridjevi",
          "pronunciationHr": "šnel / langzam",
          "translationHr": "Brz / Spor",
          "exampleGerman": "Bitte sprechen Sie etwas langsamer.",
          "exampleHr": "Molim vas, govorite malo sporije.",
          "note": "Vrlo korisna rečenica za početnike!",
          "examples": [
            {
              "text": "Bitte sprechen Sie etwas langsamer.",
              "hr": "Molim vas, govorite malo sporije."
            },
            {
              "text": "Der Zug ist viel schneller als der Bus.",
              "hr": "Vlak je puno brži od autobusa."
            },
            {
              "text": "Warum gehst du heute so langsam?",
              "hr": "Zašto danas hodaš tako sporo?"
            }
          ]
        },
        {
          "id": "de-m05-10",
          "german": "der Beruf, -e / der Student, -en",
          "meta": "[M] Zanimanja",
          "pronunciationHr": "beruf / študent",
          "translationHr": "Zanimanje / Student",
          "exampleGerman": "Was bist du von Beruf? – Ich bin Student.",
          "exampleHr": "Što si po zanimanju? – Student sam.",
          "note": "Ženski oblici zanimanja najčešće dobivaju -in (die Studentin, die Lehrerin).",
          "examples": [
            {
              "text": "Was bist du von Beruf? – Ich bin Student.",
              "hr": "Što si po zanimanju? – Student sam."
            },
            {
              "text": "Meine Schwester ist Lehrerin von Beruf.",
              "hr": "Moja sestra je učiteljica po zanimanju."
            },
            {
              "text": "Bist du Student oder arbeitest du schon?",
              "hr": "Jesi li student ili već radiš?"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m05-1",
          "type": "multiple_choice",
          "question": "Kako se ispravno kaže 'moja majka' (die Mutter)?",
          "options": [
            "mein Mutter",
            "meine Mutter",
            "meinen Mutter",
            "meiner Mutter"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m05-2",
          "type": "multiple_choice",
          "question": "Kako na njemačkom pitaš 'Koliko imaš godina?'",
          "options": [
            "Wie viel Jahre hast du?",
            "Wie alt bist du?",
            "Wer alt bist du?",
            "Was alt hast du?"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m05-3",
          "type": "listening",
          "audioText": "Bitte sprechen Sie etwas langsamer",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Moj brat je jako visok",
            "Molim vas, govorite malo sporije",
            "Ovo je moj dobar prijatelj",
            "Moja obitelj je velika"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m05-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Je li to tvoja torba?'",
          "blocks": [
            "Ist",
            "das",
            "deine",
            "Tasche?"
          ],
          "correctOrder": [
            "Ist",
            "das",
            "deine",
            "Tasche?"
          ]
        },
        {
          "id": "q-de-m05-5",
          "type": "multiple_choice",
          "question": "Što znači 'die Geschwister'?",
          "options": [
            "Roditelji",
            "Prijatelji",
            "Braća i sestre",
            "Zanimanja"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m05-6",
          "type": "multiple_choice",
          "question": "Koji glagol se koristi u njemačkom za godine starosti ('Imam dvadeset godina')?",
          "options": [
            "haben",
            "sein",
            "machen",
            "werden"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m05-7",
          "type": "listening",
          "audioText": "Meine Schwester studiert in Wien",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Moja majka kuha fantastično",
            "Moja sestra studira u Beču",
            "Njegov brat radi u Münchenu",
            "U nedjelju posjećujem obitelj"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m05-8",
          "type": "listening",
          "audioText": "Das Wetter ist heute leider sehr schlecht",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Film je stvarno dobar",
            "Vrijeme je danas nažalost jako loše",
            "Učiteljica je još jako mlada",
            "Naša kuća nije daleko od parka"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m05-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Moja sestra je učiteljica po zanimanju'",
          "blocks": [
            "Meine",
            "Schwester",
            "ist",
            "Lehrerin",
            "von",
            "Beruf"
          ],
          "correctOrder": [
            "Meine",
            "Schwester",
            "ist",
            "Lehrerin",
            "von",
            "Beruf"
          ]
        },
        {
          "id": "q-de-m05-10",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Gdje sada žive tvoji roditelji?'",
          "blocks": [
            "Wo",
            "wohnen",
            "deine",
            "Eltern",
            "jetzt?"
          ],
          "correctOrder": [
            "Wo",
            "wohnen",
            "deine",
            "Eltern",
            "jetzt?"
          ]
        }
      ]
    },
    {
      "id": "de-a1-m06",
      "code": "DE_M06",
      "order": 6,
      "title": "Hrana, restoran, kafić i kupovina",
      "description": "Naručivanje, osnovna hrana i pića, cijene i količine u trgovini.",
      "introHr": "Za pristojno naručivanje u restoranu ili pekari najčešće se koriste 'Ich möchte...' (Želio bih...) i 'Ich hätte gern...' (Rado bih...). Za plaćanje jednostavno reci 'Zahlen, bitte!' (Račun, molim!).",
      "items": [
        {
          "id": "de-m06-1",
          "german": "das Wasser / der Kaffee / der Tee",
          "meta": "[N] / [M] / [M]",
          "pronunciationHr": "vaser / kafe / te",
          "translationHr": "Voda / Kava / Čaj",
          "exampleGerman": "Ein Wasser ohne Gas, bitte.",
          "exampleHr": "Jednu negaziranu vodu, molim.",
          "note": "mit Gas = gazirana; still / ohne Gas = negazirana.",
          "examples": [
            {
              "text": "Ein Wasser ohne Gas, bitte.",
              "hr": "Jednu negaziranu vodu, molim."
            },
            {
              "text": "Trinkst du lieber Kaffee oder Tee?",
              "hr": "Piješ li radije kavu ili čaj?"
            },
            {
              "text": "Ich trinke morgens zuerst ein Glas Wasser.",
              "hr": "Ujutro prvo popijem čašu vode."
            }
          ]
        },
        {
          "id": "de-m06-2",
          "german": "das Brot, -e / das Brötchen, -",
          "meta": "[N] / [N]",
          "pronunciationHr": "brot / bröthen",
          "translationHr": "Kruh / Pecivo (žemlja)",
          "exampleGerman": "Ich möchte zwei Brötchen, bitte.",
          "exampleHr": "Želio bih dva peciva, molim.",
          "note": "U južnoj Njemačkoj (Bavarska) pecivo se zove 'die Semmel'.",
          "examples": [
            {
              "text": "Ich möchte zwei Brötchen, bitte.",
              "hr": "Želio bih dva peciva, molim."
            },
            {
              "text": "Haben Sie noch frisches Brot?",
              "hr": "Imate li još svježeg kruha?"
            },
            {
              "text": "Zum Frühstück esse ich gern ein Brötchen mit Butter.",
              "hr": "Za doručak rado jedem pecivo s maslacem."
            }
          ]
        },
        {
          "id": "de-m06-3",
          "german": "das Fleisch / der Käse / das Gemüse",
          "meta": "[N] / [M] / [N]",
          "pronunciationHr": "flajš / keze / gemüze",
          "translationHr": "Meso / Sir / Povrće",
          "exampleGerman": "Ich esse kein Fleisch.",
          "exampleHr": "Ne jedem meso.",
          "note": "das Obst = voće.",
          "examples": [
            {
              "text": "Ich esse kein Fleisch.",
              "hr": "Ne jedem meso."
            },
            {
              "text": "Kaufst du heute Obst und Gemüse auf dem Markt?",
              "hr": "Kupuješ li danas voće i povrće na tržnici?"
            },
            {
              "text": "Ich esse sehr gern Brot mit Käse.",
              "hr": "Jako rado jedem kruh sa sirom."
            }
          ]
        },
        {
          "id": "de-m06-4",
          "german": "Ich möchte... / Ich hätte gern...",
          "meta": "Naručivanje",
          "pronunciationHr": "ih möhte / ih hete gern",
          "translationHr": "Želio bih... / Rado bih...",
          "exampleGerman": "Ich hätte gern einen Kaffee mit Milch.",
          "exampleHr": "Rado bih jednu kavu s mlijekom.",
          "note": "Puno pristojnije od 'Ich will...' (Hoću...).",
          "examples": [
            {
              "text": "Ich hätte gern einen Kaffee mit Milch.",
              "hr": "Rado bih jednu kavu s mlijekom."
            },
            {
              "text": "Was möchten Sie trinken? – Ich möchte einen Apfelsaft.",
              "hr": "Što želite popiti? – Želio bih sok od jabuke."
            },
            {
              "text": "Ich hätte gern noch eine Suppe, bitte.",
              "hr": "Rado bih još jednu juhu, molim."
            }
          ]
        },
        {
          "id": "de-m06-5",
          "german": "Die Rechnung, bitte / Zahlen, bitte",
          "meta": "Plaćanje",
          "pronunciationHr": "di rehnung bite / calen bite",
          "translationHr": "Račun, molim / Platiti, molim",
          "exampleGerman": "Entschuldigung, wir möchten zahlen.",
          "exampleHr": "Oprostite, željeli bismo platiti.",
          "note": "Konobar će često pitati: Zusammen oder getrennt? (Zajedno ili odvojeno?).",
          "examples": [
            {
              "text": "Entschuldigung, wir möchten zahlen.",
              "hr": "Oprostite, željeli bismo platiti."
            },
            {
              "text": "Die Rechnung, bitte! – Zahlen Sie zusammen oder getrennt?",
              "hr": "Račun, molim! – Plaćate li zajedno ili odvojeno?"
            },
            {
              "text": "Wir zahlen heute getrennt, bitte.",
              "hr": "Danas plaćamo odvojeno, molim."
            }
          ]
        },
        {
          "id": "de-m06-6",
          "german": "Was kostet das?",
          "meta": "Cijena",
          "pronunciationHr": "vas kostet das",
          "translationHr": "Koliko to košta?",
          "exampleGerman": "Was kosten die Äpfel? – Drei Euro.",
          "exampleHr": "Koliko koštaju jabuke? – Tri eura.",
          "note": "Za množinu: Was kosten...?",
          "examples": [
            {
              "text": "Was kosten die Äpfel? – Drei Euro.",
              "hr": "Koliko koštaju jabuke? – Tri eura."
            },
            {
              "text": "Entschuldigung, was kostet diese Jacke?",
              "hr": "Oprostite, koliko košta ova jakna?"
            },
            {
              "text": "Das Ticket kostet nur fünf Euro.",
              "hr": "Karta košta samo pet eura."
            }
          ]
        },
        {
          "id": "de-m06-7",
          "german": "teuer / billig (günstig)",
          "meta": "Pridjevi",
          "pronunciationHr": "tojer / bilig (günstig)",
          "translationHr": "Skupo / Jeftino (povoljno)",
          "exampleGerman": "Das Restaurant ist nicht teuer.",
          "exampleHr": "Restoran nije skup.",
          "note": "'günstig' zvuči pozitivnije od 'billig' (povoljno).",
          "examples": [
            {
              "text": "Das Restaurant ist nicht teuer.",
              "hr": "Restoran nije skup."
            },
            {
              "text": "Sind die Schuhe teuer? – Nein, sie sind sehr günstig.",
              "hr": "Jesu li cipele skupe? – Ne, jako su povoljne."
            },
            {
              "text": "Dieses Hotel ist mir leider zu teuer.",
              "hr": "Ovaj hotel mi je nažalost preskup."
            }
          ]
        },
        {
          "id": "de-m06-8",
          "german": "lecker / scharf / süß",
          "meta": "Okusi",
          "pronunciationHr": "leker / šarf / züs",
          "translationHr": "Ukusno / Ljuto / Slatko",
          "exampleGerman": "Die Suppe ist sehr lecker!",
          "exampleHr": "Juha je jako ukusna!",
          "note": "salzig = slano; sauer = kiselo.",
          "examples": [
            {
              "text": "Die Suppe ist sehr lecker!",
              "hr": "Juha je jako ukusna!"
            },
            {
              "text": "Ist das Essen scharf? – Nein, gar nicht scharf.",
              "hr": "Je li hrana ljuta? – Ne, uopće nije ljuta."
            },
            {
              "text": "Der Kuchen ist mir ein bisschen zu süß.",
              "hr": "Kolač mi je malo presladak."
            }
          ]
        },
        {
          "id": "de-m06-9",
          "german": "mit Karte / bar zahlen",
          "meta": "Način plaćanja",
          "pronunciationHr": "mit karte / bar calen",
          "translationHr": "Platiti karticom / gotovinom",
          "exampleGerman": "Kann ich mit Karte zahlen?",
          "exampleHr": "Mogu li platiti karticom?",
          "note": "U Njemačkoj neke pekare i kafići još uvijek preferiraju gotovinu (Barzahlung).",
          "examples": [
            {
              "text": "Kann ich mit Karte zahlen?",
              "hr": "Mogu li platiti karticom?"
            },
            {
              "text": "Tut mir leid, hier kann man nur bar zahlen.",
              "hr": "Žao mi je, ovdje se može platiti samo gotovinom."
            },
            {
              "text": "Ich zahle heute lieber mit Karte.",
              "hr": "Danas radije plaćam karticom."
            }
          ]
        },
        {
          "id": "de-m06-10",
          "german": "ein Kilo / eine Flasche / eine Packung",
          "meta": "Količine",
          "pronunciationHr": "ajn kilo / ajne flaše / ajne pakung",
          "translationHr": "Kilogram / Boca / Pakiranje",
          "exampleGerman": "Ich brauche eine Flasche Wasser.",
          "exampleHr": "Trebam bocu vode.",
          "note": "brauchen = trebati.",
          "examples": [
            {
              "text": "Ich brauche eine Flasche Wasser.",
              "hr": "Trebam bocu vode."
            },
            {
              "text": "Ich hätte gern ein Kilo Tomaten, bitte.",
              "hr": "Molim jedan kilogram rajčica."
            },
            {
              "text": "Wir brauchen noch eine Packung Milch.",
              "hr": "Trebamo još jedno pakiranje mlijeka."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m06-1",
          "type": "multiple_choice",
          "question": "Što znači pitanje konobara 'Zusammen oder getrennt?'",
          "options": [
            "S mlijekom ili bez?",
            "Zajedno ili odvojeno (plaćanje)?",
            "Za ovdje ili za van?",
            "Gazirana ili negazirana?"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m06-2",
          "type": "multiple_choice",
          "question": "Kako pitaš 'Mogu li platiti karticom?'",
          "options": [
            "Kann ich bar zahlen?",
            "Kann ich mit Karte zahlen?",
            "Was kostet die Karte?",
            "Ich habe keine Karte."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m06-3",
          "type": "listening",
          "audioText": "Die Suppe ist sehr lecker",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Juha je jako ljuta",
            "Juha je jako ukusna",
            "Restoran nije skup",
            "Trebam bocu vode"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m06-4",
          "type": "sentence_build",
          "question": "Složi frazu: 'Želio bih dva peciva, molim'",
          "blocks": [
            "Ich",
            "möchte",
            "zwei",
            "Brötchen,",
            "bitte"
          ],
          "correctOrder": [
            "Ich",
            "möchte",
            "zwei",
            "Brötchen,",
            "bitte"
          ]
        },
        {
          "id": "q-de-m06-5",
          "type": "multiple_choice",
          "question": "Što znači 'das Gemüse'?",
          "options": [
            "Voće",
            "Meso",
            "Povrće",
            "Sir"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m06-6",
          "type": "multiple_choice",
          "question": "Što znači 'Ein Wasser ohne Gas, bitte'?",
          "options": [
            "Jednu gaziranu vodu, molim",
            "Jednu negaziranu vodu, molim",
            "Jednu vruću kavu, molim",
            "Jednu bocu mlijeka, molim"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m06-7",
          "type": "listening",
          "audioText": "Wir zahlen heute getrennt, bitte",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Danas plaćamo zajedno, molim",
            "Danas plaćamo odvojeno, molim",
            "Mogu li platiti karticom?",
            "Kolač mi je malo presladak"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m06-8",
          "type": "listening",
          "audioText": "Ich hätte gern ein Kilo Tomaten, bitte",
          "question": "Poslušaj narudžbu i odaberi prijevod:",
          "options": [
            "Trebamo još jedno pakiranje mlijeka",
            "Molim jedan kilogram rajčica",
            "Imate li još svježeg kruha?",
            "Koliko košta ova jakna?"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m06-9",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Piješ li radije kavu ili čaj?'",
          "blocks": [
            "Trinkst",
            "du",
            "lieber",
            "Kaffee",
            "oder",
            "Tee?"
          ],
          "correctOrder": [
            "Trinkst",
            "du",
            "lieber",
            "Kaffee",
            "oder",
            "Tee?"
          ]
        },
        {
          "id": "q-de-m06-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Ovaj hotel mi je nažalost preskup'",
          "blocks": [
            "Dieses",
            "Hotel",
            "ist",
            "mir",
            "leider",
            "zu",
            "teuer"
          ],
          "correctOrder": [
            "Dieses",
            "Hotel",
            "ist",
            "mir",
            "leider",
            "zu",
            "teuer"
          ]
        }
      ]
    },
    {
      "id": "de-a1-m07",
      "code": "DE_M07",
      "order": 7,
      "title": "Akuzativ, modalni i odvojivi glagoli",
      "description": "Promjena muškog roda (der → den), modalni glagoli (können, müssen...) i odvojivi prefiksi.",
      "introHr": "U akuzativu (koga/što) mijenja se SAMO muški rod: der → den, ein → einen, mein → meinen. Kod modalnih glagola (können, müssen, wollen) modalni glagol stoji na 2. mjestu, a glavni glagol ide na sam KRAJ rečenice u infinitivu.",
      "items": [
        {
          "id": "de-m07-1",
          "german": "der → den / ein → einen",
          "meta": "Akuzativ (samo muški rod!)",
          "pronunciationHr": "den / ajnen",
          "translationHr": "Akuzativ muškog roda",
          "exampleGerman": "Ich trinke einen Kaffee. / Ich kaufe den Tisch.",
          "exampleHr": "Pijem kavu. / Kupujem stol.",
          "note": "Ženski rod (die/eine) i srednji rod (das/ein) ostaju ISTI u akuzativu.",
          "examples": [
            {
              "text": "Ich trinke einen Kaffee. / Ich kaufe den Tisch.",
              "hr": "Pijem kavu. / Kupujem stol."
            },
            {
              "text": "Hast du einen Stift für mich?",
              "hr": "Imaš li olovku za mene?"
            },
            {
              "text": "Ich suche den Schlüssel, aber ich finde ihn nicht.",
              "hr": "Tražim ključ, ali ga ne nalazim."
            }
          ]
        },
        {
          "id": "de-m07-2",
          "german": "können (ich kann, du kannst, er kann)",
          "meta": "Modalni glagol",
          "pronunciationHr": "könen (kan, kanst)",
          "translationHr": "Moći / Znati (vještina)",
          "exampleGerman": "Ich kann gut schwimmen.",
          "exampleHr": "Znam (mogu) dobro plivati.",
          "note": "U 1. i 3. licu jednine modalni glagoli nemaju nastavak (-e / -t).",
          "examples": [
            {
              "text": "Ich kann gut schwimmen.",
              "hr": "Znam (mogu) dobro plivati."
            },
            {
              "text": "Kannst du mir bitte kurz helfen?",
              "hr": "Možeš li mi molim te kratko pomoći?"
            },
            {
              "text": "Er kann leider nicht Auto fahren.",
              "hr": "On nažalost ne zna voziti auto."
            }
          ]
        },
        {
          "id": "de-m07-3",
          "german": "müssen (ich muss, du musst, er muss)",
          "meta": "Modalni glagol",
          "pronunciationHr": "müsen (mus, must)",
          "translationHr": "Morati",
          "exampleGerman": "Ich muss morgen früh aufstehen.",
          "exampleHr": "Sutra moram rano ustati.",
          "note": "Glavni glagol (aufstehen) je na samom kraju rečenice.",
          "examples": [
            {
              "text": "Ich muss morgen früh aufstehen.",
              "hr": "Sutra moram rano ustati."
            },
            {
              "text": "Musst du am Samstag arbeiten?",
              "hr": "Moraš li raditi u subotu?"
            },
            {
              "text": "Wir müssen jetzt leider nach Hause gehen.",
              "hr": "Sada nažalost moramo ići kući."
            }
          ]
        },
        {
          "id": "de-m07-4",
          "german": "wollen (ich will, du willst, er will)",
          "meta": "Modalni glagol",
          "pronunciationHr": "volen (vil, vilst)",
          "translationHr": "Htjeti (snažna namjera)",
          "exampleGerman": "Wir wollen nach Deutschland fahren.",
          "exampleHr": "Želimo (hoćemo) putovati u Njemačku.",
          "note": "Za naručivanje je pristojnije 'möchten' nego 'wollen'.",
          "examples": [
            {
              "text": "Wir wollen nach Deutschland fahren.",
              "hr": "Želimo (hoćemo) putovati u Njemačku."
            },
            {
              "text": "Was willst du heute Abend essen?",
              "hr": "Što želiš večeras jesti?"
            },
            {
              "text": "Er will im Sommer ein neues Fahrrad kaufen.",
              "hr": "On na ljeto želi kupiti novi bicikl."
            }
          ]
        },
        {
          "id": "de-m07-5",
          "german": "dürfen (ich darf, du darfst, er darf)",
          "meta": "Modalni glagol",
          "pronunciationHr": "dürfen (darf, darfst)",
          "translationHr": "Smjeti (dopuštenje)",
          "exampleGerman": "Hier darf man nicht rauchen.",
          "exampleHr": "Ovdje se ne smije pušiti.",
          "note": "nicht dürfen = ne smjeti (zabrana).",
          "examples": [
            {
              "text": "Hier darf man nicht rauchen.",
              "hr": "Ovdje se ne smije pušiti."
            },
            {
              "text": "Darf ich hier kurz mein Handy laden?",
              "hr": "Smijem li ovdje kratko napuniti mobitel?"
            },
            {
              "text": "Im Museum darf man keine Fotos machen.",
              "hr": "U muzeju se ne smije fotografirati."
            }
          ]
        },
        {
          "id": "de-m07-6",
          "german": "aufstehen → Ich stehe ... auf",
          "meta": "Odvojivi glagol (auf-)",
          "pronunciationHr": "aufšteen",
          "translationHr": "Ustati",
          "exampleGerman": "Ich stehe um sieben Uhr auf.",
          "exampleHr": "Ustajem u sedam sati.",
          "note": "U sadašnjem vremenu prefiks (auf) se odvaja i ide na sam KRAJ rečenice!",
          "examples": [
            {
              "text": "Ich stehe um sieben Uhr auf.",
              "hr": "Ustajem u sedam sati."
            },
            {
              "text": "Wann stehst du am Sonntag auf?",
              "hr": "Kada ustaješ u nedjelju?"
            },
            {
              "text": "Mein Vater steht jeden Morgen um sechs Uhr auf.",
              "hr": "Moj otac ustaje svako jutro u šest sati."
            }
          ]
        },
        {
          "id": "de-m07-7",
          "german": "einkaufen → Ich kaufe ... ein",
          "meta": "Odvojivi glagol (ein-)",
          "pronunciationHr": "ajnkaufen",
          "translationHr": "Ići u kupovinu (namirnice)",
          "exampleGerman": "Am Samstag kaufe ich im Supermarkt ein.",
          "exampleHr": "U subotu kupujem u supermarketu.",
          "note": "kaufen = kupiti nešto specifično; einkaufen = obaviti kupovinu.",
          "examples": [
            {
              "text": "Am Samstag kaufe ich im Supermarkt ein.",
              "hr": "U subotu kupujem u supermarketu."
            },
            {
              "text": "Kaufst du heute nach der Arbeit ein?",
              "hr": "Ideš li danas u kupovinu poslije posla?"
            },
            {
              "text": "Wir kaufen gern auf dem Wochenmarkt ein.",
              "hr": "Rado kupujemo na tjednoj tržnici."
            }
          ]
        },
        {
          "id": "de-m07-8",
          "german": "anrufen → Ich rufe ... an",
          "meta": "Odvojivi glagol (an-)",
          "pronunciationHr": "anrufen",
          "translationHr": "Nazvati (telefonom)",
          "exampleGerman": "Ich rufe dich später an.",
          "exampleHr": "Nazvat ću te kasnije.",
          "note": "Traži akuzativ (dich = tebe, ihn = njega).",
          "examples": [
            {
              "text": "Ich rufe dich später an.",
              "hr": "Nazvat ću te kasnije."
            },
            {
              "text": "Rufst du mich heute Abend an?",
              "hr": "Hoćeš li me nazvati večeras?"
            },
            {
              "text": "Er ruft seine Eltern jeden Sonntag an.",
              "hr": "On zove svoje roditelje svake nedjelje."
            }
          ]
        },
        {
          "id": "de-m07-9",
          "german": "fernsehen → Ich sehe ... fern",
          "meta": "Odvojivi glagol (fern-, e → ie)",
          "pronunciationHr": "fernzeen",
          "translationHr": "Gledati televiziju",
          "exampleGerman": "Abends sieht er gern fern.",
          "exampleHr": "Navečer on rado gleda TV.",
          "note": "Pazi na promjenu 'sehen → sieht' u 3. licu.",
          "examples": [
            {
              "text": "Abends sieht er gern fern.",
              "hr": "Navečer on rado gleda TV."
            },
            {
              "text": "Siehst du abends oft fern? – Nein, ich lese lieber.",
              "hr": "Gledaš li navečer često TV? – Ne, radije čitam."
            },
            {
              "text": "Die Kinder sehen am Wochenende zusammen fern.",
              "hr": "Djeca vikendom zajedno gledaju TV."
            }
          ]
        },
        {
          "id": "de-m07-10",
          "german": "mitkommen → Kommst du mit?",
          "meta": "Odvojivi glagol (mit-)",
          "pronunciationHr": "mitkomen",
          "translationHr": "Poći zajedno (s nekim)",
          "exampleGerman": "Wir gehen ins Kino. Kommst du mit?",
          "exampleHr": "Idemo u kino. Ideš s nama?",
          "note": "Vrlo čest glagol u svakodnevnim dogovorima.",
          "examples": [
            {
              "text": "Wir gehen ins Kino. Kommst du mit?",
              "hr": "Idemo u kino. Ideš s nama?"
            },
            {
              "text": "Ich gehe kurz spazieren. Kommst du mit?",
              "hr": "Idem kratko prošetati. Ideš sa mnom?"
            },
            {
              "text": "Leider kann ich heute nicht mitkommen.",
              "hr": "Nažalost danas ne mogu poći s vama."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m07-1",
          "type": "multiple_choice",
          "question": "Koja je rečenica gramatički točna (der Kaffee)?",
          "options": [
            "Ich trinke ein Kaffee.",
            "Ich trinke einen Kaffee.",
            "Ich trinke eine Kaffee.",
            "Ich trinke der Kaffee."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m07-2",
          "type": "multiple_choice",
          "question": "Gdje stoji prefiks 'auf' u rečenici 'Ustajem u 7 sati'?",
          "options": [
            "Ich aufstehe um sieben Uhr.",
            "Ich stehe auf um sieben Uhr.",
            "Ich stehe um sieben Uhr auf.",
            "Auf ich stehe um sieben Uhr."
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m07-3",
          "type": "listening",
          "audioText": "Hier darf man nicht rauchen",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Ovdje se ne smije pušiti",
            "Sutra moram rano ustati",
            "Nazvat ću te kasnije",
            "Znam dobro plivati"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m07-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Znam dobro plivati'",
          "blocks": [
            "Ich",
            "kann",
            "gut",
            "schwimmen"
          ],
          "correctOrder": [
            "Ich",
            "kann",
            "gut",
            "schwimmen"
          ]
        },
        {
          "id": "q-de-m07-5",
          "type": "multiple_choice",
          "question": "Kako glasi 1. lice jednine (ich) glagola 'müssen'?",
          "options": [
            "müsse",
            "muss",
            "musst",
            "müssen"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m07-6",
          "type": "multiple_choice",
          "question": "Koji modalni glagol označava zabranu s 'nicht' ('ne smjeti')?",
          "options": [
            "können",
            "wollen",
            "dürfen",
            "müssen"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m07-7",
          "type": "listening",
          "audioText": "Wir müssen jetzt leider nach Hause gehen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Sada nažalost moramo ići kući",
            "U subotu kupujemo u supermarketu",
            "Moraš li raditi u subotu?",
            "Nažalost danas ne mogu poći s vama"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m07-8",
          "type": "listening",
          "audioText": "Er ruft seine Eltern jeden Sonntag an",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "On ustaje svako jutro u šest",
            "On zove svoje roditelje svake nedjelje",
            "On navečer rado gleda TV",
            "On želi kupiti novi bicikl"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m07-9",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Hoćeš li me nazvati večeras?'",
          "blocks": [
            "Rufst",
            "du",
            "mich",
            "heute",
            "Abend",
            "an?"
          ],
          "correctOrder": [
            "Rufst",
            "du",
            "mich",
            "heute",
            "Abend",
            "an?"
          ]
        },
        {
          "id": "q-de-m07-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Nažalost danas ne mogu poći s vama'",
          "blocks": [
            "Leider",
            "kann",
            "ich",
            "heute",
            "nicht",
            "mitkommen"
          ],
          "correctOrder": [
            "Leider",
            "kann",
            "ich",
            "heute",
            "nicht",
            "mitkommen"
          ]
        }
      ]
    },
    {
      "id": "de-a1-m08",
      "code": "DE_M08",
      "order": 8,
      "title": "Grad, prijevoz, snalaženje i pitanja",
      "description": "Upitne riječi (W-Fragen), snalaženje u prostoru, prijevoz i osnovni prijedlozi.",
      "introHr": "U W-pitanjima (Wo? Wann? Warum?) upitna riječ je na 1. mjestu, a glagol odmah na 2. mjestu. Za snalaženje u gradu ključna je razlika između 'Wo?' (Gdje? – mirovanje) i 'Wohin?' (Kamo? – kretanje).",
      "items": [
        {
          "id": "de-m08-1",
          "german": "Wer / Was / Wo / Wann",
          "meta": "W-Fragen (1/2)",
          "pronunciationHr": "ver / vas / vo / van",
          "translationHr": "Tko / Što / Gdje / Kada",
          "exampleGerman": "Wo ist der Bahnhof? / Wann fährt der Zug?",
          "exampleHr": "Gdje je kolodvor? / Kada polazi vlak?",
          "note": "Sve glavne upitne riječi počinju slovom W.",
          "examples": [
            {
              "text": "Wo ist der Bahnhof? / Wann fährt der Zug?",
              "hr": "Gdje je kolodvor? / Kada polazi vlak?"
            },
            {
              "text": "Wer ist die Frau dort am Fenster?",
              "hr": "Tko je žena tamo kod prozora?"
            },
            {
              "text": "Wann öffnet das Museum am Sonntag?",
              "hr": "Kada se muzej otvara u nedjelju?"
            }
          ]
        },
        {
          "id": "de-m08-2",
          "german": "Wohin / Woher / Wie / Warum",
          "meta": "W-Fragen (2/2)",
          "pronunciationHr": "vohin / voher / vi / varum",
          "translationHr": "Kamo / Odakle / Kako / Zašto",
          "exampleGerman": "Wohin gehst du? / Warum lernst du Deutsch?",
          "exampleHr": "Kamo ideš? / Zašto učiš njemački?",
          "note": "Wo = gdje, Wohin = kamo, Woher = odakle.",
          "examples": [
            {
              "text": "Wohin gehst du? / Warum lernst du Deutsch?",
              "hr": "Kamo ideš? / Zašto učiš njemački?"
            },
            {
              "text": "Woher kommst du und wie lange wohnst du hier?",
              "hr": "Odakle si i koliko dugo živiš ovdje?"
            },
            {
              "text": "Wohin fahrt ihr im Urlaub?",
              "hr": "Kamo putujete na godišnji odmor?"
            }
          ]
        },
        {
          "id": "de-m08-3",
          "german": "links / rechts / geradeaus",
          "meta": "Smjerovi",
          "pronunciationHr": "links / rehts / geradeaus",
          "translationHr": "Lijevo / Desno / Ravno",
          "exampleGerman": "Gehen Sie immer geradeaus, dann links.",
          "exampleHr": "Idite samo ravno, zatim lijevo.",
          "note": "dann = zatim, onda.",
          "examples": [
            {
              "text": "Gehen Sie immer geradeaus, dann links.",
              "hr": "Idite samo ravno, zatim lijevo."
            },
            {
              "text": "Die Bank ist gleich dort rechts an der Ecke.",
              "hr": "Banka je odmah tamo desno na uglu."
            },
            {
              "text": "Muss ich hier links oder rechts abbiegen?",
              "hr": "Moram li ovdje skrenuti lijevo ili desno?"
            }
          ]
        },
        {
          "id": "de-m08-4",
          "german": "der Bahnhof, -̈e / die U-Bahn, -en",
          "meta": "[M] / [F]",
          "pronunciationHr": "banhof / u-ban",
          "translationHr": "Željeznički kolodvor / Metro (podzemna)",
          "exampleGerman": "Die U-Bahn-Station ist gleich hier.",
          "exampleHr": "Stanica metroa je odmah ovdje.",
          "note": "die S-Bahn = prigradski vlak; die Bushaltestelle = autobusna stanica.",
          "examples": [
            {
              "text": "Die U-Bahn-Station ist gleich hier.",
              "hr": "Stanica metroa je odmah ovdje."
            },
            {
              "text": "Fährt diese U-Bahn direkt zum Hauptbahnhof?",
              "hr": "Vozi li ovaj metro izravno do glavnog kolodvora?"
            },
            {
              "text": "Die Bushaltestelle ist genau gegenüber vom Bahnhof.",
              "hr": "Autobusna stanica je točno nasuprot kolodvora."
            }
          ]
        },
        {
          "id": "de-m08-5",
          "german": "mit dem Bus / mit dem Zug / zu Fuß",
          "meta": "Prijevozna sredstva",
          "pronunciationHr": "mit dem bus / mit dem cuk / cu fus",
          "translationHr": "Autobusom / Vlakom / Pješice",
          "exampleGerman": "Ich fahre mit dem Bus zur Arbeit.",
          "exampleHr": "Idem autobusom na posao.",
          "note": "Prijedlog 'mit' uvijek traži dativ (der/das → dem, die → der).",
          "examples": [
            {
              "text": "Ich fahre mit dem Bus zur Arbeit.",
              "hr": "Idem autobusom na posao."
            },
            {
              "text": "Ist es weit oder können wir zu Fuß gehen?",
              "hr": "Je li daleko ili možemo ići pješice?"
            },
            {
              "text": "Am Wochenende fahre ich mit dem Zug nach Wien.",
              "hr": "Za vikend putujem vlakom u Beč."
            }
          ]
        },
        {
          "id": "de-m08-6",
          "german": "die Straße, -n / der Platz, -̈e",
          "meta": "[F] / [M]",
          "pronunciationHr": "štrase / plac",
          "translationHr": "Ulica / Trg",
          "exampleGerman": "Wie komme ich zum Marienplatz?",
          "exampleHr": "Kako da dođem do Marienplatza?",
          "note": "zum = zu + dem.",
          "examples": [
            {
              "text": "Wie komme ich zum Marienplatz?",
              "hr": "Kako da dođem do Marienplatza?"
            },
            {
              "text": "In welcher Straße wohnst du?",
              "hr": "U kojoj ulici živiš?"
            },
            {
              "text": "Auf dem großen Platz gibt es viele Cafés.",
              "hr": "Na velikom trgu ima mnogo kafića."
            }
          ]
        },
        {
          "id": "de-m08-7",
          "german": "hier / dort / in der Nähe",
          "meta": "Položaj",
          "pronunciationHr": "hir / dort / in der nee",
          "translationHr": "Ovdje / Tamo / U blizini",
          "exampleGerman": "Gibt es hier in der Nähe eine Apotheke?",
          "exampleHr": "Ima li ovdje u blizini ljekarna?",
          "note": "'Gibt es...?' = Ima li / Postoji li...?",
          "examples": [
            {
              "text": "Gibt es hier in der Nähe eine Apotheke?",
              "hr": "Ima li ovdje u blizini ljekarna?"
            },
            {
              "text": "Wohnen Sie hier in der Nähe?",
              "hr": "Živite li ovdje u blizini?"
            },
            {
              "text": "Dort drüben ist der Eingang zum Park.",
              "hr": "Tamo prijeko je ulaz u park."
            }
          ]
        },
        {
          "id": "de-m08-8",
          "german": "nach / zu / in",
          "meta": "Prijedlozi za kretanje",
          "pronunciationHr": "nah / cu / in",
          "translationHr": "U / Prema (gradovi, osobe, prostori)",
          "exampleGerman": "Ich fliege nach Zagreb. / Ich gehe zum Arzt.",
          "exampleHr": "Letim u Zagreb. / Idem kod liječnika.",
          "note": "'nach' za gradove i države bez člana; 'zu' za osobe i ustanove.",
          "examples": [
            {
              "text": "Ich fliege nach Zagreb. / Ich gehe zum Arzt.",
              "hr": "Letim u Zagreb. / Idem kod liječnika."
            },
            {
              "text": "Fährst du morgen nach München?",
              "hr": "Putuješ li sutra u München?"
            },
            {
              "text": "Ich gehe jetzt in die Stadt und dann zur Post.",
              "hr": "Sada idem u grad, a zatim na poštu."
            }
          ]
        },
        {
          "id": "de-m08-9",
          "german": "die Fahrkarte, -n / das Ticket, -s",
          "meta": "[F] / [N]",
          "pronunciationHr": "farkarte / tiket",
          "translationHr": "Vozna karta",
          "exampleGerman": "Wo kann ich eine Fahrkarte kaufen?",
          "exampleHr": "Gdje mogu kupiti kartu?",
          "note": "der Automat = automat za karte.",
          "examples": [
            {
              "text": "Wo kann ich eine Fahrkarte kaufen?",
              "hr": "Gdje mogu kupiti kartu?"
            },
            {
              "text": "Ein Ticket für die U-Bahn kostet drei Euro.",
              "hr": "Karta za metro košta tri eura."
            },
            {
              "text": "Du kannst die Fahrkarte direkt am Automaten kaufen.",
              "hr": "Voznu kartu možeš kupiti izravno na automatu."
            }
          ]
        },
        {
          "id": "de-m08-10",
          "german": "umsteigen / aussteigen",
          "meta": "Odvojivi glagoli (prijevoz)",
          "pronunciationHr": "umštajgen / ausštajgen",
          "translationHr": "Presjedati / Sići (izaći iz vozila)",
          "exampleGerman": "Sie müssen am Hauptbahnhof umsteigen.",
          "exampleHr": "Morate presjesti na glavnom kolodvoru.",
          "note": "einsteigen = ući u vozilo.",
          "examples": [
            {
              "text": "Sie müssen am Hauptbahnhof umsteigen.",
              "hr": "Morate presjesti na glavnom kolodvoru."
            },
            {
              "text": "An der nächsten Station müssen wir aussteigen.",
              "hr": "Na sljedećoj stanici moramo sići."
            },
            {
              "text": "Muss ich umsteigen oder fährt der Bus direkt?",
              "hr": "Moram li presjedati ili autobus vozi izravno?"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m08-1",
          "type": "multiple_choice",
          "question": "Koja upitna riječ znači 'Kamo?' (smjer kretanja)?",
          "options": [
            "Wo",
            "Woher",
            "Wohin",
            "Wann"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m08-2",
          "type": "multiple_choice",
          "question": "Što znači 'Gehen Sie geradeaus, dann rechts'?",
          "options": [
            "Idite lijevo, zatim ravno",
            "Idite ravno, zatim desno",
            "Idite desno, zatim lijevo",
            "Idite natrag"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m08-3",
          "type": "listening",
          "audioText": "Wo kann ich eine Fahrkarte kaufen?",
          "question": "Poslušaj pitanje i odaberi prijevod:",
          "options": [
            "Gdje je glavni kolodvor?",
            "Kada polazi vlak?",
            "Gdje mogu kupiti kartu?",
            "Ima li u blizini ljekarna?"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m08-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Idem autobusom na posao'",
          "blocks": [
            "Ich",
            "fahre",
            "mit",
            "dem",
            "Bus",
            "zur",
            "Arbeit"
          ],
          "correctOrder": [
            "Ich",
            "fahre",
            "mit",
            "dem",
            "Bus",
            "zur",
            "Arbeit"
          ]
        },
        {
          "id": "q-de-m08-5",
          "type": "multiple_choice",
          "question": "Što znači glagol 'umsteigen'?",
          "options": [
            "Ući u vlak",
            "Sići s vlaka",
            "Presjedati",
            "Kupiti kartu"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m08-6",
          "type": "multiple_choice",
          "question": "Koji prijedlog koristiš za putovanje u gradove i države bez člana ('Letim u Zagreb')?",
          "options": [
            "zu",
            "nach",
            "mit",
            "bei"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m08-7",
          "type": "listening",
          "audioText": "An der nächsten Station müssen wir aussteigen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Na glavnom kolodvoru moramo presjesti",
            "Na sljedećoj stanici moramo sići",
            "Banka je odmah desno na uglu",
            "Karta za metro košta tri eura"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m08-8",
          "type": "listening",
          "audioText": "Die Bank ist gleich dort rechts an der Ecke",
          "question": "Poslušaj uputu i odaberi značenje:",
          "options": [
            "Banka je odmah tamo desno na uglu",
            "Stanica metroa je odmah ovdje",
            "Autobusna stanica je nasuprot kolodvora",
            "Ima li ovdje u blizini ljekarna?"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m08-9",
          "type": "sentence_build",
          "question": "Složi pitanje: 'U kojoj ulici živiš?'",
          "blocks": [
            "In",
            "welcher",
            "Straße",
            "wohnst",
            "du?"
          ],
          "correctOrder": [
            "In",
            "welcher",
            "Straße",
            "wohnst",
            "du?"
          ]
        },
        {
          "id": "q-de-m08-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Za vikend putujem vlakom u Beč'",
          "blocks": [
            "Am",
            "Wochenende",
            "fahre",
            "ich",
            "mit",
            "dem",
            "Zug",
            "nach",
            "Wien"
          ],
          "correctOrder": [
            "Am",
            "Wochenende",
            "fahre",
            "ich",
            "mit",
            "dem",
            "Zug",
            "nach",
            "Wien"
          ]
        }
      ]
    }
  ]
};
})(window);
