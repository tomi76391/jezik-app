(function (global) {
  'use strict';
  global.KorakData = global.KorakData || {};
  global.KorakData.courses = global.KorakData.courses || {};
  global.KorakData.courses['de-A2'] = {
  "languageId": "de",
  "level": "A2",
  "modules": [
    {
      "id": "de-a2-m09",
      "code": "DE_M09",
      "order": 9,
      "title": "Perfekt (Prošlo vrijeme u govoru)",
      "description": "Tvorba s haben i sein, Partizip II i pričanje o prošlim događajima.",
      "introHr": "Perfekt je glavno prošlo vrijeme u govornom njemačkom. Tvori se od pomoćnog glagola 'haben' ili 'sein' (na 2. mjestu) + Partizip II (na samom KRAJU rečenice). 'sein' se koristi za kretanje (gehen, fahren, fliegen) i promjenu stanja (aufstehen, bleiben), a 'haben' za sve ostalo.",
      "items": [
        {
          "id": "de-m09-1",
          "german": "machen → hat gemacht",
          "meta": "Pravilni glagol (ge- + osnova + -t)",
          "pronunciationHr": "hat gemaht",
          "translationHr": "Napraviti / Raditi (prošlo)",
          "exampleGerman": "Was hast du gestern gemacht?",
          "exampleHr": "Što si jučer radio?",
          "note": "Većina pravilnih glagola dobiva ge- na početak i -t na kraj (gekauft, gelernt, gespielt).",
          "examples": [
            {
              "text": "Was hast du gestern gemacht?",
              "hr": "Što si jučer radio?"
            },
            {
              "text": "Ich habe meine Hausaufgaben schon gemacht.",
              "hr": "Već sam napravio svoju zadaću."
            },
            {
              "text": "Am Wochenende haben wir einen Ausflug gemacht.",
              "hr": "Za vikend smo otišli na izlet."
            }
          ]
        },
        {
          "id": "de-m09-2",
          "german": "arbeiten → hat gearbeitet",
          "meta": "Osnova na -t/-d (ge- + osnova + -et)",
          "pronunciationHr": "hat gearbajtet",
          "translationHr": "Raditi (posao)",
          "exampleGerman": "Ich habe den ganzen Tag gearbeitet.",
          "exampleHr": "Radio sam cijeli dan.",
          "note": "Isto vrijedi za warten → gewartet, antworten → geantwortet.",
          "examples": [
            {
              "text": "Ich habe den ganzen Tag gearbeitet.",
              "hr": "Radio sam cijeli dan."
            },
            {
              "text": "Wie lange hast du auf den Bus gewartet?",
              "hr": "Koliko dugo si čekao autobus?"
            },
            {
              "text": "Er hat schnell auf meine E-Mail geantwortet.",
              "hr": "Brzo je odgovorio na moj e-mail."
            }
          ]
        },
        {
          "id": "de-m09-3",
          "german": "essen → hat gegessen / trinken → hat getrunken",
          "meta": "Nepravilni (završavaju na -en)",
          "pronunciationHr": "hat gegesen / hat getrunken",
          "translationHr": "Jesti / Piti (prošlo)",
          "exampleGerman": "Wir haben Pizza gegessen und Wasser getrunken.",
          "exampleHr": "Jeli smo pizzu i pili vodu.",
          "note": "Nepravilni glagoli često mijenjaju samoglasnik i završavaju na -en.",
          "examples": [
            {
              "text": "Wir haben Pizza gegessen und Wasser getrunken.",
              "hr": "Jeli smo pizzu i pili vodu."
            },
            {
              "text": "Zum Frühstück habe ich ein Brötchen gegessen.",
              "hr": "Za doručak sam pojeo pecivo."
            },
            {
              "text": "Hast du heute schon genug Wasser getrunken?",
              "hr": "Jesi li danas već popio dovoljno vode?"
            }
          ]
        },
        {
          "id": "de-m09-4",
          "german": "sehen → hat gesehen / lesen → hat gelesen",
          "meta": "Nepravilni s haben",
          "pronunciationHr": "hat gezeen / hat gelezen",
          "translationHr": "Vidjeti / Čitati (prošlo)",
          "exampleGerman": "Hast du den neuen Film gesehen?",
          "exampleHr": "Jesi li vidio novi film?",
          "note": "schreiben → geschrieben, sprechen → gesprochen, nehmen → genommen.",
          "examples": [
            {
              "text": "Hast du den neuen Film gesehen?",
              "hr": "Jesi li vidio novi film?"
            },
            {
              "text": "Am Abend habe ich ein spannendes Buch gelesen.",
              "hr": "Navečer sam čitao uzbudljivu knjigu."
            },
            {
              "text": "Wir haben gestern unsere alten Freunde gesehen.",
              "hr": "Jučer smo vidjeli svoje stare prijatelje."
            }
          ]
        },
        {
          "id": "de-m09-5",
          "german": "gehen → ist gegangen",
          "meta": "Kretanje (sa SEIN!)",
          "pronunciationHr": "ist gegangen",
          "translationHr": "Ići (prošlo)",
          "exampleGerman": "Ich bin gestern ins Kino gegangen.",
          "exampleHr": "Jučer sam išao u kino.",
          "note": "Glagoli kretanja od točke A do točke B uvijek koriste 'sein'.",
          "examples": [
            {
              "text": "Ich bin gestern ins Kino gegangen.",
              "hr": "Jučer sam išao u kino."
            },
            {
              "text": "Nach dem Essen sind wir im Park spazieren gegangen.",
              "hr": "Poslije jela otišli smo u šetnju parkom."
            },
            {
              "text": "Wann bist du gestern ins Bett gegangen?",
              "hr": "Kada si jučer otišao u krevet?"
            }
          ]
        },
        {
          "id": "de-m09-6",
          "german": "fahren → ist gefahren / fliegen → ist geflogen",
          "meta": "Kretanje (sa SEIN!)",
          "pronunciationHr": "ist gefaren / ist geflogen",
          "translationHr": "Voziti se / Letjeti (prošlo)",
          "exampleGerman": "Wir sind im Sommer nach Kroatien gefahren.",
          "exampleHr": "Ljeti smo putovali (vozili se) u Hrvatsku.",
          "note": "kommen → ist gekommen.",
          "examples": [
            {
              "text": "Wir sind im Sommer nach Kroatien gefahren.",
              "hr": "Ljeti smo putovali (vozili se) u Hrvatsku."
            },
            {
              "text": "Mein Bruder ist letzte Woche nach London geflogen.",
              "hr": "Moj brat je prošli tjedan odletio u London."
            },
            {
              "text": "Bist du mit dem Zug oder mit dem Auto gefahren?",
              "hr": "Jesi li putovao vlakom ili autom?"
            }
          ]
        },
        {
          "id": "de-m09-7",
          "german": "bleiben → ist geblieben / aufstehen → ist aufgestanden",
          "meta": "Iznimka i odvojivi glagol (sa SEIN)",
          "pronunciationHr": "ist gebliben / ist aufgestanden",
          "translationHr": "Ostati / Ustati (prošlo)",
          "exampleGerman": "Am Sonntag bin ich zu Hause geblieben.",
          "exampleHr": "U nedjelju sam ostao kod kuće.",
          "note": "Kod odvojivih glagola 'ge-' se ubacuje IZMEĐU prefiksa i osnove (auf-ge-standen, ein-ge-kauft).",
          "examples": [
            {
              "text": "Am Sonntag bin ich zu Hause geblieben.",
              "hr": "U nedjelju sam ostao kod kuće."
            },
            {
              "text": "Heute Morgen bin ich schon um sechs Uhr aufgestanden.",
              "hr": "Jutros sam ustao već u šest sati."
            },
            {
              "text": "Wie lange seid ihr in Berlin geblieben?",
              "hr": "Koliko dugo ste ostali u Berlinu?"
            }
          ]
        },
        {
          "id": "de-m09-8",
          "german": "studieren → hat studiert",
          "meta": "Glagoli na -ieren (BEZ ge-!)",
          "pronunciationHr": "hat študirt",
          "translationHr": "Studirati (prošlo)",
          "exampleGerman": "Er hat in München studiert.",
          "exampleHr": "Studirao je u Münchenu.",
          "note": "Svi glagoli na -ieren nikad nemaju 'ge-' (telefonieren → telefoniert, fotografieren → fotografiert).",
          "examples": [
            {
              "text": "Er hat in München studiert.",
              "hr": "Studirao je u Münchenu."
            },
            {
              "text": "Ich habe eine Stunde lang mit meiner Mutter telefoniert.",
              "hr": "Sat vremena sam telefonirao s majkom."
            },
            {
              "text": "Im Urlaub haben wir viele schöne Gebäude fotografiert.",
              "hr": "Na odmoru smo fotografirali mnogo lijepih zgrada."
            }
          ]
        },
        {
          "id": "de-m09-9",
          "german": "verstehen → hat verstanden / besuchen → hat besucht",
          "meta": "Neodvojivi prefiksi (BEZ ge-!)",
          "pronunciationHr": "hat ferštanden / hat bezuht",
          "translationHr": "Razumjeti / Posjetiti (prošlo)",
          "exampleGerman": "Ich habe meine Eltern besucht.",
          "exampleHr": "Posjetio sam roditelje.",
          "note": "Prefiksi be-, ver-, er-, ent-, emp-, ge-, miss-, zer- nikad ne dobivaju 'ge-'.",
          "examples": [
            {
              "text": "Ich habe meine Eltern besucht.",
              "hr": "Posjetio sam roditelje."
            },
            {
              "text": "Hast du die neue Grammatik gut verstanden?",
              "hr": "Jesi li dobro razumio novu gramatiku?"
            },
            {
              "text": "Am Samstag haben wir das Museum in der Stadt besucht.",
              "hr": "U subotu smo posjetili muzej u gradu."
            }
          ]
        },
        {
          "id": "de-m09-10",
          "german": "einkaufen → hat eingekauft / anrufen → hat angerufen",
          "meta": "Odvojivi glagoli s haben",
          "pronunciationHr": "hat ajngekauft / hat angerufen",
          "translationHr": "Kupovati / Nazvati (prošlo)",
          "exampleGerman": "Ich habe dich gestern angerufen.",
          "exampleHr": "Jučer sam te nazvao.",
          "note": "Zapamti: prefiks + ge + osnova.",
          "examples": [
            {
              "text": "Ich habe dich gestern angerufen.",
              "hr": "Jučer sam te nazvao."
            },
            {
              "text": "Hast du schon für das Abendessen eingekauft?",
              "hr": "Jesi li već kupio namirnice za večeru?"
            },
            {
              "text": "Meine Kollegin hat mich heute früh im Büro angerufen.",
              "hr": "Kolegica me nazvala rano jutros u uredu."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m09-1",
          "type": "multiple_choice",
          "question": "Koji pomoćni glagol ide uz 'fahren' (putovati/voziti se) u perfektu?",
          "options": [
            "haben",
            "sein",
            "werden",
            "können"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m09-2",
          "type": "multiple_choice",
          "question": "Koji je točan Partizip II za glagol 'telefonieren'?",
          "options": [
            "getelefoniert",
            "telefoniert",
            "telefonieren",
            "telefoniertet"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m09-3",
          "type": "listening",
          "audioText": "Am Sonntag bin ich zu Hause geblieben",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "U nedjelju sam išao u kino",
            "U nedjelju sam ostao kod kuće",
            "U subotu sam radio cijeli dan",
            "Jučer sam te nazvao"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m09-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Jučer sam išao u kino'",
          "blocks": [
            "Ich",
            "bin",
            "gestern",
            "ins",
            "Kino",
            "gegangen"
          ],
          "correctOrder": [
            "Ich",
            "bin",
            "gestern",
            "ins",
            "Kino",
            "gegangen"
          ]
        },
        {
          "id": "q-de-m09-5",
          "type": "multiple_choice",
          "question": "Kako glasi Partizip II od odvojivog glagola 'einkaufen'?",
          "options": [
            "geeinkauft",
            "eingekauft",
            "einkauft",
            "kaufgeein"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m09-6",
          "type": "multiple_choice",
          "question": "Kako glasi Partizip II glagola 'essen' (jesti)?",
          "options": [
            "geesst",
            "gegessen",
            "geessen",
            "gesst"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m09-7",
          "type": "multiple_choice",
          "question": "Koja rečenica u Perfektu je točna za 'bleiben' (ostati)?",
          "options": [
            "Ich habe zu Hause geblieben.",
            "Ich bin zu Hause geblieben.",
            "Ich bin zu Hause gebleibt.",
            "Ich habe zu Hause gebleibt."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m09-8",
          "type": "listening",
          "audioText": "Ich habe dich gestern angerufen",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Jučer sam te nazvao",
            "Jučer sam te vidio u gradu",
            "Jučer sam kupio novu knjigu",
            "Jučer sam radio cijeli dan"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m09-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Jesi li vidio novi film?'",
          "blocks": [
            "Hast",
            "du",
            "den",
            "neuen",
            "Film",
            "gesehen?"
          ],
          "correctOrder": [
            "Hast",
            "du",
            "den",
            "neuen",
            "Film",
            "gesehen?"
          ]
        },
        {
          "id": "q-de-m09-10",
          "type": "multiple_choice",
          "question": "Koji glagol NE dobiva prefiks 'ge-' u Perfektu?",
          "options": [
            "kaufen",
            "besuchen",
            "lernen",
            "machen"
          ],
          "correctIndex": 1
        }
      ]
    },
    {
      "id": "de-a2-m10",
      "code": "DE_M10",
      "order": 10,
      "title": "Dativ i prijedlozi s dativom",
      "description": "Promjena članova u dativu, prijedlozi (mit, nach, aus, zu, von, bei, seit) i glagoli s dativom.",
      "introHr": "Dativ odgovara na pitanje 'Kome? Čemu?' (Wem?) i koristi se nakon određenih prijedloga. Članovi u dativu: der → dem, das → dem, die → der, množina die → den (+ -n na kraj imenice ako ga već nema).",
      "items": [
        {
          "id": "de-m10-1",
          "german": "dem / der / dem / den (+ -n)",
          "meta": "Određeni članovi u Dativu [M / F / N / Pl.]",
          "pronunciationHr": "dem / der / dem / den",
          "translationHr": "Članovi u Dativu",
          "exampleGerman": "Ich helfe dem Mann, der Frau und den Kindern.",
          "exampleHr": "Pomažem muškarcu, ženi i djeci.",
          "note": "Neodređeni članovi u dativu: einem (M/N), einer (F).",
          "examples": [
            {
              "text": "Ich helfe dem Mann, der Frau und den Kindern.",
              "hr": "Pomažem muškarcu, ženi i djeci."
            },
            {
              "text": "Ich gebe dem Kellner ein kleines Trinkgeld.",
              "hr": "Dajem konobaru malu napojnicu."
            },
            {
              "text": "Die Lehrerin erklärt den Schülern die Aufgabe.",
              "hr": "Učiteljica objašnjava učenicima zadatak."
            }
          ]
        },
        {
          "id": "de-m10-2",
          "german": "mir / dir / ihm / ihr / uns / euch / ihnen",
          "meta": "Osobne zamjenice u Dativu",
          "pronunciationHr": "mir / dir / im / ir / uns / ojh / inen",
          "translationHr": "Meni / Tebi / Njemu / Njoj / Nama / Vama / Njima",
          "exampleGerman": "Kannst du mir bitte helfen?",
          "exampleHr": "Možeš li mi molim te pomoći?",
          "note": "Wie geht es dir? – Mir geht es gut! (također je dativ).",
          "examples": [
            {
              "text": "Kannst du mir bitte helfen?",
              "hr": "Možeš li mi molim te pomoći?"
            },
            {
              "text": "Wie geht es dir heute? – Danke, mir geht es gut.",
              "hr": "Kako si danas? – Hvala, dobro sam."
            },
            {
              "text": "Ich habe ihm gestern eine lange Nachricht geschrieben.",
              "hr": "Jučer sam mu napisao dugu poruku."
            }
          ]
        },
        {
          "id": "de-m10-3",
          "german": "mit / ohne (Akk.)",
          "meta": "mit + Dativ",
          "pronunciationHr": "mit",
          "translationHr": "S / Sa (uvijek Dativ)",
          "exampleGerman": "Ich spreche mit meinem Freund.",
          "exampleHr": "Razgovaram sa svojim prijateljem.",
          "note": "mit dem Bus, mit der U-Bahn, mit den Freunden.",
          "examples": [
            {
              "text": "Ich spreche mit meinem Freund.",
              "hr": "Razgovaram sa svojim prijateljem."
            },
            {
              "text": "Am liebsten fahre ich mit dem Fahrrad zur Arbeit.",
              "hr": "Najradije idem biciklom na posao."
            },
            {
              "text": "Sie geht oft mit ihren Freunden ins Kino.",
              "hr": "Ona često ide s prijateljima u kino."
            }
          ]
        },
        {
          "id": "de-m10-4",
          "german": "bei / seit",
          "meta": "Uvijek Dativ",
          "pronunciationHr": "baj / zajt",
          "translationHr": "Kod (osobe/tvrtke) / Od (trajanje vremena)",
          "exampleGerman": "Ich wohne seit einem Jahr bei meiner Tante.",
          "exampleHr": "Živim već godinu dana kod svoje tete.",
          "note": "bei + dem = beim (beim Arzt = kod liječnika).",
          "examples": [
            {
              "text": "Ich wohne seit einem Jahr bei meiner Tante.",
              "hr": "Živim već godinu dana kod svoje tete."
            },
            {
              "text": "Ich lerne seit sechs Monaten intensiv Deutsch.",
              "hr": "Učim intenzivno njemački već šest mjeseci."
            },
            {
              "text": "Er arbeitet seit drei Jahren bei einer großen Firma.",
              "hr": "On radi već tri godine u jednoj velikoj tvrtki."
            }
          ]
        },
        {
          "id": "de-m10-5",
          "german": "aus / von / zu / nach",
          "meta": "Uvijek Dativ",
          "pronunciationHr": "aus / fon / cu / nah",
          "translationHr": "Iz / Od / K (kod) / Prema (nakon)",
          "exampleGerman": "Nach der Arbeit gehe ich zum Sport.",
          "exampleHr": "Nakon posla idem na sport.",
          "note": "zu + dem = zum; zu + der = zur; von + dem = vom.",
          "examples": [
            {
              "text": "Nach der Arbeit gehe ich zum Sport.",
              "hr": "Nakon posla idem na sport."
            },
            {
              "text": "Sie kommt gerade direkt vom Bahnhof.",
              "hr": "Ona upravo dolazi ravno s kolodvora."
            },
            {
              "text": "Um acht Uhr muss ich zur Universität gehen.",
              "hr": "U osam sati moram ići na fakultet."
            }
          ]
        },
        {
          "id": "de-m10-6",
          "german": "helfen (du hilfst, er hilft)",
          "meta": "Glagol s Dativom (e → i)",
          "pronunciationHr": "helfen (hilfst, hilft)",
          "translationHr": "Pomoći (kome)",
          "exampleGerman": "Ich helfe meiner Mutter in der Küche.",
          "exampleHr": "Pomažem svojoj majci u kuhinji.",
          "note": "Perfekt: hat geholfen.",
          "examples": [
            {
              "text": "Ich helfe meiner Mutter in der Küche.",
              "hr": "Pomažem svojoj majci u kuhinji."
            },
            {
              "text": "Mein Nachbar hilft mir oft beim Tragen.",
              "hr": "Moj susjed mi često pomaže pri nošenju."
            },
            {
              "text": "Kannst du deinem kleinen Bruder bei den Hausaufgaben helfen?",
              "hr": "Možeš li pomoći svom malom bratu oko zadaće?"
            }
          ]
        },
        {
          "id": "de-m10-7",
          "german": "danken / gratulieren",
          "meta": "Glagoli s Dativom",
          "pronunciationHr": "danken / gratuliren",
          "translationHr": "Zahvaliti / Čestitati (kome)",
          "exampleGerman": "Ich danke dir für das Geschenk!",
          "exampleHr": "Hvala ti za poklon!",
          "note": "Ich gratuliere dir zum Geburtstag! (Čestitam ti rođendan!).",
          "examples": [
            {
              "text": "Ich danke dir für das Geschenk!",
              "hr": "Hvala ti za poklon!"
            },
            {
              "text": "Wir gratulieren dir herzlich zum Geburtstag!",
              "hr": "Srdačno ti čestitamo rođendan!"
            },
            {
              "text": "Ich danke Ihnen vielmals für Ihre schnelle Antwort.",
              "hr": "Puno vam zahvaljujem na brzom odgovoru."
            }
          ]
        },
        {
          "id": "de-m10-8",
          "german": "gefallen (es gefällt) / schmecken",
          "meta": "Glagoli s Dativom",
          "pronunciationHr": "gefalen / šmeken",
          "translationHr": "Sviđati se / Biti ukusno (kome)",
          "exampleGerman": "Die Stadt gefällt mir sehr. Das Essen schmeckt uns.",
          "exampleHr": "Grad mi se jako sviđa. Hrana nam je ukusna.",
          "note": "U množini: Die Schuhe gefallen mir (Cipele mi se sviđaju).",
          "examples": [
            {
              "text": "Die Stadt gefällt mir sehr. Das Essen schmeckt uns.",
              "hr": "Grad mi se jako sviđa. Hrana nam je ukusna."
            },
            {
              "text": "Diese neuen Schuhe gefallen mir wirklich sehr.",
              "hr": "Ove nove cipele mi se stvarno jako sviđaju."
            },
            {
              "text": "Schmeckt dir die Suppe? – Ja, sie ist sehr lecker!",
              "hr": "Je li ti juha ukusna? – Da, jako je ukusna!"
            }
          ]
        },
        {
          "id": "de-m10-9",
          "german": "gehören / passen",
          "meta": "Glagoli s Dativom",
          "pronunciationHr": "gehören / pasen",
          "translationHr": "Pripadati / Odgovarati (veličina/termin)",
          "exampleGerman": "Wem gehört das Handy? – Es gehört mir.",
          "exampleHr": "Kome pripada mobitel? – Pripada meni.",
          "note": "Passt dir morgen um fünf? (Odgovara li ti sutra u 5?).",
          "examples": [
            {
              "text": "Wem gehört das Handy? – Es gehört mir.",
              "hr": "Kome pripada mobitel? – Pripada meni."
            },
            {
              "text": "Passt dir morgen Nachmittag um vier Uhr?",
              "hr": "Odgovara li ti sutra popodne u četiri sata?"
            },
            {
              "text": "Wem gehört die blaue Jacke auf dem Stuhl?",
              "hr": "Kome pripada plava jakna na stolici?"
            }
          ]
        },
        {
          "id": "de-m10-10",
          "german": "schenken / geben / zeigen",
          "meta": "Dativ (osoba) + Akuzativ (stvar)",
          "pronunciationHr": "šenken / geben / cajgen",
          "translationHr": "Pokloniti / Dati / Pokazati",
          "exampleGerman": "Ich schenke meinem Bruder ein Buch.",
          "exampleHr": "Poklanjam svom bratu knjigu.",
          "note": "Prvo ide osoba u dativu (meinem Bruder), pa stvar u akuzativu (ein Buch).",
          "examples": [
            {
              "text": "Ich schenke meinem Bruder ein Buch.",
              "hr": "Poklanjam svom bratu knjigu."
            },
            {
              "text": "Kannst du mir bitte den Weg zum Zentrum zeigen?",
              "hr": "Možeš li mi molim te pokazati put do centra?"
            },
            {
              "text": "Er gibt seiner Freundin zum Geburtstag schöne Blumen.",
              "hr": "On daje svojoj djevojci lijepo cvijeće za rođendan."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m10-1",
          "type": "multiple_choice",
          "question": "Kako se mijenja ženski član 'die' u dativu?",
          "options": [
            "dem",
            "der",
            "den",
            "das"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m10-2",
          "type": "multiple_choice",
          "question": "Koja je rečenica točna (die Arbeit)?",
          "options": [
            "Nach die Arbeit gehe ich nach Hause.",
            "Nach dem Arbeit gehe ich nach Hause.",
            "Nach der Arbeit gehe ich nach Hause.",
            "Nach den Arbeit gehe ich nach Hause."
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m10-3",
          "type": "listening",
          "audioText": "Die Stadt gefällt mir sehr",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Grad mi se jako sviđa",
            "Hrana nam je ukusna",
            "Mobitel pripada meni",
            "Pomažem svojoj majci"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m10-4",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Možeš li mi molim te pomoći?'",
          "blocks": [
            "Kannst",
            "du",
            "mir",
            "bitte",
            "helfen?"
          ],
          "correctOrder": [
            "Kannst",
            "du",
            "mir",
            "bitte",
            "helfen?"
          ]
        },
        {
          "id": "q-de-m10-5",
          "type": "multiple_choice",
          "question": "Što znači 'seit einem Jahr'?",
          "options": [
            "Za godinu dana",
            "Prije godinu dana",
            "Već godinu dana (od prije god. dana)",
            "Svake godine"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m10-6",
          "type": "multiple_choice",
          "question": "Dopuni u dativu: 'Ich fahre mit ___ Bus (der Bus).'",
          "options": [
            "den",
            "dem",
            "der",
            "das"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m10-7",
          "type": "multiple_choice",
          "question": "Što znači kratica 'beim' (npr. beim Arzt)?",
          "options": [
            "bei + der",
            "bei + dem",
            "bei + den",
            "bei + das"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m10-8",
          "type": "listening",
          "audioText": "Ich danke dir für das Geschenk",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Čestitam ti rođendan",
            "Hvala ti za poklon",
            "Poklanjam svom bratu knjigu",
            "Odgovara li ti sutra u pet?"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m10-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Poklanjam svom bratu knjigu'",
          "blocks": [
            "Ich",
            "schenke",
            "meinem",
            "Bruder",
            "ein",
            "Buch"
          ],
          "correctOrder": [
            "Ich",
            "schenke",
            "meinem",
            "Bruder",
            "ein",
            "Buch"
          ]
        },
        {
          "id": "q-de-m10-10",
          "type": "multiple_choice",
          "question": "Koji padež uvijek stoji iza prijedloga 'mit, nach, aus, zu, von, bei, seit'?",
          "options": [
            "Nominativ",
            "Akkusativ",
            "Dativ",
            "Genitiv"
          ],
          "correctIndex": 2
        }
      ]
    },
    {
      "id": "de-a2-m11",
      "code": "DE_M11",
      "order": 11,
      "title": "Zavisne rečenice (weil, dass, wenn)",
      "description": "Glagol na kraju rečenice, izražavanje uzroka, mišljenja i uvjeta.",
      "introHr": "Ovo je jedno od najvažnijih A2 pravila: u zavisnim rečenicama koje počinju veznicima 'weil' (jer), 'dass' (da) ili 'wenn' (ako/kad), konjugirani glagol SE SELI NA SAM KRAJ REČENICE! Ispred veznika uvijek dolazi zarez.",
      "items": [
        {
          "id": "de-m11-1",
          "german": "weil (glagol na kraju!)",
          "meta": "Uzrok (jer / zato što)",
          "pronunciationHr": "vajl",
          "translationHr": "Jer / Zato što",
          "exampleGerman": "Ich bleibe zu Hause, weil ich krank bin.",
          "exampleHr": "Ostajem kod kuće jer sam bolestan.",
          "note": "Usporedi: Ich bin krank → ..., weil ich krank BIN.",
          "examples": [
            {
              "text": "Ich bleibe zu Hause, weil ich krank bin.",
              "hr": "Ostajem kod kuće jer sam bolestan."
            },
            {
              "text": "Wir nehmen ein Taxi, weil wir zu spät sind.",
              "hr": "Uzimamo taksi jer kasnimo."
            },
            {
              "text": "Sie trinkt keinen Kaffee, weil sie keinen Kaffee mag.",
              "hr": "Ona ne pije kavu jer ne voli kavu."
            }
          ]
        },
        {
          "id": "de-m11-2",
          "german": "dass (glagol na kraju!)",
          "meta": "Izjavna zavisna rečenica (da)",
          "pronunciationHr": "das",
          "translationHr": "Da (uvijek s dva 's'!)",
          "exampleGerman": "Ich denke, dass Deutsch interessant ist.",
          "exampleHr": "Mislim da je njemački zanimljiv.",
          "note": "Često iza: Ich glaube, dass... / Ich hoffe, dass... / Ich weiß, dass...",
          "examples": [
            {
              "text": "Ich denke, dass Deutsch interessant ist.",
              "hr": "Mislim da je njemački zanimljiv."
            },
            {
              "text": "Ich hoffe, dass wir uns bald wiedersehen.",
              "hr": "Nadam se da ćemo se uskoro opet vidjeti."
            },
            {
              "text": "Weißt du, dass das Geschäft heute geschlossen ist?",
              "hr": "Znaš li da je trgovina danas zatvorena?"
            }
          ]
        },
        {
          "id": "de-m11-3",
          "german": "wenn (glagol na kraju!)",
          "meta": "Uvjet ili ponavljano vrijeme (ako / kad)",
          "pronunciationHr": "ven",
          "translationHr": "Ako / Kad",
          "exampleGerman": "Wenn das Wetter gut ist, gehen wir spazieren.",
          "exampleHr": "Ako je vrijeme dobro, idemo u šetnju.",
          "note": "Kad zavisna rečenica stoji PRVA, glavna rečenica odmah iza zareza počinje glagolom (Glagol, Glagol!).",
          "examples": [
            {
              "text": "Wenn das Wetter gut ist, gehen wir spazieren.",
              "hr": "Ako je vrijeme dobro, idemo u šetnju."
            },
            {
              "text": "Ich rufe dich an, wenn ich am Bahnhof ankomme.",
              "hr": "Nazvat ću te kad stignem na kolodvor."
            },
            {
              "text": "Wenn du Fragen hast, kannst du mich immer fragen.",
              "hr": "Ako imaš pitanja, uvijek me možeš pitati."
            }
          ]
        },
        {
          "id": "de-m11-4",
          "german": "ob (glagol na kraju!)",
          "meta": "Indirektno da/ne pitanje (li)",
          "pronunciationHr": "op",
          "translationHr": "Da li / Je li",
          "exampleGerman": "Ich weiß nicht, ob er heute kommt.",
          "exampleHr": "Ne znam dolazi li on danas.",
          "note": "Koristi se kad nema upitne riječi (W-riječi).",
          "examples": [
            {
              "text": "Ich weiß nicht, ob er heute kommt.",
              "hr": "Ne znam dolazi li on danas."
            },
            {
              "text": "Kannst du mir sagen, ob der Zug pünktlich fährt?",
              "hr": "Možeš li mi reći vozi li vlak na vrijeme?"
            },
            {
              "text": "Ich frage mich, ob das Restaurant noch offen ist.",
              "hr": "Pitam se je li restoran još otvoren."
            }
          ]
        },
        {
          "id": "de-m11-5",
          "german": "weil + Perfekt",
          "meta": "Pomoćni glagol na samom kraju",
          "pronunciationHr": "vajl",
          "translationHr": "Zavisna rečenica u prošlom vremenu",
          "exampleGerman": "Ich bin müde, weil ich lange gearbeitet habe.",
          "exampleHr": "Umoran sam jer sam dugo radio.",
          "note": "Konjugirani 'habe/bin' ide iza Partizipa II (gearbeitet habe).",
          "examples": [
            {
              "text": "Ich bin müde, weil ich lange gearbeitet habe.",
              "hr": "Umoran sam jer sam dugo radio."
            },
            {
              "text": "Sie ist glücklich, weil sie die Prüfung bestanden hat.",
              "hr": "Ona je sretna jer je položila ispit."
            },
            {
              "text": "Ich war überrascht, weil er so früh gekommen ist.",
              "hr": "Bio sam iznenađen jer je došao tako rano."
            }
          ]
        },
        {
          "id": "de-m11-6",
          "german": "weil + Modalni glagol",
          "meta": "Modalni glagol na samom kraju",
          "pronunciationHr": "vajl",
          "translationHr": "Zavisna rečenica s modalnim glagolom",
          "exampleGerman": "Ich lerne Deutsch, weil ich in München arbeiten möchte.",
          "exampleHr": "Učim njemački jer želim raditi u Münchenu.",
          "note": "Infinitiv ostaje predzadnji, a modalni ide skroz na kraj (arbeiten möchte).",
          "examples": [
            {
              "text": "Ich lerne Deutsch, weil ich in München arbeiten möchte.",
              "hr": "Učim njemački jer želim raditi u Münchenu."
            },
            {
              "text": "Ich komme nicht mit, weil ich heute Abend lernen muss.",
              "hr": "Ne idem s vama jer večeras moram učiti."
            },
            {
              "text": "Er spart Geld, weil er ein neues Auto kaufen will.",
              "hr": "Štedi novac jer želi kupiti novi auto."
            }
          ]
        },
        {
          "id": "de-m11-7",
          "german": "denn / aber / oder / und",
          "meta": "Pozicija 0 (glagol ostaje na 2. mjestu!)",
          "pronunciationHr": "den / aber / oder / unt",
          "translationHr": "Jer / Ali / Ili / I (ne mijenjaju red riječi)",
          "exampleGerman": "Ich bleibe zu Hause, denn ich bin krank.",
          "exampleHr": "Ostajem kod kuće jer sam bolestan.",
          "note": "'denn' znači isto što i 'weil', ali NE šalje glagol na kraj!",
          "examples": [
            {
              "text": "Ich bleibe zu Hause, denn ich bin krank.",
              "hr": "Ostajem kod kuće jer sam bolestan."
            },
            {
              "text": "Ich gehe früh schlafen, denn morgen habe ich einen Termin.",
              "hr": "Idem rano spavati jer sutra imam termin."
            },
            {
              "text": "Das Buch ist lang, aber es ist sehr spannend.",
              "hr": "Knjiga je duga, ali je jako uzbudljiva."
            }
          ]
        },
        {
          "id": "de-m11-8",
          "german": "deshalb / trotzdem",
          "meta": "Pozicija 1 (odmah slijedi glagol)",
          "pronunciationHr": "deshalp / trocdem",
          "translationHr": "Zato / Unatoč tome",
          "exampleGerman": "Es regnet, deshalb bleibe ich zu Hause.",
          "exampleHr": "Pada kiša, zato ostajem kod kuće.",
          "note": "Iza 'deshalb' i 'trotzdem' odmah ide glagol (deshalb bleibe ich).",
          "examples": [
            {
              "text": "Es regnet, deshalb bleibe ich zu Hause.",
              "hr": "Pada kiša, zato ostajem kod kuće."
            },
            {
              "text": "Ich habe Fieber, deshalb gehe ich heute zum Arzt.",
              "hr": "Imam temperaturu, zato danas idem liječniku."
            },
            {
              "text": "Es ist kalt, trotzdem fahren wir mit dem Fahrrad.",
              "hr": "Hladno je, unatoč tome idemo biciklom."
            }
          ]
        },
        {
          "id": "de-m11-9",
          "german": "Ich finde, dass... / Ich glaube, dass...",
          "meta": "Izricanje mišljenja",
          "pronunciationHr": "ih finde das / ih glaube das",
          "translationHr": "Smatram da... / Vjerujem da...",
          "exampleGerman": "Ich finde, dass der Kaffee hier super schmeckt.",
          "exampleHr": "Smatram da je kava ovdje super.",
          "note": "Odlične fraze za svakodnevnu konverzaciju.",
          "examples": [
            {
              "text": "Ich finde, dass der Kaffee hier super schmeckt.",
              "hr": "Smatram da je kava ovdje super."
            },
            {
              "text": "Ich glaube, dass diese Wohnung perfekt für uns ist.",
              "hr": "Vjerujem da je ovaj stan savršen za nas."
            },
            {
              "text": "Findest du, dass der Film wirklich so gut ist?",
              "hr": "Smatraš li da je film stvarno tako dobar?"
            }
          ]
        },
        {
          "id": "de-m11-10",
          "german": "als (glagol na kraju!)",
          "meta": "Jednokratni događaj u prošlosti (kad)",
          "pronunciationHr": "als",
          "translationHr": "Kad (samo za prošlost, jednom)",
          "exampleGerman": "Als ich ein Kind war, habe ich viel gespielt.",
          "exampleHr": "Kad sam bio dijete, puno sam se igrao.",
          "note": "Za sadašnjost, budućnost i ponavljane radnje koristi 'wenn'; za jednom u prošlosti 'als'.",
          "examples": [
            {
              "text": "Als ich ein Kind war, habe ich viel gespielt.",
              "hr": "Kad sam bio dijete, puno sam se igrao."
            },
            {
              "text": "Als ich in Berlin war, habe ich das Brandenburger Tor besucht.",
              "hr": "Kad sam bio u Berlinu, posjetio sam Brandenburška vrata."
            },
            {
              "text": "Als der Regen begann, waren wir schon zu Hause.",
              "hr": "Kad je kiša počela, mi smo već bili kod kuće."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m11-1",
          "type": "multiple_choice",
          "question": "Koja je rečenica s 'weil' gramatički točna?",
          "options": [
            "Ich komme nicht, weil ich habe keine Zeit.",
            "Ich komme nicht, weil ich keine Zeit habe.",
            "Ich komme nicht, weil habe ich keine Zeit.",
            "Ich komme nicht, weil keine Zeit ich habe."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m11-2",
          "type": "multiple_choice",
          "question": "Koji veznik znači 'jer', ali NE šalje glagol na kraj rečenice?",
          "options": [
            "weil",
            "dass",
            "denn",
            "wenn"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m11-3",
          "type": "listening",
          "audioText": "Ich weiß nicht, ob er heute kommt",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Znam da on danas dolazi",
            "Ne znam dolazi li on danas",
            "Ako on danas dođe, idemo u šetnju",
            "On ne dolazi jer je bolestan"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m11-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Mislim da je njemački zanimljiv'",
          "blocks": [
            "Ich",
            "denke,",
            "dass",
            "Deutsch",
            "interessant",
            "ist"
          ],
          "correctOrder": [
            "Ich",
            "denke,",
            "dass",
            "Deutsch",
            "interessant",
            "ist"
          ]
        },
        {
          "id": "q-de-m11-5",
          "type": "multiple_choice",
          "question": "Koji veznik koristiš za jednokratni događaj u prošlosti ('Kad sam bio dijete...')?",
          "options": [
            "wenn",
            "als",
            "ob",
            "deshalb"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m11-6",
          "type": "multiple_choice",
          "question": "Dopuni zavisnu rečenicu: 'Ich bin müde, weil ich lange ___.'",
          "options": [
            "habe gearbeitet",
            "gearbeitet habe",
            "arbeite habe",
            "gearbeitet bin"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m11-7",
          "type": "multiple_choice",
          "question": "Gdje stoji glagol iza priloga 'deshalb' ('Pada kiša, zato ostajem kod kuće')?",
          "options": [
            "Es regnet, deshalb ich bleibe zu Hause.",
            "Es regnet, deshalb bleibe ich zu Hause.",
            "Es regnet, deshalb zu Hause ich bleibe.",
            "Es regnet, deshalb ich zu Hause bleibe."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m11-8",
          "type": "listening",
          "audioText": "Wenn das Wetter gut ist, gehen wir spazieren",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Ako je vrijeme dobro, idemo u šetnju",
            "Iako pada kiša, idemo u šetnju",
            "Ostajemo kod kuće jer pada kiša",
            "Ne znam kakvo će vrijeme biti sutra"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m11-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Ostajem kod kuće jer sam bolestan'",
          "blocks": [
            "Ich",
            "bleibe",
            "zu",
            "Hause,",
            "weil",
            "ich",
            "krank",
            "bin"
          ],
          "correctOrder": [
            "Ich",
            "bleibe",
            "zu",
            "Hause,",
            "weil",
            "ich",
            "krank",
            "bin"
          ]
        },
        {
          "id": "q-de-m11-10",
          "type": "multiple_choice",
          "question": "Koja je razlika između 'das' i 'dass'?",
          "options": [
            "Nema razlike",
            "'das' je član/zamjenica, a 'dass' je veznik 'da'",
            "'dass' je množina od 'das'",
            "'dass' se koristi samo u prošlosti"
          ],
          "correctIndex": 1
        }
      ]
    },
    {
      "id": "de-a2-m12",
      "code": "DE_M12",
      "order": 12,
      "title": "Povratni glagoli, tijelo i zdravlje",
      "description": "Povratni glagoli (sich freuen, sich fühlen...), dijelovi tijela i odlazak liječniku.",
      "introHr": "Povratni glagoli u njemačkom koriste povratnu zamjenicu 'sich' koja se mijenja po licima: ich mich, du dich, er/sie/es sich, wir uns, ihr euch, sie/Sie sich. Za bol u tijelu najčešća je konstrukcija: 'Mir tut [dio tijela] weh.'",
      "items": [
        {
          "id": "de-m12-1",
          "german": "sich fühlen (ich fühle mich)",
          "meta": "Povratni glagol",
          "pronunciationHr": "zih fülen",
          "translationHr": "Osjećati se",
          "exampleGerman": "Ich fühle mich heute nicht so gut.",
          "exampleHr": "Danas se ne osjećam baš dobro.",
          "note": "Wie fühlst du dich? = Kako se osjećaš?",
          "examples": [
            {
              "text": "Ich fühle mich heute nicht so gut.",
              "hr": "Danas se ne osjećam baš dobro."
            },
            {
              "text": "Nach dem Urlaub fühle ich mich wieder fit.",
              "hr": "Nakon odmora opet se osjećam svježe i u formi."
            },
            {
              "text": "Wie fühlst du dich nach dem Medikament?",
              "hr": "Kako se osjećaš nakon lijeka?"
            }
          ]
        },
        {
          "id": "de-m12-2",
          "german": "sich freuen (auf / über)",
          "meta": "Povratni glagol",
          "pronunciationHr": "zih frojen",
          "translationHr": "Radovati se (budućem: auf / sadašnjem: über)",
          "exampleGerman": "Ich freue mich auf das Wochenende!",
          "exampleHr": "Radujem se vikendu!",
          "note": "auf = za nešto što tek dolazi; über = za nešto što se već dogodilo.",
          "examples": [
            {
              "text": "Ich freue mich auf das Wochenende!",
              "hr": "Radujem se vikendu!"
            },
            {
              "text": "Wir freuen uns sehr über dein schönes Geschenk.",
              "hr": "Jako se veselimo tvom lijepom poklonu."
            },
            {
              "text": "Freust du dich schon auf die Sommerferien?",
              "hr": "Veseliš li se već ljetnim praznicima?"
            }
          ]
        },
        {
          "id": "de-m12-3",
          "german": "sich treffen (er trifft sich)",
          "meta": "Povratni glagol (e → i)",
          "pronunciationHr": "zih trefen",
          "translationHr": "Naći se / Susresti se",
          "exampleGerman": "Wir treffen uns um sechs Uhr am Bahnhof.",
          "exampleHr": "Nalazimo se u šest sati na kolodvoru.",
          "note": "sich treffen mit + Dativ (Ich treffe mich mit Anna).",
          "examples": [
            {
              "text": "Wir treffen uns um sechs Uhr am Bahnhof.",
              "hr": "Nalazimo se u šest sati na kolodvoru."
            },
            {
              "text": "Ich treffe mich heute Nachmittag mit meinem Bruder.",
              "hr": "Danas popodne nalazim se sa svojim bratom."
            },
            {
              "text": "Wo sollen wir uns morgen zum Mittagessen treffen?",
              "hr": "Gdje bismo se sutra trebali naći na ručku?"
            }
          ]
        },
        {
          "id": "de-m12-4",
          "german": "sich beeilen / sich ausruhen",
          "meta": "Povratni glagoli",
          "pronunciationHr": "zih beajlen / zih ausruen",
          "translationHr": "Požuriti se / Odmoriti se",
          "exampleGerman": "Beeil dich, der Zug fährt gleich ab!",
          "exampleHr": "Požuri, vlak odmah kreće!",
          "note": "Du musst dich ausruhen = Moraš se odmoriti.",
          "examples": [
            {
              "text": "Beeil dich, der Zug fährt gleich ab!",
              "hr": "Požuri, vlak odmah kreće!"
            },
            {
              "text": "Am Sonntag möchte ich mich einfach zu Hause ausruhen.",
              "hr": "U nedjelju se jednostavno želim odmoriti kod kuće."
            },
            {
              "text": "Wir müssen uns beeilen, sonst verpassen wir den Bus.",
              "hr": "Moramo požuriti, inače ćemo propustiti autobus."
            }
          ]
        },
        {
          "id": "de-m12-5",
          "german": "sich interessieren für (+ Akk.)",
          "meta": "Povratni glagol",
          "pronunciationHr": "zih interesiren für",
          "translationHr": "Zanimati se za",
          "exampleGerman": "Ich interessiere mich für Musik und Geschichte.",
          "exampleHr": "Zanimam se za glazbu i povijest.",
          "note": "Uvijek ide s prijedlogom 'für'.",
          "examples": [
            {
              "text": "Ich interessiere mich für Musik und Geschichte.",
              "hr": "Zanimam se za glazbu i povijest."
            },
            {
              "text": "Interessierst du dich für moderne Kunst oder Sport?",
              "hr": "Zanimaš li se za modernu umjetnost ili sport?"
            },
            {
              "text": "Mein Sohn interessiert sich sehr für Informatik.",
              "hr": "Moj sin se jako zanima za informatiku."
            }
          ]
        },
        {
          "id": "de-m12-6",
          "german": "der Kopf / der Hals / der Rücken",
          "meta": "[M] Dijelovi tijela",
          "pronunciationHr": "kopf / hals / rüken",
          "translationHr": "Glava / Grlo (vrat) / Leđa",
          "exampleGerman": "Mein Kopf tut weh. / Ich habe Kopfschmerzen.",
          "exampleHr": "Boli me glava. / Imam glavobolju.",
          "note": "Dodavanjem '-schmerzen' na dio tijela dobivaš bol (Halsschmerzen, Rückenschmerzen).",
          "examples": [
            {
              "text": "Mein Kopf tut weh. / Ich habe Kopfschmerzen.",
              "hr": "Boli me glava. / Imam glavobolju."
            },
            {
              "text": "Ich habe starke Rückenschmerzen vom langen Sitzen.",
              "hr": "Imam jake bolove u leđima od dugog sjedenja."
            },
            {
              "text": "Mein Hals tut weh, ich kann kaum sprechen.",
              "hr": "Grlo me boli, jedva mogu govoriti."
            }
          ]
        },
        {
          "id": "de-m12-7",
          "german": "der Bauch / das Bein / der Arm",
          "meta": "[M] / [N] / [M]",
          "pronunciationHr": "bauh / bajn / arm",
          "translationHr": "Trbuh / Noga / Ruka",
          "exampleGerman": "Mir tun die Beine weh.",
          "exampleHr": "Bole me noge.",
          "note": "Jednina: tut weh; Množina: tun weh.",
          "examples": [
            {
              "text": "Mir tun die Beine weh.",
              "hr": "Bole me noge."
            },
            {
              "text": "Nach dem schnellen Essen habe ich Bauchschmerzen.",
              "hr": "Nakon brzog jela imam bolove u trbuhu."
            },
            {
              "text": "Er hat sich beim Fußball den Arm verletzt.",
              "hr": "Ozlijedio je ruku na nogometu."
            }
          ]
        },
        {
          "id": "de-m12-8",
          "german": "das Fieber / der Husten / der Schnupfen",
          "meta": "[N] / [M] / [M] Simptomi",
          "pronunciationHr": "fiber / husten / šnupfen",
          "translationHr": "Temperatura (groznica) / Kašalj / Hunjavica",
          "exampleGerman": "Ich bin erkältet und habe Fieber.",
          "exampleHr": "Prehlađen sam i imam temperaturu.",
          "note": "erkältet sein = biti prehlađen.",
          "examples": [
            {
              "text": "Ich bin erkältet und habe Fieber.",
              "hr": "Prehlađen sam i imam temperaturu."
            },
            {
              "text": "Im Winter haben viele Kinder Husten und Schnupfen.",
              "hr": "Zimi mnoga djeca imaju kašalj i hunjavicu."
            },
            {
              "text": "Wenn das Fieber hoch ist, musst du im Bett bleiben.",
              "hr": "Ako je temperatura visoka, moraš ostati u krevetu."
            }
          ]
        },
        {
          "id": "de-m12-9",
          "german": "der Arzt, -̈e / der Termin, -e",
          "meta": "[M] / [M]",
          "pronunciationHr": "arct / termin",
          "translationHr": "Liječnik / Termin",
          "exampleGerman": "Ich möchte einen Termin beim Arzt machen.",
          "exampleHr": "Želio bih zakazati termin kod liječnika.",
          "note": "die Apotheke = ljekarna; das Rezept = recept.",
          "examples": [
            {
              "text": "Ich möchte einen Termin beim Arzt machen.",
              "hr": "Želio bih zakazati termin kod liječnika."
            },
            {
              "text": "Die Ärztin hat mir ein Rezept für die Apotheke gegeben.",
              "hr": "Liječnica mi je dala recept za ljekarnu."
            },
            {
              "text": "Mein Termin beim Zahnarzt ist am Donnerstag um zehn.",
              "hr": "Moj termin kod zubara je u četvrtak u deset."
            }
          ]
        },
        {
          "id": "de-m12-10",
          "german": "Gute Besserung!",
          "meta": "Izraz",
          "pronunciationHr": "gute beserung",
          "translationHr": "Brzo ozdravi! / Želim ti brz oporavak!",
          "exampleGerman": "Du bist krank? Oh nein, gute Besserung!",
          "exampleHr": "Bolestan si? O ne, brzo ozdravi!",
          "note": "Standardna fraza kad je netko bolestan ili ozlijeđen.",
          "examples": [
            {
              "text": "Du bist krank? Oh nein, gute Besserung!",
              "hr": "Bolestan si? O ne, brzo ozdravi!"
            },
            {
              "text": "Ruh dich gut aus und gute Besserung!",
              "hr": "Dobro se odmori i brzo ozdravi!"
            },
            {
              "text": "Vielen Dank für deine lieben Wünsche, mir geht es schon besser.",
              "hr": "Puno hvala na lijepim željama, već mi je bolje."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m12-1",
          "type": "multiple_choice",
          "question": "Koja je povratna zamjenica za 'ich' (npr. 'Osjećam se dobro')?",
          "options": [
            "sich",
            "mich",
            "dich",
            "uns"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m12-2",
          "type": "multiple_choice",
          "question": "Kako kažeš 'Boli me glava'?",
          "options": [
            "Mein Kopf ist weh.",
            "Mein Kopf tut weh.",
            "Mein Kopf macht weh.",
            "Mein Kopf hat weh."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m12-3",
          "type": "listening",
          "audioText": "Ich freue mich auf das Wochenende",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Danas se ne osjećam dobro",
            "Radujem se vikendu",
            "Nalazimo se na kolodvoru",
            "Zanimam se za glazbu"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m12-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Prehlađen sam i imam temperaturu'",
          "blocks": [
            "Ich",
            "bin",
            "erkältet",
            "und",
            "habe",
            "Fieber"
          ],
          "correctOrder": [
            "Ich",
            "bin",
            "erkältet",
            "und",
            "habe",
            "Fieber"
          ]
        },
        {
          "id": "q-de-m12-5",
          "type": "multiple_choice",
          "question": "Što znači 'Gute Besserung!'?",
          "options": [
            "Sretan put!",
            "Brzo ozdravi!",
            "Dobar tek!",
            "Puno sreće!"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m12-6",
          "type": "multiple_choice",
          "question": "Koja povratna zamjenica ide uz 'wir' ('Nalazimo se u šest')?",
          "options": [
            "sich",
            "mich",
            "uns",
            "euch"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m12-7",
          "type": "multiple_choice",
          "question": "Koji prijedlog uvijek stoji uz 'sich interessieren'?",
          "options": [
            "auf",
            "mit",
            "für",
            "über"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m12-8",
          "type": "listening",
          "audioText": "Ich möchte einen Termin beim Arzt machen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Moram se odmoriti kod kuće",
            "Želio bih zakazati termin kod liječnika",
            "Imam jaku glavobolju i temperaturu",
            "Požuri, vlak odmah kreće!"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m12-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Bole me noge'",
          "blocks": [
            "Mir",
            "tun",
            "die",
            "Beine",
            "weh"
          ],
          "correctOrder": [
            "Mir",
            "tun",
            "die",
            "Beine",
            "weh"
          ]
        },
        {
          "id": "q-de-m12-10",
          "type": "multiple_choice",
          "question": "Što znači 'sich ausruhen'?",
          "options": [
            "Požuriti se",
            "Odmoriti se",
            "Zanimati se",
            "Sastati se"
          ],
          "correctIndex": 1
        }
      ]
    },
    {
      "id": "de-a2-m13",
      "code": "DE_M13",
      "order": 13,
      "title": "Uspoređivanje pridjeva (Komparativ / Superlativ) i odjeća",
      "description": "Tvorba komparativa i superlativa, nepravilni oblici, als vs wie te odjeća i boje.",
      "introHr": "Komparativ se tvori dodavanjem '-er' na pridjev (schnell → schneller), a superlativ s 'am ...-sten' (am schnellsten). Kod usporedbe različitih stvari koristi se 'als' (nego), a za jednake stvari 'so ... wie' (tako ... kao).",
      "items": [
        {
          "id": "de-m13-1",
          "german": "schnell – schneller – am schnellsten",
          "meta": "Pravilno uspoređivanje",
          "pronunciationHr": "šnel – šneler – am šnelsten",
          "translationHr": "Brz – brži – najbrži",
          "exampleGerman": "Der Zug ist schneller als der Bus.",
          "exampleHr": "Vlak je brži od autobusa.",
          "note": "Pridjevi na -t, -d, -s, -ß, -z dobivaju -esten (alt → am ältesten).",
          "examples": [
            {
              "text": "Der Zug ist schneller als der Bus.",
              "hr": "Vlak je brži od autobusa."
            },
            {
              "text": "Das Flugzeug ist am schnellsten, aber auch teuer.",
              "hr": "Avion je najbrži, ali i skup."
            },
            {
              "text": "Im Sommer sind die Tage länger als im Winter.",
              "hr": "Ljeti su dani duži nego zimi."
            }
          ]
        },
        {
          "id": "de-m13-2",
          "german": "groß – größer – am größten",
          "meta": "Umlaut u komparativu i superlativu",
          "pronunciationHr": "gros – gröser – am grösten",
          "translationHr": "Velik – veći – najveći",
          "exampleGerman": "München ist größer als Zagreb.",
          "exampleHr": "München je veći od Zagreba.",
          "note": "Kratki pridjevi s a, o, u često dobivaju umlaut (alt → älter, jung → jünger, warm → wärmer).",
          "examples": [
            {
              "text": "München ist größer als Zagreb.",
              "hr": "München je veći od Zagreba."
            },
            {
              "text": "Mein älterer Bruder wohnt in Hamburg.",
              "hr": "Moj stariji brat živi u Hamburgu."
            },
            {
              "text": "Im August ist es hier am wärmsten.",
              "hr": "U kolovozu je ovdje najtoplije."
            }
          ]
        },
        {
          "id": "de-m13-3",
          "german": "gut – besser – am besten",
          "meta": "Nepravilno uspoređivanje",
          "pronunciationHr": "gut – beser – am besten",
          "translationHr": "Dobar – bolji – najbolji",
          "exampleGerman": "Dieses Restaurant ist besser als das andere.",
          "exampleHr": "Ovaj restoran je bolji od onog drugog.",
          "note": "Jedan od najčešćih nepravilnih oblika – obavezno naučiti napamet.",
          "examples": [
            {
              "text": "Dieses Restaurant ist besser als das andere.",
              "hr": "Ovaj restoran je bolji od onog drugog."
            },
            {
              "text": "Heute fühle ich mich schon viel besser als gestern.",
              "hr": "Danas se već osjećam puno bolje nego jučer."
            },
            {
              "text": "Welcher Kaffee schmeckt dir am besten?",
              "hr": "Koja kava ti je najukusnija?"
            }
          ]
        },
        {
          "id": "de-m13-4",
          "german": "viel – mehr – am meisten / gern – lieber – am liebsten",
          "meta": "Nepravilno uspoređivanje",
          "pronunciationHr": "fil – mer – am majsten / gern – liber – am lipsten",
          "translationHr": "Mnogo – više – najviše / Rado – radije – najradije",
          "exampleGerman": "Ich trinke lieber Tee als Kaffee.",
          "exampleHr": "Radije pijem čaj nego kavu.",
          "note": "Am liebsten esse ich Pizza = Najradije jedem pizzu.",
          "examples": [
            {
              "text": "Ich trinke lieber Tee als Kaffee.",
              "hr": "Radije pijem čaj nego kavu."
            },
            {
              "text": "Am liebsten verbringe ich meinen Urlaub am Meer.",
              "hr": "Najradije provodim godišnji odmor na moru."
            },
            {
              "text": "Dieses Jahr habe ich mehr Zeit zum Lesen.",
              "hr": "Ove godine imam više vremena za čitanje."
            }
          ]
        },
        {
          "id": "de-m13-5",
          "german": "so ... wie / ... als",
          "meta": "Jednakost vs Razlika",
          "pronunciationHr": "zo ... vi / als",
          "translationHr": "Tako ... kao / ... nego (od)",
          "exampleGerman": "Die Jacke ist genauso teuer wie der Mantel.",
          "exampleHr": "Jakna je jednako skupa kao kaput.",
          "note": "Nikad ne koristi 'wie' uz komparativ (uvijek 'größer als', nikad 'größer wie').",
          "examples": [
            {
              "text": "Die Jacke ist genauso teuer wie der Mantel.",
              "hr": "Jakna je jednako skupa kao kaput."
            },
            {
              "text": "Mein Bruder ist genau so groß wie mein Vater.",
              "hr": "Moj brat je jednako visok kao moj otac."
            },
            {
              "text": "Die neue Wohnung ist viel heller als die alte.",
              "hr": "Novi stan je puno svjetliji od starog."
            }
          ]
        },
        {
          "id": "de-m13-6",
          "german": "die Hose, -n / das Hemd, -en / der Pullover, -",
          "meta": "[F] / [N] / [M] Odjeća",
          "pronunciationHr": "hoze / hemt / pulover",
          "translationHr": "Hlače / Košulja / Pulover",
          "exampleGerman": "Die blaue Hose passt mir sehr gut.",
          "exampleHr": "Plave hlače mi jako dobro pristaju.",
          "note": "die Jeans = traperice; das T-Shirt = majica.",
          "examples": [
            {
              "text": "Die blaue Hose passt mir sehr gut.",
              "hr": "Plave hlače mi jako dobro pristaju."
            },
            {
              "text": "Im Büro trägt er meistens ein weißes Hemd.",
              "hr": "U uredu najčešće nosi bijelu košulju."
            },
            {
              "text": "Der graue Pullover ist weich und sehr warm.",
              "hr": "Sivi pulover je mekan i jako topao."
            }
          ]
        },
        {
          "id": "de-m13-7",
          "german": "die Jacke, -n / der Schuh, -e / der Mantel, -̈",
          "meta": "[F] / [M] / [M] Odjeća",
          "pronunciationHr": "jake / šu / mantel",
          "translationHr": "Jakna / Cipela / Kaput",
          "exampleGerman": "Ich suche warme Schuhe für den Winter.",
          "exampleHr": "Tražim tople cipele za zimu.",
          "note": "Množina: die Schuhe (cipele).",
          "examples": [
            {
              "text": "Ich suche warme Schuhe für den Winter.",
              "hr": "Tražim tople cipele za zimu."
            },
            {
              "text": "Nimm heute deinen Mantel mit, draußen ist es windig.",
              "hr": "Uzmi danas svoj kaput, vani je vjetrovito."
            },
            {
              "text": "Die rote Jacke hängt dort vorne im Schaufenster.",
              "hr": "Crvena jakna visi tamo naprijed u izlogu."
            }
          ]
        },
        {
          "id": "de-m13-8",
          "german": "schwarz / weiß / blau / rot / grün",
          "meta": "Boje",
          "pronunciationHr": "švarc / vajs / blau / rot / grün",
          "translationHr": "Crna / Bijela / Plava / Crvena / Zelena",
          "exampleGerman": "Hast du das Hemd auch in Schwarz?",
          "exampleHr": "Imate li ovu košulju i u crnoj boji?",
          "note": "grau = siva; braun = smeđa; gelb = žuta.",
          "examples": [
            {
              "text": "Hast du das Hemd auch in Schwarz?",
              "hr": "Imate li ovu košulju i u crnoj boji?"
            },
            {
              "text": "Meine Lieblingsfarbe ist Dunkelblau.",
              "hr": "Moja omiljena boja je tamnoplava."
            },
            {
              "text": "Das grüne Kleid steht dir wirklich fantastisch!",
              "hr": "Zelena haljina ti stvarno fantastično stoji!"
            }
          ]
        },
        {
          "id": "de-m13-9",
          "german": "anprobieren / tragen (er trägt)",
          "meta": "Odvojivi / jaki glagol (a → ä)",
          "pronunciationHr": "anprobiren / tragen (trekt)",
          "translationHr": "Isprobati (odjeću) / Nositi (odjeću)",
          "exampleGerman": "Kann ich die Jacke mal anprobieren?",
          "exampleHr": "Mogu li isprobati ovu jaknu?",
          "note": "die Umkleidekabine = kabina za presvlačenje.",
          "examples": [
            {
              "text": "Kann ich die Jacke mal anprobieren?",
              "hr": "Mogu li isprobati ovu jaknu?"
            },
            {
              "text": "Wo ist bitte die Umkleidekabine? Ich möchte die Hose anprobieren.",
              "hr": "Gdje je molim kabina za presvlačenje? Želio bih isprobati hlače."
            },
            {
              "text": "Im Sommer trägt sie fast immer ein leichtes T-Shirt.",
              "hr": "Ljeti ona gotovo uvijek nosi laganu majicu."
            }
          ]
        },
        {
          "id": "de-m13-10",
          "german": "die Größe, -n / zu groß / zu klein",
          "meta": "[F] Kupovina odjeće",
          "pronunciationHr": "gröse / cu gros / cu klajn",
          "translationHr": "Veličina / Preveliko / Premalo",
          "exampleGerman": "Haben Sie das eine Nummer größer?",
          "exampleHr": "Imate li ovo jedan broj veće?",
          "note": "zu + pridjev = previše (zu eng = preusko, zu weit = preširoko).",
          "examples": [
            {
              "text": "Haben Sie das eine Nummer größer?",
              "hr": "Imate li ovo jedan broj veće?"
            },
            {
              "text": "Welche Größe tragen Sie? – Ich habe Größe M.",
              "hr": "Koju veličinu nosite? – Nosim veličinu M."
            },
            {
              "text": "Diese Schuhe sind mir leider etwas zu eng.",
              "hr": "Ove cipele su mi nažalost malo preuske."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m13-1",
          "type": "multiple_choice",
          "question": "Koji je točan komparativ i superlativ od 'gut'?",
          "options": [
            "guter – am gutsten",
            "besser – am besten",
            "mehr – am meisten",
            "lieber – am liebsten"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m13-2",
          "type": "multiple_choice",
          "question": "Koja je rečenica gramatički točna?",
          "options": [
            "Der Zug ist schneller wie der Bus.",
            "Der Zug ist schneller als der Bus.",
            "Der Zug ist so schneller als der Bus.",
            "Der Zug ist am schnellsten als der Bus."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m13-3",
          "type": "listening",
          "audioText": "Ich trinke lieber Tee als Kaffee",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Pijem samo kavu",
            "Radije pijem čaj nego kavu",
            "Najradije pijem vodu",
            "Čaj je skuplji od kave"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m13-4",
          "type": "sentence_build",
          "question": "Složi pitanje: 'Mogu li isprobati ovu jaknu?'",
          "blocks": [
            "Kann",
            "ich",
            "die",
            "Jacke",
            "anprobieren?"
          ],
          "correctOrder": [
            "Kann",
            "ich",
            "die",
            "Jacke",
            "anprobieren?"
          ]
        },
        {
          "id": "q-de-m13-5",
          "type": "multiple_choice",
          "question": "Što znači 'eine Nummer größer'?",
          "options": [
            "Jedan broj manje",
            "Jedan broj veće",
            "Preusko",
            "U crnoj boji"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m13-6",
          "type": "multiple_choice",
          "question": "Kako glasi superlativ od 'viel' (puno)?",
          "options": [
            "am vielsten",
            "am mehrsten",
            "am meisten",
            "am besten"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m13-7",
          "type": "multiple_choice",
          "question": "Dopuni usporedbu jednakosti: 'Die Jacke ist genauso teuer ___ der Mantel.'",
          "options": [
            "als",
            "wie",
            "so",
            "denn"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m13-8",
          "type": "listening",
          "audioText": "Die blaue Hose passt mir sehr gut",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Plave hlače mi jako dobro pristaju",
            "Tražim tople cipele za zimu",
            "Imate li ovu košulju u crnoj boji?",
            "München je veći od Zagreba"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m13-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'München je veći od Zagreba'",
          "blocks": [
            "München",
            "ist",
            "größer",
            "als",
            "Zagreb"
          ],
          "correctOrder": [
            "München",
            "ist",
            "größer",
            "als",
            "Zagreb"
          ]
        },
        {
          "id": "q-de-m13-10",
          "type": "multiple_choice",
          "question": "Što znači glagol 'anprobieren' pri kupovini odjeće?",
          "options": [
            "Platiti",
            "Isprobati",
            "Vratiti",
            "Oprati"
          ],
          "correctIndex": 1
        }
      ]
    },
    {
      "id": "de-a2-m14",
      "code": "DE_M14",
      "order": 14,
      "title": "Präteritum za sein, haben i modalne glagole",
      "description": "Prošlo vrijeme za sein, haben i modalne glagole (war, hatte, konnte, musste, wollte, durfte).",
      "introHr": "Iako se za većinu glagola u govoru koristi Perfekt, za 'sein', 'haben' i sve modalne glagole (können, müssen, wollen, dürfen) Nijemci u govoru gotovo UVIJEK koriste Präteritum (war, hatte, konnte, musste...). Dobra vijest: 1. lice (ich) i 3. lice (er/sie/es) su uvijek IDENTIČNI!",
      "items": [
        {
          "id": "de-m14-1",
          "german": "sein → war (ich war, du warst, er war, wir waren)",
          "meta": "Präteritum (biti)",
          "pronunciationHr": "var, varst, varen",
          "translationHr": "Bio sam / Bili smo",
          "exampleGerman": "Gestern war ich sehr müde.",
          "exampleHr": "Jučer sam bio jako umoran.",
          "note": "Koristi se stalno umjesto 'bin gewesen'.",
          "examples": [
            {
              "text": "Gestern war ich sehr müde.",
              "hr": "Jučer sam bio jako umoran."
            },
            {
              "text": "Wo warst du am Samstagabend?",
              "hr": "Gdje si bio u subotu navečer?"
            },
            {
              "text": "Unser Urlaub in Österreich war wirklich entspannend.",
              "hr": "Naš odmor u Austriji bio je stvarno opuštajući."
            }
          ]
        },
        {
          "id": "de-m14-2",
          "german": "haben → hatte (ich hatte, du hattest, wir hatten)",
          "meta": "Präteritum (imati)",
          "pronunciationHr": "hate, hatest, haten",
          "translationHr": "Imao sam / Imali smo",
          "exampleGerman": "Letzte Woche hatte ich keine Zeit.",
          "exampleHr": "Prošli tjedan nisam imao vremena.",
          "note": "Koristi se puno češće nego 'habe gehabt'.",
          "examples": [
            {
              "text": "Letzte Woche hatte ich keine Zeit.",
              "hr": "Prošli tjedan nisam imao vremena."
            },
            {
              "text": "Als Kind hatte ich ein rotes Fahrrad.",
              "hr": "Kao dijete imao sam crveni bicikl."
            },
            {
              "text": "Hattet ihr auf der Reise schönes Wetter?",
              "hr": "Jeste li imali lijepo vrijeme na putovanju?"
            }
          ]
        },
        {
          "id": "de-m14-3",
          "german": "können → konnte (ich/er konnte, wir konnten)",
          "meta": "Modalni u Präteritumu (gubi umlaut!)",
          "pronunciationHr": "konte, konten",
          "translationHr": "Mogao sam / Znao sam",
          "exampleGerman": "Ich konnte gestern leider nicht kommen.",
          "exampleHr": "Jučer nažalost nisam mogao doći.",
          "note": "Svi modalni glagoli s umlautom (können, müssen, dürfen) GUBE umlaut u Präteritumu!",
          "examples": [
            {
              "text": "Ich konnte gestern leider nicht kommen.",
              "hr": "Jučer nažalost nisam mogao doći."
            },
            {
              "text": "Mit fünf Jahren konnte sie schon lesen.",
              "hr": "S pet godina već je znala čitati."
            },
            {
              "text": "Wegen des Lärms konnte ich nicht gut schlafen.",
              "hr": "Zbog buke nisam mogao dobro spavati."
            }
          ]
        },
        {
          "id": "de-m14-4",
          "german": "müssen → musste (ich/er musste, wir mussten)",
          "meta": "Modalni u Präteritumu",
          "pronunciationHr": "muste, musten",
          "translationHr": "Morao sam",
          "exampleGerman": "Am Montag musste ich lange arbeiten.",
          "exampleHr": "U ponedjeljak sam morao dugo raditi.",
          "note": "Glavni glagol (arbeiten) ostaje u infinitivu na kraju rečenice.",
          "examples": [
            {
              "text": "Am Montag musste ich lange arbeiten.",
              "hr": "U ponedjeljak sam morao dugo raditi."
            },
            {
              "text": "Gestern musste ich noch schnell zum Supermarkt gehen.",
              "hr": "Jučer sam morao još brzo otići do supermarketa."
            },
            {
              "text": "Wir mussten eine halbe Stunde auf den Zug warten.",
              "hr": "Morali smo pola sata čekati vlak."
            }
          ]
        },
        {
          "id": "de-m14-5",
          "german": "wollen → wollte (ich/er wollte, wir wollten)",
          "meta": "Modalni u Präteritumu",
          "pronunciationHr": "volte, volten",
          "translationHr": "Htio sam / Želio sam",
          "exampleGerman": "Als Kind wollte ich Pilot werden.",
          "exampleHr": "Kao dijete sam htio postati pilot.",
          "note": "werden = postati.",
          "examples": [
            {
              "text": "Als Kind wollte ich Pilot werden.",
              "hr": "Kao dijete sam htio postati pilot."
            },
            {
              "text": "Eigentlich wollte ich heute Sport machen, aber es regnet.",
              "hr": "Zapravo sam danas htio vježbati, ali pada kiša."
            },
            {
              "text": "Sie wollte schon immer einmal nach Japan reisen.",
              "hr": "Ona je oduvijek jednom htjela putovati u Japan."
            }
          ]
        },
        {
          "id": "de-m14-6",
          "german": "dürfen → durfte (ich/er durfte, wir durften)",
          "meta": "Modalni u Präteritumu",
          "pronunciationHr": "durfte, durften",
          "translationHr": "Smio sam",
          "exampleGerman": "Früher durfte man im Restaurant rauchen.",
          "exampleHr": "Prije se smjelo pušiti u restoranu.",
          "note": "früher = ranije, prije.",
          "examples": [
            {
              "text": "Früher durfte man im Restaurant rauchen.",
              "hr": "Prije se smjelo pušiti u restoranu."
            },
            {
              "text": "Als Kinder durften wir abends nur eine Stunde fernsehen.",
              "hr": "Kao djeca navečer smo smjeli gledati TV samo sat vremena."
            },
            {
              "text": "Im Museum durfte man leider keine Fotos machen.",
              "hr": "U muzeju se nažalost nije smjelo fotografirati."
            }
          ]
        },
        {
          "id": "de-m14-7",
          "german": "sollen → sollte (ich/er sollte, wir sollten)",
          "meta": "Modalni u Präteritumu",
          "pronunciationHr": "zolte, zolten",
          "translationHr": "Trebao sam",
          "exampleGerman": "Der Arzt sagte, ich sollte mehr schlafen.",
          "exampleHr": "Liječnik je rekao da bih trebao više spavati.",
          "note": "sollte se često koristi i za davanje savjeta (Du solltest... = Trebao bi...).",
          "examples": [
            {
              "text": "Der Arzt sagte, ich sollte mehr schlafen.",
              "hr": "Liječnik je rekao da bih trebao više spavati."
            },
            {
              "text": "Ich sollte eigentlich um acht im Büro sein.",
              "hr": "Zapravo sam trebao biti u uredu u osam."
            },
            {
              "text": "Du solltest bei diesem Wetter eine warme Jacke anziehen.",
              "hr": "Trebao bi po ovakvom vremenu obući toplu jaknu."
            }
          ]
        },
        {
          "id": "de-m14-8",
          "german": "es gibt → es gab",
          "meta": "Präteritum od 'es gibt'",
          "pronunciationHr": "es gap",
          "translationHr": "Bilo je / Postojalo je",
          "exampleGerman": "Auf der Party gab es viel Essen.",
          "exampleHr": "Na zabavi je bilo puno hrane.",
          "note": "Vrlo korisna fraza za prepričavanje događaja.",
          "examples": [
            {
              "text": "Auf der Party gab es viel Essen.",
              "hr": "Na zabavi je bilo puno hrane."
            },
            {
              "text": "Zum Frühstück gab es frische Brötchen und Orangensaft.",
              "hr": "Za doručak je bilo svježih peciva i soka od naranče."
            },
            {
              "text": "Früher gab es hier noch keine U-Bahn.",
              "hr": "Ranije ovdje još nije bilo metroa."
            }
          ]
        },
        {
          "id": "de-m14-9",
          "german": "letzte Woche / letztes Jahr / vor zwei Tagen",
          "meta": "Vremenski izrazi za prošlost",
          "pronunciationHr": "lecte vohe / lectes jar / for cvaj tagen",
          "translationHr": "Prošli tjedan / Prošle godine / Prije dva dana",
          "exampleGerman": "Vor zwei Tagen war das Wetter super.",
          "exampleHr": "Prije dva dana vrijeme je bilo super.",
          "note": "'vor' + Dativ = prije (vor einem Monat = prije mjesec dana).",
          "examples": [
            {
              "text": "Vor zwei Tagen war das Wetter super.",
              "hr": "Prije dva dana vrijeme je bilo super."
            },
            {
              "text": "Letztes Jahr waren wir zwei Wochen in Italien.",
              "hr": "Prošle godine bili smo dva tjedna u Italiji."
            },
            {
              "text": "Vor einem Monat habe ich einen neuen Job angefangen.",
              "hr": "Prije mjesec dana započeo sam novi posao."
            }
          ]
        },
        {
          "id": "de-m14-10",
          "german": "leider / zum Glück",
          "meta": "Prilozi",
          "pronunciationHr": "lajder / cum glük",
          "translationHr": "Nažalost / Na sreću",
          "exampleGerman": "Es hat geregnet, aber zum Glück hatte ich einen Schirm.",
          "exampleHr": "Padala je kiša, ali na sreću imao sam kišobran.",
          "note": "der Regenschirm = kišobran.",
          "examples": [
            {
              "text": "Es hat geregnet, aber zum Glück hatte ich einen Schirm.",
              "hr": "Padala je kiša, ali na sreću imao sam kišobran."
            },
            {
              "text": "Leider sind alle Tickets für das Konzert schon ausverkauft.",
              "hr": "Nažalost sve ulaznice za koncert već su rasprodane."
            },
            {
              "text": "Zum Glück haben wir den letzten Zug noch erreicht!",
              "hr": "Na sreću još smo stigli na zadnji vlak!"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m14-1",
          "type": "multiple_choice",
          "question": "Kako glasi Präteritum (ich) od glagola 'müssen'?",
          "options": [
            "müsste",
            "musste",
            "gemusst",
            "muss"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m14-2",
          "type": "multiple_choice",
          "question": "Što znači 'Auf der Party gab es viel Essen'?",
          "options": [
            "Na zabavi će biti puno hrane",
            "Na zabavi je bilo puno hrane",
            "Na zabavi nije bilo hrane",
            "Kupili smo puno hrane za zabavu"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m14-3",
          "type": "listening",
          "audioText": "Letzte Woche hatte ich keine Zeit",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Jučer sam bio jako umoran",
            "Prošli tjedan nisam imao vremena",
            "U ponedjeljak sam morao dugo raditi",
            "Prije dva dana vrijeme je bilo super"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m14-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Jučer nažalost nisam mogao doći'",
          "blocks": [
            "Ich",
            "konnte",
            "gestern",
            "leider",
            "nicht",
            "kommen"
          ],
          "correctOrder": [
            "Ich",
            "konnte",
            "gestern",
            "leider",
            "nicht",
            "kommen"
          ]
        },
        {
          "id": "q-de-m14-5",
          "type": "multiple_choice",
          "question": "Što znači 'vor zwei Tagen'?",
          "options": [
            "Za dva dana",
            "Prije dva dana",
            "Svaka dva dana",
            "Dva dana kasnije"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m14-6",
          "type": "multiple_choice",
          "question": "Kako glasi 3. lice jednine (er) Präterituma glagola 'sein'?",
          "options": [
            "ware",
            "war",
            "warst",
            "wart"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m14-7",
          "type": "multiple_choice",
          "question": "Koji modalni glagol u Präteritumu znači 'smio sam'?",
          "options": [
            "konnte",
            "wollte",
            "durfte",
            "sollte"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m14-8",
          "type": "listening",
          "audioText": "Als Kind wollte ich Pilot werden",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Kao dijete sam htio postati pilot",
            "Prije se smjelo pušiti u restoranu",
            "Jučer sam bio jako umoran",
            "Liječnik je rekao da trebam više spavati"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m14-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Jučer sam bio jako umoran'",
          "blocks": [
            "Gestern",
            "war",
            "ich",
            "sehr",
            "müde"
          ],
          "correctOrder": [
            "Gestern",
            "war",
            "ich",
            "sehr",
            "müde"
          ]
        },
        {
          "id": "q-de-m14-10",
          "type": "multiple_choice",
          "question": "Što znači izraz 'zum Glück'?",
          "options": [
            "Nažalost",
            "Na sreću",
            "Napokon",
            "Sigurno"
          ],
          "correctIndex": 1
        }
      ]
    },
    {
      "id": "de-a2-m15",
      "code": "DE_M15",
      "order": 15,
      "title": "Dvosmjerni prijedlozi (Wechselpräpositionen) i stanovanje",
      "description": "Wo? (Dativ) vs Wohin? (Akuzativ), parovi glagola (stehen/stellen, liegen/legen) i namještaj.",
      "introHr": "Devet prijedloga (in, an, auf, über, unter, vor, hinter, neben, zwischen) mogu ići s Dativom ILI Akuzativom. Zlatno pravilo: ako pitaš WO? (Gdje? – mirovanje), koristiš DATIV. Ako pitaš WOHIN? (Kamo? – kretanje/stavljanje), koristiš AKUZATIV.",
      "items": [
        {
          "id": "de-m15-1",
          "german": "in / auf / an",
          "meta": "Dvosmjerni prijedlozi (1/3)",
          "pronunciationHr": "in / auf / an",
          "translationHr": "U / Na (vodoravno) / Na (okomito, uz)",
          "exampleGerman": "Das Buch liegt auf dem Tisch. (Wo? – Dativ)",
          "exampleHr": "Knjiga leži na stolu.",
          "note": "auf = na stolu/podu; an = na zidu/prozoru.",
          "examples": [
            {
              "text": "Das Buch liegt auf dem Tisch. (Wo? – Dativ)",
              "hr": "Knjiga leži na stolu."
            },
            {
              "text": "Die Milch steht im Kühlschrank.",
              "hr": "Mlijeko stoji u hladnjaku."
            },
            {
              "text": "Die Uhr hängt an der Wand über der Tür.",
              "hr": "Sat visi na zidu iznad vrata."
            }
          ]
        },
        {
          "id": "de-m15-2",
          "german": "über / unter / vor / hinter",
          "meta": "Dvosmjerni prijedlozi (2/3)",
          "pronunciationHr": "über / unter / for / hinter",
          "translationHr": "Iznad / Ispod / Ispred / Iza",
          "exampleGerman": "Die Lampe hängt über dem Tisch.",
          "exampleHr": "Lampa visi iznad stola.",
          "note": "U mirovanju (Wo?) muški/srednji rod je 'dem', a ženski 'der'.",
          "examples": [
            {
              "text": "Die Lampe hängt über dem Tisch.",
              "hr": "Lampa visi iznad stola."
            },
            {
              "text": "Die Katze schläft gern unter dem warmen Bett.",
              "hr": "Mačka rado spava ispod toplog kreveta."
            },
            {
              "text": "Die Bushaltestelle ist direkt vor unserem Haus.",
              "hr": "Autobusna stanica je odmah ispred naše kuće."
            }
          ]
        },
        {
          "id": "de-m15-3",
          "german": "neben / zwischen",
          "meta": "Dvosmjerni prijedlozi (3/3)",
          "pronunciationHr": "neben / cvišen",
          "translationHr": "Pored (pokraj) / Između",
          "exampleGerman": "Der Stuhl steht neben dem Fenster.",
          "exampleHr": "Stolica stoji pokraj prozora.",
          "note": "Das Sofa steht zwischen dem Tisch und dem Schrank.",
          "examples": [
            {
              "text": "Der Stuhl steht neben dem Fenster.",
              "hr": "Stolica stoji pokraj prozora."
            },
            {
              "text": "Das kleine Café liegt zwischen der Bank und der Apotheke.",
              "hr": "Mali kafić nalazi se između banke i ljekarne."
            },
            {
              "text": "Mein Schreibtisch steht direkt neben dem Fenster.",
              "hr": "Moj radni stol stoji odmah pokraj prozora."
            }
          ]
        },
        {
          "id": "de-m15-4",
          "german": "stehen (Wo? Dativ) vs stellen (Wohin? Akk.)",
          "meta": "Stajati vs Staviti (uspravno)",
          "pronunciationHr": "šteen / štelen",
          "translationHr": "Stajati / Staviti uspravno",
          "exampleGerman": "Ich stelle die Flasche auf den Tisch. Jetzt steht sie auf dem Tisch.",
          "exampleHr": "Stavljam bocu na stol (Akk). Sada stoji na stolu (Dat).",
          "note": "Prati promjenu: auf DEN Tisch (kamo?) → auf DEM Tisch (gdje?).",
          "examples": [
            {
              "text": "Ich stelle die Flasche auf den Tisch. Jetzt steht sie auf dem Tisch.",
              "hr": "Stavljam bocu na stol (Akk). Sada stoji na stolu (Dat)."
            },
            {
              "text": "Stell bitte die Blumen in die Vase!",
              "hr": "Stavi molim te cvijeće u vazu!"
            },
            {
              "text": "Die Tassen stehen schon im Küchenschrank.",
              "hr": "Šalice već stoje u kuhinjskom ormariću."
            }
          ]
        },
        {
          "id": "de-m15-5",
          "german": "liegen (Wo? Dativ) vs legen (Wohin? Akk.)",
          "meta": "Ležati vs Položiti (vodoravno)",
          "pronunciationHr": "ligen / legen",
          "translationHr": "Ležati / Položiti",
          "exampleGerman": "Ich lege das Handy auf das Bett. Es liegt auf dem Bett.",
          "exampleHr": "Polaganjem stavljam mobitel na krevet. On leži na krevetu.",
          "note": "in + das = ins; in + dem = im; an + dem = am.",
          "examples": [
            {
              "text": "Ich lege das Handy auf das Bett. Es liegt auf dem Bett.",
              "hr": "Polaganjem stavljam mobitel na krevet. On leži na krevetu."
            },
            {
              "text": "Ich lege die Zeitung auf den kleinen Tisch.",
              "hr": "Stavljam novine na mali stol."
            },
            {
              "text": "Wo liegt mein Schlüssel? – Er liegt neben der Tür.",
              "hr": "Gdje leži moj ključ? – Leži pokraj vrata."
            }
          ]
        },
        {
          "id": "de-m15-6",
          "german": "hängen (Wo? Dativ) vs hängen (Wohin? Akk.)",
          "meta": "Visjeti vs Objesiti",
          "pronunciationHr": "hengen",
          "translationHr": "Visjeti / Objesiti",
          "exampleGerman": "Ich hänge das Bild an die Wand. Das Bild hängt an der Wand.",
          "exampleHr": "Vješam sliku na zid. Slika visi na zidu.",
          "note": "die Wand = zid (ženski rod: an die Wand → an der Wand).",
          "examples": [
            {
              "text": "Ich hänge das Bild an die Wand. Das Bild hängt an der Wand.",
              "hr": "Vješam sliku na zid. Slika visi na zidu."
            },
            {
              "text": "Häng bitte deine Jacke an die Garderobe!",
              "hr": "Objesi molim te svoju jaknu na vješalicu!"
            },
            {
              "text": "Der neue Spiegel hängt jetzt im Badezimmer.",
              "hr": "Novo ogledalo sada visi u kupaonici."
            }
          ]
        },
        {
          "id": "de-m15-7",
          "german": "das Sofa, -s / der Schrank, -̈e / das Regal, -e",
          "meta": "[N] / [M] / [N] Namještaj",
          "pronunciationHr": "zofa / šrank / regal",
          "translationHr": "Kauč / Ormar / Polica",
          "exampleGerman": "Die Bücher stehen im Regal.",
          "exampleHr": "Knjige stoje na polici (u regalu).",
          "note": "das Bett = krevet; der Teppich = tepih.",
          "examples": [
            {
              "text": "Die Bücher stehen im Regal.",
              "hr": "Knjige stoje na polici (u regalu)."
            },
            {
              "text": "Wir haben ein neues, sehr bequemes Sofa gekauft.",
              "hr": "Kupili smo novi, jako udoban kauč."
            },
            {
              "text": "Meine Kleidung hängt ordentlich im großen Schrank.",
              "hr": "Moja odjeća uredno visi u velikom ormaru."
            }
          ]
        },
        {
          "id": "de-m15-8",
          "german": "die Miete, -n / die Nebenkosten (Pl.)",
          "meta": "[F] / [Pl.] Stanovanje",
          "pronunciationHr": "mite / nebenkosten",
          "translationHr": "Stanarina / Režije (dodatni troškovi)",
          "exampleGerman": "Wie hoch ist die Miete mit Nebenkosten?",
          "exampleHr": "Kolika je stanarina s režijama?",
          "note": "Kaltmiete = stanarina bez režija; Warmmiete = s grijanjem/režijama.",
          "examples": [
            {
              "text": "Wie hoch ist die Miete mit Nebenkosten?",
              "hr": "Kolika je stanarina s režijama?"
            },
            {
              "text": "Die Kaltmiete beträgt siebenhundert Euro pro Monat.",
              "hr": "Stanarina bez režija iznosi sedamsto eura mjesečno."
            },
            {
              "text": "Im Winter sind die Nebenkosten wegen der Heizung höher.",
              "hr": "Zimi su režije više zbog grijanja."
            }
          ]
        },
        {
          "id": "de-m15-9",
          "german": "umziehen (ist umgezogen)",
          "meta": "Odvojivi glagol",
          "pronunciationHr": "umcien",
          "translationHr": "Preseliti se",
          "exampleGerman": "Nächsten Monat ziehen wir in eine neue Wohnung um.",
          "exampleHr": "Sljedeći mjesec selimo se u novi stan.",
          "note": "der Umzug = selidba.",
          "examples": [
            {
              "text": "Nächsten Monat ziehen wir in eine neue Wohnung um.",
              "hr": "Sljedeći mjesec selimo se u novi stan."
            },
            {
              "text": "Wann seid ihr in das neue Haus umgezogen?",
              "hr": "Kada ste se preselili u novu kuću?"
            },
            {
              "text": "Am Samstag helfen mir drei Freunde beim Umzug.",
              "hr": "U subotu mi tri prijatelja pomažu oko selidbe."
            }
          ]
        },
        {
          "id": "de-m15-10",
          "german": "hell / dunkel / ruhig / zentral",
          "meta": "Opis stana",
          "pronunciationHr": "hel / dunkel / ruig / central",
          "translationHr": "Svijetao / Taman / Miran (tih) / U centru",
          "exampleGerman": "Die Wohnung liegt sehr ruhig und zentral.",
          "exampleHr": "Stan se nalazi na vrlo mirnom i centralnom mjestu.",
          "note": "der Balkon = balkon; der Aufzug = lift.",
          "examples": [
            {
              "text": "Die Wohnung liegt sehr ruhig und zentral.",
              "hr": "Stan se nalazi na vrlo mirnom i centralnom mjestu."
            },
            {
              "text": "Das Wohnzimmer ist dank der großen Fenster sehr hell.",
              "hr": "Dnevna soba je zahvaljujući velikim prozorima jako svijetla."
            },
            {
              "text": "Die Wohnung hat einen kleinen Balkon und einen Aufzug.",
              "hr": "Stan ima mali balkon i lift."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m15-1",
          "type": "multiple_choice",
          "question": "Koji padež koristiš s dvosmjernim prijedlozima (in, auf, an...) na pitanje 'WO?' (mirovanje)?",
          "options": [
            "Nominativ",
            "Akuzativ",
            "Dativ",
            "Genitiv"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m15-2",
          "type": "multiple_choice",
          "question": "Odaberi točnu rečenicu (der Tisch – kretanje/stavljanje):",
          "options": [
            "Ich stelle die Flasche auf dem Tisch.",
            "Ich stelle die Flasche auf den Tisch.",
            "Ich stelle die Flasche auf der Tisch.",
            "Ich stelle die Flasche auf das Tisch."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m15-3",
          "type": "listening",
          "audioText": "Die Lampe hängt über dem Tisch",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Stolica stoji pokraj prozora",
            "Lampa visi iznad stola",
            "Slika visi na zidu",
            "Knjiga leži na stolu"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m15-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Knjige stoje u regalu'",
          "blocks": [
            "Die",
            "Bücher",
            "stehen",
            "im",
            "Regal"
          ],
          "correctOrder": [
            "Die",
            "Bücher",
            "stehen",
            "im",
            "Regal"
          ]
        },
        {
          "id": "q-de-m15-5",
          "type": "multiple_choice",
          "question": "Što znači 'die Nebenkosten' kod najma stana?",
          "options": [
            "Polog",
            "Režije / dodatni troškovi",
            "Namještaj",
            "Selidba"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m15-6",
          "type": "multiple_choice",
          "question": "Dopuni (Wo? – mirovanje): 'Das Bild hängt an ___ Wand (die Wand).'",
          "options": [
            "die",
            "der",
            "dem",
            "den"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m15-7",
          "type": "multiple_choice",
          "question": "Koji glagol označava kretanje/radnju polaganja (Wohin? + Akkusativ)?",
          "options": [
            "liegen",
            "stehen",
            "legen",
            "sein"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m15-8",
          "type": "listening",
          "audioText": "Die Wohnung liegt sehr ruhig und zentral",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Sljedeći mjesec selimo se u novi stan",
            "Stan se nalazi na vrlo mirnom i centralnom mjestu",
            "Kolika je stanarina s režijama?",
            "Stolica stoji pokraj prozora"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m15-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Stolica stoji pokraj prozora'",
          "blocks": [
            "Der",
            "Stuhl",
            "steht",
            "neben",
            "dem",
            "Fenster"
          ],
          "correctOrder": [
            "Der",
            "Stuhl",
            "steht",
            "neben",
            "dem",
            "Fenster"
          ]
        },
        {
          "id": "q-de-m15-10",
          "type": "multiple_choice",
          "question": "Što znači glagol 'umziehen'?",
          "options": [
            "Namjestiti stan",
            "Preseliti se",
            "Iznajmiti sobu",
            "Očistiti kuhinju"
          ],
          "correctIndex": 1
        }
      ]
    },
    {
      "id": "de-a2-m16",
      "code": "DE_M16",
      "order": 16,
      "title": "Pristojne zamolbe (Konjunktiv II), posao i putovanja",
      "description": "Könnte, würde, hätte za pristojnost i savjete, hotel, rezervacije i poslovni vokabular.",
      "introHr": "Konjunktiv II je najbrži način da u njemačkom zvučiš pristojno i prirodno. Umjesto direktnog 'Hilf mir!' ili 'Ich will...', koristi 'Könnten Sie...?' (Biste li mogli...?), 'Ich würde gern...' (Rado bih...) i 'Ich hätte gern...' (Želio bih imati...).",
      "items": [
        {
          "id": "de-m16-1",
          "german": "könnte (Könnten Sie...? / Könntest du...?)",
          "meta": "Konjunktiv II od können",
          "pronunciationHr": "könte, könten",
          "translationHr": "Biste li mogli...? / Bi li mogao...?",
          "exampleGerman": "Könnten Sie mir bitte kurz helfen?",
          "exampleHr": "Biste li mi mogli molim vas kratko pomoći?",
          "note": "Puno ljubaznije od običnog 'Können Sie...?'.",
          "examples": [
            {
              "text": "Könnten Sie mir bitte kurz helfen?",
              "hr": "Biste li mi mogli molim vas kratko pomoći?"
            },
            {
              "text": "Könntest du bitte das Fenster öffnen?",
              "hr": "Bi li mogao molim te otvoriti prozor?"
            },
            {
              "text": "Könnten Sie das bitte etwas langsamer wiederholen?",
              "hr": "Biste li to mogli molim vas malo sporije ponoviti?"
            }
          ]
        },
        {
          "id": "de-m16-2",
          "german": "würde + Infinitiv",
          "meta": "Konjunktiv II (bih)",
          "pronunciationHr": "vürde",
          "translationHr": "Bih / Bi (želje i pristojne izjave)",
          "exampleGerman": "Ich würde gern ein Zimmer reservieren.",
          "exampleHr": "Rado bih rezervirao sobu.",
          "note": "Infinitiv ide na sam kraj rečenice (reservieren).",
          "examples": [
            {
              "text": "Ich würde gern ein Zimmer reservieren.",
              "hr": "Rado bih rezervirao sobu."
            },
            {
              "text": "Ich würde sehr gern einmal nach Wien fahren.",
              "hr": "Jako rado bih jednom otputovao u Beč."
            },
            {
              "text": "Würden Sie mir bitte das Formular per E-Mail schicken?",
              "hr": "Biste li mi molim vas poslali obrazac e-mailom?"
            }
          ]
        },
        {
          "id": "de-m16-3",
          "german": "hätte / wäre",
          "meta": "Konjunktiv II od haben i sein",
          "pronunciationHr": "hete / vere",
          "translationHr": "Imao bih / Bio bih",
          "exampleGerman": "Ich hätte eine Frage. / Das wäre super!",
          "exampleHr": "Imao bih jedno pitanje. / To bi bilo super!",
          "note": "Za haben i sein ne koristi se 'würde', nego direktno 'hätte' i 'wäre'.",
          "examples": [
            {
              "text": "Ich hätte eine Frage. / Das wäre super!",
              "hr": "Imao bih jedno pitanje. / To bi bilo super!"
            },
            {
              "text": "Ich hätte gern noch ein Glas Wasser, bitte.",
              "hr": "Rado bih još jednu čašu vode, molim."
            },
            {
              "text": "Wäre morgen um elf Uhr für das Treffen in Ordnung?",
              "hr": "Bi li sutra u jedanaest sati bilo u redu za sastanak?"
            }
          ]
        },
        {
          "id": "de-m16-4",
          "german": "Du solltest... / Sie sollten...",
          "meta": "Davanje savjeta",
          "pronunciationHr": "du zoltest / zi zolten",
          "translationHr": "Trebao bi... / Trebali biste...",
          "exampleGerman": "Du solltest mehr Wasser trinken.",
          "exampleHr": "Trebao bi piti više vode.",
          "note": "Ljubazan način za dati prijedlog ili savjet.",
          "examples": [
            {
              "text": "Du solltest mehr Wasser trinken.",
              "hr": "Trebao bi piti više vode."
            },
            {
              "text": "Sie sollten die Flugtickets möglichst früh buchen.",
              "hr": "Trebali biste rezervirati avionske karte što ranije."
            },
            {
              "text": "Du solltest abends nicht so viel Kaffee trinken.",
              "hr": "Ne bi trebao navečer piti toliko kave."
            }
          ]
        },
        {
          "id": "de-m16-5",
          "german": "das Einzelzimmer / das Doppelzimmer",
          "meta": "[N] / [N] Hotel",
          "pronunciationHr": "ajncelcimer / dopelcimer",
          "translationHr": "Jednokrevetna soba / Dvokrevetna soba",
          "exampleGerman": "Haben Sie noch ein Doppelzimmer mit Frühstück frei?",
          "exampleHr": "Imate li još slobodnu dvokrevetnu sobu s doručkom?",
          "note": "die Übernachtung = noćenje; die Rezeption = recepcija.",
          "examples": [
            {
              "text": "Haben Sie noch ein Doppelzimmer mit Frühstück frei?",
              "hr": "Imate li još slobodnu dvokrevetnu sobu s doručkom?"
            },
            {
              "text": "Wir möchten ein Einzelzimmer für zwei Nächte reservieren.",
              "hr": "Željeli bismo rezervirati jednokrevetnu sobu za dvije noći."
            },
            {
              "text": "Die Rezeption ist rund um die Uhr geöffnet.",
              "hr": "Recepcija je otvorena non-stop (24 sata)."
            }
          ]
        },
        {
          "id": "de-m16-6",
          "german": "buchen / stornieren / bestätigen",
          "meta": "Glagoli (putovanja i posao)",
          "pronunciationHr": "buhen / štorniren / beštetigen",
          "translationHr": "Rezervirati (bukirati) / Otkazati / Potvrditi",
          "exampleGerman": "Ich möchte meinen Flug stornieren.",
          "exampleHr": "Želio bih otkazati svoj let.",
          "note": "die Buchung = rezervacija.",
          "examples": [
            {
              "text": "Ich möchte meinen Flug stornieren.",
              "hr": "Želio bih otkazati svoj let."
            },
            {
              "text": "Bitte bestätigen Sie unsere Buchung kurz per E-Mail.",
              "hr": "Molimo kratko potvrdite našu rezervaciju e-mailom."
            },
            {
              "text": "Kann man das Hotelzimmer kostenlos stornieren?",
              "hr": "Može li se hotelska soba besplatno otkazati?"
            }
          ]
        },
        {
          "id": "de-m16-7",
          "german": "die Verspätung, -en / der Anschluss",
          "meta": "[F] / [M] Putovanje vlakom/avionom",
          "pronunciationHr": "feršpetung / anšlus",
          "translationHr": "Kašnjenje / Povezani vlak (veza)",
          "exampleGerman": "Der Zug hat zwanzig Minuten Verspätung.",
          "exampleHr": "Vlak kasni dvadeset minuta.",
          "note": "pünktlich = točan (na vrijeme).",
          "examples": [
            {
              "text": "Der Zug hat zwanzig Minuten Verspätung.",
              "hr": "Vlak kasni dvadeset minuta."
            },
            {
              "text": "Wegen der Verspätung habe ich meinen Anschluss verpasst.",
              "hr": "Zbog kašnjenja sam propustio povezani vlak."
            },
            {
              "text": "Zum Glück ist der Flug heute ganz pünktlich.",
              "hr": "Na sreću let je danas potpuno točan."
            }
          ]
        },
        {
          "id": "de-m16-8",
          "german": "die Besprechung, -en / die Aufgabe, -n",
          "meta": "[F] / [F] Posao",
          "pronunciationHr": "bešprehung / aufgabe",
          "translationHr": "Sastanak / Zadatak",
          "exampleGerman": "Um zehn Uhr haben wir eine wichtige Besprechung.",
          "exampleHr": "U deset sati imamo važan sastanak.",
          "note": "der Kollege / die Kollegin = kolega / kolegica.",
          "examples": [
            {
              "text": "Um zehn Uhr haben wir eine wichtige Besprechung.",
              "hr": "U deset sati imamo važan sastanak."
            },
            {
              "text": "Ich muss diese Aufgabe noch vor dem Mittagessen erledigen.",
              "hr": "Moram završiti ovaj zadatak još prije ručka."
            },
            {
              "text": "Meine Kollegin bereitet die Präsentation für die Besprechung vor.",
              "hr": "Moja kolegica priprema prezentaciju za sastanak."
            }
          ]
        },
        {
          "id": "de-m16-9",
          "german": "der Urlaub / der Feierabend",
          "meta": "[M] / [M] Posao",
          "pronunciationHr": "urlaup / fajerabent",
          "translationHr": "Godišnji odmor / Kraj radnog vremena",
          "exampleGerman": "Im August mache ich zwei Wochen Urlaub.",
          "exampleHr": "U kolovozu idem na dva tjedna godišnjeg.",
          "note": "Schönen Feierabend! = Ugodan ostatak večeri (nakon posla)!",
          "examples": [
            {
              "text": "Im August mache ich zwei Wochen Urlaub.",
              "hr": "U kolovozu idem na dva tjedna godišnjeg."
            },
            {
              "text": "Endlich Feierabend! Kommst du noch auf einen Kaffee mit?",
              "hr": "Napokon kraj radnog vremena! Ideš li još na kavu?"
            },
            {
              "text": "Wohin fährst du dieses Jahr im Urlaub?",
              "hr": "Kamo putuješ ove godine na godišnji odmor?"
            }
          ]
        },
        {
          "id": "de-m16-10",
          "german": "Vielen Dank im Voraus / Mit freundlichen Grüßen",
          "meta": "Formalni e-mail",
          "pronunciationHr": "filen dank im foraus / mit frojndlihen grüsen",
          "translationHr": "Puno hvala unaprijed / Srdačan pozdrav",
          "exampleGerman": "Vielen Dank im Voraus für Ihre Antwort.",
          "exampleHr": "Puno hvala unaprijed na Vašem odgovoru.",
          "note": "Standardni završetak svakog službenog e-maila na njemačkom.",
          "examples": [
            {
              "text": "Vielen Dank im Voraus für Ihre Antwort.",
              "hr": "Puno hvala unaprijed na Vašem odgovoru."
            },
            {
              "text": "Ich freue mich auf Ihre Rückmeldung. Mit freundlichen Grüßen!",
              "hr": "Radujem se vašem odgovoru. Srdačan pozdrav!"
            },
            {
              "text": "Vielen Dank im Voraus für Ihre schnelle Hilfe!",
              "hr": "Puno hvala unaprijed na vašoj brzoj pomoći!"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m16-1",
          "type": "multiple_choice",
          "question": "Kako najpristojnije kažeš 'Imao bih jedno pitanje'?",
          "options": [
            "Ich habe eine Frage.",
            "Ich hätte eine Frage.",
            "Ich hatte eine Frage.",
            "Ich würde haben eine Frage."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m16-2",
          "type": "multiple_choice",
          "question": "Što znači 'Der Zug hat Verspätung'?",
          "options": [
            "Vlak je otkazan",
            "Vlak je točan",
            "Vlak kasni",
            "Vlak je pun"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m16-3",
          "type": "listening",
          "audioText": "Könnten Sie mir bitte kurz helfen?",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Rado bih rezervirao sobu",
            "Biste li mi mogli molim vas kratko pomoći?",
            "Trebao bi piti više vode",
            "To bi bilo super"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m16-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Rado bih rezervirao sobu'",
          "blocks": [
            "Ich",
            "würde",
            "gern",
            "ein",
            "Zimmer",
            "reservieren"
          ],
          "correctOrder": [
            "Ich",
            "würde",
            "gern",
            "ein",
            "Zimmer",
            "reservieren"
          ]
        },
        {
          "id": "q-de-m16-5",
          "type": "multiple_choice",
          "question": "Što znači pozdrav kolegi na kraju radnog dana: 'Schönen Feierabend!'?",
          "options": [
            "Sretan rođendan!",
            "Ugodan godišnji odmor!",
            "Ugodan ostatak večeri nakon posla!",
            "Dobro jutro!"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m16-6",
          "type": "multiple_choice",
          "question": "Koji oblik Konjunktiva II znači 'To bi bilo super!'?",
          "options": [
            "Das war super!",
            "Das wäre super!",
            "Das hätte super!",
            "Das würde super!"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m16-7",
          "type": "multiple_choice",
          "question": "Što znači glagol 'stornieren' kod putovanja?",
          "options": [
            "Rezervirati",
            "Otkazati",
            "Potvrditi",
            "Platiti"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m16-8",
          "type": "listening",
          "audioText": "Um zehn Uhr haben wir eine wichtige Besprechung",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "U deset sati imamo važan sastanak",
            "U deset sati polazi naš vlak",
            "U kolovozu idem na godišnji odmor",
            "Puno hvala unaprijed na vašem odgovoru"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m16-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Trebao bi piti više vode'",
          "blocks": [
            "Du",
            "solltest",
            "mehr",
            "Wasser",
            "trinken"
          ],
          "correctOrder": [
            "Du",
            "solltest",
            "mehr",
            "Wasser",
            "trinken"
          ]
        },
        {
          "id": "q-de-m16-10",
          "type": "multiple_choice",
          "question": "Što znači 'Vielen Dank im Voraus' na kraju e-maila?",
          "options": [
            "Oprostite na kašnjenju",
            "Puno hvala unaprijed",
            "Vidimo se sutra",
            "Sretan put"
          ],
          "correctIndex": 1
        }
      ]
    }
  ]
};
})(window);
