(function (global) {
  'use strict';
  global.KorakData = global.KorakData || {};
  global.KorakData.courses = global.KorakData.courses || {};
  global.KorakData.courses['de-B1'] = {
  "languageId": "de",
  "level": "B1",
  "modules": [
    {
      "id": "de-b1-m17",
      "code": "DE_M17",
      "order": 17,
      "title": "Pasiv (Passiv: werden + Partizip II)",
      "description": "Tvorba pasiva u prezentu i preteritu, vršitelj radnje (von / durch) i pasiv s modalnim glagolima.",
      "introHr": "Pasiv se koristi kad je važnija sama radnja nego tko je vrši. Tvori se od glagola 'werden' (na 2. mjestu) + Partizip II (na kraju rečenice). U prošlosti (Präteritum) koristi se 'wurde' + Partizip II.",
      "items": [
        {
          "id": "de-m17-1",
          "german": "werden + Partizip II (Präsens)",
          "meta": "Pasiv u sadašnjem vremenu",
          "pronunciationHr": "verden",
          "translationHr": "Biti (nešto se radi)",
          "exampleGerman": "Das Haus wird gerade renoviert.",
          "exampleHr": "Kuća se upravo renovira.",
          "note": "Konjugacija werden: ich werde, du wirst, er/sie/es wird, wir werden, ihr werdet, sie werden.",
          "examples": [
            {
              "text": "Das Haus wird gerade renoviert.",
              "hr": "Kuća se upravo renovira."
            },
            {
              "text": "Die neuen Dokumente werden gerade geprüft.",
              "hr": "Novi dokumenti se upravo provjeravaju."
            },
            {
              "text": "Im Büro wird jeden Tag viel Kaffee getrunken.",
              "hr": "U uredu se svaki dan pije puno kave."
            }
          ]
        },
        {
          "id": "de-m17-2",
          "german": "wurde + Partizip II (Präteritum)",
          "meta": "Pasiv u prošlom vremenu",
          "pronunciationHr": "vurde",
          "translationHr": "Je bilo (napravljeno/izgrađeno)",
          "exampleGerman": "Das Schloss wurde im 18. Jahrhundert gebaut.",
          "exampleHr": "Dvorac je izgrađen u 18. stoljeću.",
          "note": "Najčešći oblik pasiva za prošlost u govoru i pismu (ich/er wurde, wir wurden).",
          "examples": [
            {
              "text": "Das Schloss wurde im 18. Jahrhundert gebaut.",
              "hr": "Dvorac je izgrađen u 18. stoljeću."
            },
            {
              "text": "Der Vertrag wurde gestern von beiden Seiten unterschrieben.",
              "hr": "Ugovor je jučer potpisan s obje strane."
            },
            {
              "text": "Wann wurde diese Brücke eigentlich gebaut?",
              "hr": "Kada je ovaj most zapravo izgrađen?"
            }
          ]
        },
        {
          "id": "de-m17-3",
          "german": "von (+ Dativ)",
          "meta": "Vršitelj radnje (osoba / institucija)",
          "pronunciationHr": "fon",
          "translationHr": "Od strane (koga)",
          "exampleGerman": "Der Patient wird von dem Arzt untersucht.",
          "exampleHr": "Pacijenta pregledava liječnik (pregledan je od liječnika).",
          "note": "von + dem = vom (vom Arzt).",
          "examples": [
            {
              "text": "Der Patient wird von dem Arzt untersucht.",
              "hr": "Pacijenta pregledava liječnik (pregledan je od liječnika)."
            },
            {
              "text": "Die E-Mail wurde von unserer Projektleiterin geschickt.",
              "hr": "E-mail je poslala naša voditeljica projekta."
            },
            {
              "text": "Alle Gäste wurden vom Hotelpersonal freundlich begrüßt.",
              "hr": "Sve goste ljubazno je pozdravilo hotelsko osoblje."
            }
          ]
        },
        {
          "id": "de-m17-4",
          "german": "durch (+ Akkusativ)",
          "meta": "Uzrok ili sredstvo (stvar / pojava)",
          "pronunciationHr": "durh",
          "translationHr": "Putem / Zbog / Kroz (što)",
          "exampleGerman": "Das Fenster wurde durch den Sturm zerstört.",
          "exampleHr": "Prozor je uništen olujom.",
          "note": "'von' za osobe, 'durch' za nežive uzroke i sredstva.",
          "examples": [
            {
              "text": "Das Fenster wurde durch den Sturm zerstört.",
              "hr": "Prozor je uništen olujom."
            },
            {
              "text": "Der Verkehr wurde durch einen Unfall blockiert.",
              "hr": "Promet je bio blokiran zbog nesreće."
            },
            {
              "text": "Viele Informationen werden heute durch das Internet verbreitet.",
              "hr": "Mnoge informacije danas se šire putem interneta."
            }
          ]
        },
        {
          "id": "de-m17-5",
          "german": "Modalni glagol + Partizip II + werden",
          "meta": "Pasiv s modalnim glagolima",
          "pronunciationHr": "mus gemaht verden",
          "translationHr": "Mora se / Može se / Ne smije se",
          "exampleGerman": "Die Rechnung muss bis Freitag bezahlt werden.",
          "exampleHr": "Račun se mora platiti do petka.",
          "note": "Na samom kraju rečenice uvijek stoji 'werden' u infinitivu.",
          "examples": [
            {
              "text": "Die Rechnung muss bis Freitag bezahlt werden.",
              "hr": "Račun se mora platiti do petka."
            },
            {
              "text": "Dieser Bericht kann erst morgen fertiggestellt werden.",
              "hr": "Ovo izvješće može biti dovršeno tek sutra."
            },
            {
              "text": "Die Sicherheitsregeln müssen im Betrieb immer beachtet werden.",
              "hr": "Sigurnosna pravila u pogonu uvijek se moraju poštovati."
            }
          ]
        },
        {
          "id": "de-m17-6",
          "german": "Hier darf nicht geparkt werden.",
          "meta": "Bezlični pasiv (zabrane i pravila)",
          "pronunciationHr": "hir darf niht geparkt verden",
          "translationHr": "Ovdje se ne smije parkirati.",
          "note": "Često na znakovima i u službenim obavijestima (Hier wird nicht geraucht).",
          "exampleGerman": "Im Museum darf nicht fotografiert werden.",
          "exampleHr": "U muzeju se ne smije fotografirati.",
          "examples": [
            {
              "text": "Im Museum darf nicht fotografiert werden.",
              "hr": "U muzeju se ne smije fotografirati."
            },
            {
              "text": "Während des Fluges darf im Flugzeug nicht geraucht werden.",
              "hr": "Tijekom leta u avionu se ne smije pušiti."
            },
            {
              "text": "Vor dem Eingang darf kein Fahrrad abgestellt werden.",
              "hr": "Ispred ulaza ne smije se parkirati bicikl."
            }
          ]
        },
        {
          "id": "de-m17-7",
          "german": "Es wird ... / Es wurde ...",
          "meta": "Pasiv bez subjekta",
          "pronunciationHr": "es virt / es vurde",
          "translationHr": "Radi se / Radilo se",
          "exampleGerman": "Auf der Feier wurde viel gelacht und getanzt.",
          "exampleHr": "Na proslavi se puno smijalo i plesalo.",
          "note": "Ako rečenica počne prilogom (Auf der Feier), 'es' nestaje.",
          "examples": [
            {
              "text": "Auf der Feier wurde viel gelacht und getanzt.",
              "hr": "Na proslavi se puno smijalo i plesalo."
            },
            {
              "text": "In der Besprechung wurde lange über das Budget diskutiert.",
              "hr": "Na sastanku se dugo raspravljalo o budžetu."
            },
            {
              "text": "Es wird empfohlen, die Tickets rechtzeitig zu buchen.",
              "hr": "Preporučuje se rezervirati karte na vrijeme."
            }
          ]
        },
        {
          "id": "de-m17-8",
          "german": "ist + Partizip II (Zustandspassiv)",
          "meta": "Pasiv stanja (rezultat radnje)",
          "pronunciationHr": "ist geöfnet",
          "translationHr": "Je otvoren / zatvoren / gotov",
          "exampleGerman": "Das Geschäft ist ab neun Uhr geöffnet.",
          "exampleHr": "Trgovina je otvorena od devet sati.",
          "note": "Usporedi: wird geöffnet (upravo se otvara) vs ist geöffnet (otvorena je).",
          "examples": [
            {
              "text": "Das Geschäft ist ab neun Uhr geöffnet.",
              "hr": "Trgovina je otvorena od devet sati."
            },
            {
              "text": "Der Tisch für heute Abend ist bereits reserviert.",
              "hr": "Stol za večeras je već rezerviran."
            },
            {
              "text": "Alle Formulare sind vollständig ausgefüllt und unterschrieben.",
              "hr": "Svi obrasci su u potpunosti ispunjeni i potpisani."
            }
          ]
        },
        {
          "id": "de-m17-9",
          "german": "reparieren → wird repariert / liefern → wird geliefert",
          "meta": "Česti pasivni glagoli",
          "pronunciationHr": "virt reparirt / virt gelifert",
          "translationHr": "Popravlja se / Dostavlja se",
          "exampleGerman": "Mein Auto wird morgen repariert.",
          "exampleHr": "Moj auto se sutra popravlja.",
          "note": "Das Paket wurde heute geliefert = Paket je danas dostavljen.",
          "examples": [
            {
              "text": "Mein Auto wird morgen repariert.",
              "hr": "Moj auto se sutra popravlja."
            },
            {
              "text": "Ihre Bestellung wird innerhalb von zwei Werktagen geliefert.",
              "hr": "Vaša narudžba bit će dostavljena u roku od dva radna dana."
            },
            {
              "text": "Die Heizung im dritten Stock wurde endlich repariert.",
              "hr": "Grijanje na trećem katu napokon je popravljeno."
            }
          ]
        },
        {
          "id": "de-m17-10",
          "german": "herstellen / produzieren / entwickeln",
          "meta": "Industrija i tehnologija",
          "pronunciationHr": "herštelen / produciren / entvikeln",
          "translationHr": "Proizvoditi / Razvijati",
          "exampleGerman": "Diese Autos werden in Deutschland hergestellt.",
          "exampleHr": "Ovi automobili se proizvode u Njemačkoj.",
          "note": "herstellen je odvojivi glagol → hergestellt.",
          "examples": [
            {
              "text": "Diese Autos werden in Deutschland hergestellt.",
              "hr": "Ovi automobili se proizvode u Njemačkoj."
            },
            {
              "text": "In diesem Labor wird eine neue Software entwickelt.",
              "hr": "U ovom laboratoriju razvija se novi softver."
            },
            {
              "text": "Hochwertige Maschinen werden hier seit Jahrzehnten produziert.",
              "hr": "Visokokvalitetni strojevi ovdje se proizvode desetljećima."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m17-1",
          "type": "multiple_choice",
          "question": "Kako se tvori pasiv u sadašnjem vremenu (Präsens)?",
          "options": [
            "haben + Partizip II",
            "werden + Partizip II",
            "sein + Infinitiv",
            "würde + Partizip II"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m17-2",
          "type": "multiple_choice",
          "question": "Koji prijedlog koristiš za osobu koja vrši radnju u pasivu ('od strane liječnika')?",
          "options": [
            "durch",
            "von",
            "mit",
            "für"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m17-3",
          "type": "listening",
          "audioText": "Die Rechnung muss bis Freitag bezahlt werden",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Račun je već plaćen u petak",
            "Račun se mora platiti do petka",
            "Kuća se upravo renovira",
            "Paket je danas dostavljen"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m17-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Moj auto se sutra popravlja'",
          "blocks": [
            "Mein",
            "Auto",
            "wird",
            "morgen",
            "repariert"
          ],
          "correctOrder": [
            "Mein",
            "Auto",
            "wird",
            "morgen",
            "repariert"
          ]
        },
        {
          "id": "q-de-m17-5",
          "type": "multiple_choice",
          "question": "Što znači 'Das Fenster wurde durch den Sturm zerstört'?",
          "options": [
            "Prozor se otvara zbog oluje",
            "Prozor je uništen olujom",
            "Oluja će uništiti prozor",
            "Prozor je popravljen nakon oluje"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m17-6",
          "type": "multiple_choice",
          "question": "Koja je razlika između 'Das Geschäft wird geöffnet' i 'Das Geschäft ist geöffnet'?",
          "options": [
            "Nema razlike",
            "'wird geöffnet' = upravo se otvara (radnja), 'ist geöffnet' = otvorena je (stanje)",
            "'ist geöffnet' je buduće vrijeme",
            "'wird geöffnet' je prošlo vrijeme"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m17-7",
          "type": "listening",
          "audioText": "Diese Autos werden in Deutschland hergestellt",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Ovi automobili se proizvode u Njemačkoj",
            "Moj auto se sutra popravlja",
            "U muzeju se ne smije fotografirati",
            "Dvorac je izgrađen u 18. stoljeću"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m17-8",
          "type": "listening",
          "audioText": "Der Vertrag wurde gestern von beiden Seiten unterschrieben",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Ugovor će biti potpisan sutra",
            "Ugovor je jučer potpisan s obje strane",
            "Ugovor se upravo provjerava",
            "Novi dokumenti nisu spremni"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m17-9",
          "type": "sentence_build",
          "question": "Složi rečenicu u pasivu: 'Kuća se upravo renovira'",
          "blocks": [
            "Das",
            "Haus",
            "wird",
            "gerade",
            "renoviert"
          ],
          "correctOrder": [
            "Das",
            "Haus",
            "wird",
            "gerade",
            "renoviert"
          ]
        },
        {
          "id": "q-de-m17-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Ovdje se ne smije parkirati'",
          "blocks": [
            "Hier",
            "darf",
            "nicht",
            "geparkt",
            "werden"
          ],
          "correctOrder": [
            "Hier",
            "darf",
            "nicht",
            "geparkt",
            "werden"
          ]
        }
      ]
    },
    {
      "id": "de-b1-m18",
      "code": "DE_M18",
      "order": 18,
      "title": "Odnosne rečenice (Relativsätze)",
      "description": "Opisivanje osoba i stvari pomoću der/die/das/den/dem ('koji/koja/koje') i glagol na kraju.",
      "introHr": "Odnosna rečenica pobliže opisuje imenicu i odgovara hrvatskom 'koji, koja, koje'. Odnosna zamjenica izgleda gotovo isto kao određeni član (der, die, das), ali njezin ROD ovisi o imenici koju opisuje, a PADEŽ o njezinoj ulozi u odnosnoj rečenici. Glagol ide na KRAJ!",
      "items": [
        {
          "id": "de-m18-1",
          "german": "der / die / das / die (Nominativ)",
          "meta": "Odnosna zamjenica kao subjekt",
          "pronunciationHr": "der / di / das",
          "translationHr": "Koji / Koja / Koje / Koji (Pl.)",
          "exampleGerman": "Das ist der Mann, der in Berlin wohnt.",
          "exampleHr": "Ovo je muškarac koji živi u Berlinu.",
          "note": "Ispred odnosne rečenice UVIJEK stoji zarez, a glagol (wohnt) ide na kraj.",
          "examples": [
            {
              "text": "Das ist der Mann, der in Berlin wohnt.",
              "hr": "Ovo je muškarac koji živi u Berlinu."
            },
            {
              "text": "Die Kollegin, die heute die Präsentation hält, kommt aus Wien.",
              "hr": "Kolegica koja danas drži prezentaciju dolazi iz Beča."
            },
            {
              "text": "Das Hotel, das direkt am Bahnhof liegt, ist sehr ruhig.",
              "hr": "Hotel koji se nalazi odmah uz kolodvor jako je miran."
            }
          ]
        },
        {
          "id": "de-m18-2",
          "german": "den / die / das / die (Akkusativ)",
          "meta": "Odnosna zamjenica kao objekt (koga/što)",
          "pronunciationHr": "den / di / das",
          "translationHr": "Kojeg / Koju / Koje",
          "exampleGerman": "Der Film, den ich gestern gesehen habe, war super.",
          "exampleHr": "Film koji sam jučer gledao bio je super.",
          "note": "der Film (M) + sehen traži Akk → 'den'. Odnosna rečenica može stajati i u sredini (između dva zareza).",
          "examples": [
            {
              "text": "Der Film, den ich gestern gesehen habe, war super.",
              "hr": "Film koji sam jučer gledao bio je super."
            },
            {
              "text": "Der Bericht, den ich gestern geschrieben habe, liegt auf Ihrem Tisch.",
              "hr": "Izvješće koje sam jučer napisao leži na vašem stolu."
            },
            {
              "text": "Die Wohnung, die wir letzte Woche besichtigt haben, war zu teuer.",
              "hr": "Stan koji smo prošli tjedan razgledali bio je preskup."
            }
          ]
        },
        {
          "id": "de-m18-3",
          "german": "dem / der / dem / denen (Dativ)",
          "meta": "Odnosna zamjenica u Dativu (PAZI: denen!)",
          "pronunciationHr": "dem / der / dem / denen",
          "translationHr": "Kojem / Kojoj / Kojima",
          "exampleGerman": "Das ist die Kollegin, der ich geholfen habe.",
          "exampleHr": "Ovo je kolegica kojoj sam pomogao.",
          "note": "Jedina razlika od običnih članova u Dativu je množina: 'denen' (umjesto 'den').",
          "examples": [
            {
              "text": "Das ist die Kollegin, der ich geholfen habe.",
              "hr": "Ovo je kolegica kojoj sam pomogao."
            },
            {
              "text": "Der Kunde, dem wir das Angebot geschickt haben, hat angerufen.",
              "hr": "Klijent kojem smo poslali ponudu upravo je nazvao."
            },
            {
              "text": "Das ist das Projekt, dem unsere Abteilung viel Zeit widmet.",
              "hr": "To je projekt kojem naš odjel posvećuje puno vremena."
            }
          ]
        },
        {
          "id": "de-m18-4",
          "german": "Prijedlog + odnosna zamjenica",
          "meta": "mit dem / für die / auf den...",
          "pronunciationHr": "mit dem / für di",
          "translationHr": "S kojim / Za koju / Na kojeg",
          "exampleGerman": "Das ist der Freund, mit dem ich oft spreche.",
          "exampleHr": "Ovo je prijatelj s kojim često razgovaram.",
          "note": "Prijedlog (mit) stoji odmah iza zareza i određuje padež zamjenice (mit + Dativ → dem).",
          "examples": [
            {
              "text": "Das ist der Freund, mit dem ich oft spreche.",
              "hr": "Ovo je prijatelj s kojim često razgovaram."
            },
            {
              "text": "Die Firma, für die meine Schwester arbeitet, sucht neue Entwickler.",
              "hr": "Tvrtka za koju radi moja sestra traži nove programere."
            },
            {
              "text": "Das Thema, über das wir diskutieren, ist sehr aktuell.",
              "hr": "Tema o kojoj raspravljamo vrlo je aktualna."
            }
          ]
        },
        {
          "id": "de-m18-5",
          "german": "in dem / in der / auf dem",
          "meta": "Mjesto u odnosnoj rečenici",
          "pronunciationHr": "in dem / in der",
          "translationHr": "U kojem / U kojoj",
          "exampleGerman": "Die Stadt, in der ich wohne, ist sehr grün.",
          "exampleHr": "Grad u kojem živim je jako zelen.",
          "note": "die Stadt (F) + in (Wo? Dativ) → 'in der'.",
          "examples": [
            {
              "text": "Die Stadt, in der ich wohne, ist sehr grün.",
              "hr": "Grad u kojem živim je jako zelen."
            },
            {
              "text": "Das Büro, in dem ich arbeite, hat sehr große Fenster.",
              "hr": "Ured u kojem radim ima jako velike prozore."
            },
            {
              "text": "Der Platz, auf dem der Markt stattfindet, ist mitten im Zentrum.",
              "hr": "Trg na kojem se održava tržnica nalazi se usred centra."
            }
          ]
        },
        {
          "id": "de-m18-6",
          "german": "dessen / deren (Genitiv)",
          "meta": "Čiji / Čija / Čije",
          "pronunciationHr": "desen / deren",
          "translationHr": "Čiji (M/N) / Čija, čiji (F/Pl.)",
          "exampleGerman": "Das ist der Nachbar, dessen Hund immer bellt.",
          "exampleHr": "Ovo je susjed čiji pas uvijek laje.",
          "note": "dessen = za muški i srednji rod; deren = za ženski rod i množinu.",
          "examples": [
            {
              "text": "Das ist der Nachbar, dessen Hund immer bellt.",
              "hr": "Ovo je susjed čiji pas uvijek laje."
            },
            {
              "text": "Die Autorin, deren Buch einen Preis gewonnen hat, kommt heute zu uns.",
              "hr": "Autorica čija je knjiga osvojila nagradu dolazi danas k nama."
            },
            {
              "text": "Der Mitarbeiter, dessen Vertrag verlängert wurde, freut sich sehr.",
              "hr": "Zaposlenik čiji je ugovor produljen jako se veseli."
            }
          ]
        },
        {
          "id": "de-m18-7",
          "german": "wo (za gradove i zemlje)",
          "meta": "Mjesto bez člana",
          "pronunciationHr": "vo",
          "translationHr": "Gdje",
          "exampleGerman": "Das ist München, wo ich seit zwei Jahren lebe.",
          "exampleHr": "Ovo je München, gdje živim već dvije godine.",
          "note": "Koristi se uz imena gradova, država i riječi poput 'dort, überall'.",
          "examples": [
            {
              "text": "Das ist München, wo ich seit zwei Jahren lebe.",
              "hr": "Ovo je München, gdje živim već dvije godine."
            },
            {
              "text": "Wir fahren nach Kroatien, wo meine Großeltern ein Haus haben.",
              "hr": "Putujemo u Hrvatsku, gdje moji baka i djed imaju kuću."
            },
            {
              "text": "Ich arbeite gern in dem Café, wo es schnelles WLAN gibt.",
              "hr": "Rado radim u tom kafiću gdje ima brz Wi-Fi."
            }
          ]
        },
        {
          "id": "de-m18-8",
          "german": "was (nakon alles, nichts, etwas)",
          "meta": "Neodređene zamjenice",
          "pronunciationHr": "vas",
          "translationHr": "Što (sve što / nešto što)",
          "exampleGerman": "Alles, was du sagst, ist richtig.",
          "exampleHr": "Sve što kažeš je točno.",
          "note": "Nikad 'alles, das', uvijek 'alles, was'!",
          "examples": [
            {
              "text": "Alles, was du sagst, ist richtig.",
              "hr": "Sve što kažeš je točno."
            },
            {
              "text": "Es gibt nichts, was mir an diesem Kurs nicht gefällt.",
              "hr": "Nema ništa što mi se na ovom tečaju ne sviđa."
            },
            {
              "text": "Er hat etwas gesagt, was mich wirklich überrascht hat.",
              "hr": "Rekao je nešto što me stvarno iznenadilo."
            }
          ]
        },
        {
          "id": "de-m18-9",
          "german": "die Leute, denen...",
          "meta": "Množina u Dativu",
          "pronunciationHr": "di lojte denen",
          "translationHr": "Ljudi kojima...",
          "exampleGerman": "Die Freunde, mit denen ich reise, sind sehr nett.",
          "exampleHr": "Prijatelji s kojima putujem su jako dragi.",
          "note": "Zapamti: mit + Plural = mit denen.",
          "examples": [
            {
              "text": "Die Freunde, mit denen ich reise, sind sehr nett.",
              "hr": "Prijatelji s kojima putujem su jako dragi."
            },
            {
              "text": "Die Kollegen, denen ich die Dokumente geschickt habe, sind im Urlaub.",
              "hr": "Kolege kojima sam poslao dokumente na godišnjem su odmoru."
            },
            {
              "text": "Das sind die Nachbarn, mit denen wir am Wochenende gegrillt haben.",
              "hr": "To su susjedi s kojima smo za vikend roštiljali."
            }
          ]
        },
        {
          "id": "de-m18-10",
          "german": "der Grund, warum...",
          "meta": "Razlog zašto",
          "pronunciationHr": "der grunt varum",
          "translationHr": "Razlog zašto...",
          "exampleGerman": "Das ist der Grund, warum ich Deutsch lerne.",
          "exampleHr": "To je razlog zašto učim njemački.",
          "note": "der Grund = razlog.",
          "examples": [
            {
              "text": "Das ist der Grund, warum ich Deutsch lerne.",
              "hr": "To je razlog zašto učim njemački."
            },
            {
              "text": "Ich verstehe den Grund nicht, warum der Termin verschoben wurde.",
              "hr": "Ne razumijem razlog zašto je termin odgođen."
            },
            {
              "text": "Gibt es einen bestimmten Grund, warum du umziehen möchtest?",
              "hr": "Postoji li određeni razlog zašto se želiš preseliti?"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m18-1",
          "type": "multiple_choice",
          "question": "Dopuni: 'Das ist der Film, ___ ich gestern gesehen habe.' (der Film, Akkusativ)",
          "options": [
            "der",
            "den",
            "dem",
            "das"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m18-2",
          "type": "multiple_choice",
          "question": "Kako glasi odnosna zamjenica u Dativu množine ('Prijatelji s kojima...')?",
          "options": [
            "den",
            "dem",
            "denen",
            "der"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m18-3",
          "type": "listening",
          "audioText": "Die Stadt, in der ich wohne, ist sehr grün",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Grad u kojem živim je jako zelen",
            "Ovo je prijatelj s kojim često razgovaram",
            "Sve što kažeš je točno",
            "Ovo je kolegica kojoj sam pomogao"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m18-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Sve što kažeš je točno'",
          "blocks": [
            "Alles,",
            "was",
            "du",
            "sagst,",
            "ist",
            "richtig"
          ],
          "correctOrder": [
            "Alles,",
            "was",
            "du",
            "sagst,",
            "ist",
            "richtig"
          ]
        },
        {
          "id": "q-de-m18-5",
          "type": "multiple_choice",
          "question": "Koja riječ znači 'čiji' za muški rod ('susjed čiji pas laje')?",
          "options": [
            "deren",
            "dessen",
            "denen",
            "dem"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m18-6",
          "type": "multiple_choice",
          "question": "Koja odnosna zamjenica UVIJEK ide nakon riječi 'alles, nichts, etwas'?",
          "options": [
            "das",
            "was",
            "welches",
            "wo"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m18-7",
          "type": "listening",
          "audioText": "Das ist der Freund, mit dem ich oft spreche",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Ovo je prijatelj s kojim često razgovaram",
            "Ovo je susjed čiji pas uvijek laje",
            "Ovo je kolegica kojoj sam pomogao",
            "To je razlog zašto učim njemački"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m18-8",
          "type": "listening",
          "audioText": "Das ist der Grund, warum ich Deutsch lerne",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Grad u kojem živim je jako zelen",
            "To je razlog zašto učim njemački",
            "Film koji sam gledao bio je super",
            "Prijatelji s kojima putujem su dragi"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m18-9",
          "type": "sentence_build",
          "question": "Složi odnosnu rečenicu: 'Ovo je muškarac koji živi u Berlinu'",
          "blocks": [
            "Das",
            "ist",
            "der",
            "Mann,",
            "der",
            "in",
            "Berlin",
            "wohnt"
          ],
          "correctOrder": [
            "Das",
            "ist",
            "der",
            "Mann,",
            "der",
            "in",
            "Berlin",
            "wohnt"
          ]
        },
        {
          "id": "q-de-m18-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Ovo je kolegica kojoj sam pomogao'",
          "blocks": [
            "Das",
            "ist",
            "die",
            "Kollegin,",
            "der",
            "ich",
            "geholfen",
            "habe"
          ],
          "correctOrder": [
            "Das",
            "ist",
            "die",
            "Kollegin,",
            "der",
            "ich",
            "geholfen",
            "habe"
          ]
        }
      ]
    },
    {
      "id": "de-b1-m19",
      "code": "DE_M19",
      "order": 19,
      "title": "Infinitivne rečenice (zu + Infinitiv, um...zu, ohne...zu)",
      "description": "Korištenje 'zu + Infinitiv', izražavanje svrhe (um...zu), izostanka (ohne...zu) i zamjene (statt...zu).",
      "introHr": "U njemačkom se mnoge rečenice skraćuju pomoću 'zu + Infinitiv' kad je subjekt u oba dijela rečenice ISTI. Kod odvojivih glagola 'zu' se ubacuje između prefiksa i osnove (npr. auf-zu-stehen, ein-zu-kaufen).",
      "items": [
        {
          "id": "de-m19-1",
          "german": "Es ist wichtig, ... zu + Infinitiv",
          "meta": "Osnovna infinitivna konstrukcija",
          "pronunciationHr": "es ist vihtig ... cu",
          "translationHr": "Važno je (učiniti nešto)",
          "exampleGerman": "Es ist wichtig, jeden Tag ein bisschen zu lernen.",
          "exampleHr": "Važno je svaki dan malo učiti.",
          "note": "Isto vrijedi za: Es ist schwer / leicht / schön / möglich, ... zu ...",
          "examples": [
            {
              "text": "Es ist wichtig, jeden Tag ein bisschen zu lernen.",
              "hr": "Važno je svaki dan malo učiti."
            },
            {
              "text": "Es ist nicht immer leicht, Arbeit und Freizeit zu trennen.",
              "hr": "Nije uvijek lako odvojiti posao i slobodno vrijeme."
            },
            {
              "text": "Es ist sinnvoll, vor der Reise eine Versicherung abzuschließen.",
              "hr": "Smisleno je prije putovanja ugovoriti osiguranje."
            }
          ]
        },
        {
          "id": "de-m19-2",
          "german": "Ich habe keine Zeit / Lust, ... zu + Infinitiv",
          "meta": "Imenica + zu + Infinitiv",
          "pronunciationHr": "ih habe kajne cajt ... cu",
          "translationHr": "Nemam vremena / volje (učiniti nešto)",
          "exampleGerman": "Ich habe heute keine Lust, zu kochen.",
          "exampleHr": "Danas nemam volje kuhati.",
          "note": "Također: die Idee, der Plan, die Möglichkeit + zu + Infinitiv.",
          "examples": [
            {
              "text": "Ich habe heute keine Lust, zu kochen.",
              "hr": "Danas nemam volje kuhati."
            },
            {
              "text": "Leider habe ich heute keine Zeit, den langen Artikel zu lesen.",
              "hr": "Nažalost danas nemam vremena pročitati dugi članak."
            },
            {
              "text": "Wir haben die Möglichkeit, flexibel von zu Hause zu arbeiten.",
              "hr": "Imamo mogućnost fleksibilno raditi od kuće."
            }
          ]
        },
        {
          "id": "de-m19-3",
          "german": "versuchen / vergessen / anfangen + zu",
          "meta": "Glagoli koji traže 'zu'",
          "pronunciationHr": "ferzuhen / fergesen / anfangen",
          "translationHr": "Pokušati / Zaboraviti / Početi",
          "exampleGerman": "Ich habe vergessen, das Fenster zu schließen.",
          "exampleHr": "Zaboravio sam zatvoriti prozor.",
          "note": "Kod modalnih glagola (können, müssen...) i 'gehen/fahren' NIKAD nema 'zu'!",
          "examples": [
            {
              "text": "Ich habe vergessen, das Fenster zu schließen.",
              "hr": "Zaboravio sam zatvoriti prozor."
            },
            {
              "text": "Ich versuche seit Monaten, weniger Zucker zu essen.",
              "hr": "Već mjesecima pokušavam jesti manje šećera."
            },
            {
              "text": "Wann fängst du an, für die B1-Prüfung zu lernen?",
              "hr": "Kada počinješ učiti za B1 ispit?"
            }
          ]
        },
        {
          "id": "de-m19-4",
          "german": "aufzustehen / einzukaufen / anzurufen",
          "meta": "Odvojivi glagoli + zu",
          "pronunciationHr": "aufcušteen / ajncukaufen",
          "translationHr": "Ustati / Kupovati / Nazvati (s 'zu')",
          "exampleGerman": "Ich versuche, morgen früh aufzustehen.",
          "exampleHr": "Pokušavam sutra rano ustati.",
          "note": "Piše se kao JEDNA riječ: prefiks + zu + glagol.",
          "examples": [
            {
              "text": "Ich versuche, morgen früh aufzustehen.",
              "hr": "Pokušavam sutra rano ustati."
            },
            {
              "text": "Vergiss bitte nicht, nach der Arbeit Milch einzukaufen!",
              "hr": "Molim te ne zaboravi kupiti mlijeko poslije posla!"
            },
            {
              "text": "Ich habe versprochen, meinen Vater am Sonntag anzurufen.",
              "hr": "Obećao sam nazvati oca u nedjelju."
            }
          ]
        },
        {
          "id": "de-m19-5",
          "german": "um ... zu + Infinitiv",
          "meta": "Svrha / Cilj (kako bih / da bih)",
          "pronunciationHr": "um ... cu",
          "translationHr": "Kako bih / Da bih (isti subjekt!)",
          "exampleGerman": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
          "exampleHr": "Učim njemački kako bih radio u Njemačkoj.",
          "note": "Ako su subjekti RAZLIČITI, koristi se 'damit' umjesto 'um...zu'.",
          "examples": [
            {
              "text": "Ich lerne Deutsch, um in Deutschland zu arbeiten.",
              "hr": "Učim njemački kako bih radio u Njemačkoj."
            },
            {
              "text": "Sie macht regelmäßig Sport, um fit und gesund zu bleiben.",
              "hr": "Ona redovito vježba kako bi ostala u formi i zdrava."
            },
            {
              "text": "Wir stehen früher auf, um den Stau am Morgen zu vermeiden.",
              "hr": "Ustajemo ranije kako bismo izbjegli jutarnju gužvu."
            }
          ]
        },
        {
          "id": "de-m19-6",
          "german": "ohne ... zu + Infinitiv",
          "meta": "Bez da (ne čineći nešto)",
          "pronunciationHr": "one ... cu",
          "translationHr": "Bez da / A da ne",
          "exampleGerman": "Er ging weg, ohne Tschüss zu sagen.",
          "exampleHr": "Otišao je a da nije rekao bok.",
          "note": "Vrlo elegantna i česta B1 konstrukcija.",
          "examples": [
            {
              "text": "Er ging weg, ohne Tschüss zu sagen.",
              "hr": "Otišao je a da nije rekao bok."
            },
            {
              "text": "Er hat den Vertrag unterschrieben, ohne ihn genau zu lesen.",
              "hr": "Potpisao je ugovor a da ga nije pažljivo pročitao."
            },
            {
              "text": "Sie löste die schwierige Aufgabe, ohne Hilfe zu brauchen.",
              "hr": "Riješila je težak zadatak bez da je trebala pomoć."
            }
          ]
        },
        {
          "id": "de-m19-7",
          "german": "statt (anstatt) ... zu + Infinitiv",
          "meta": "Umjesto da",
          "pronunciationHr": "štat ... cu",
          "translationHr": "Umjesto da",
          "exampleGerman": "Statt zu lernen, hat er den ganzen Tag gespielt.",
          "exampleHr": "Umjesto da uči, igrao se cijeli dan.",
          "note": "'statt' i 'anstatt' imaju potpuno isto značenje.",
          "examples": [
            {
              "text": "Statt zu lernen, hat er den ganzen Tag gespielt.",
              "hr": "Umjesto da uči, igrao se cijeli dan."
            },
            {
              "text": "Anstatt mit dem Auto zu fahren, nehme ich heute die S-Bahn.",
              "hr": "Umjesto da idem autom, danas idem prigradskim vlakom."
            },
            {
              "text": "Statt lange zu diskutieren, sollten wir endlich anfangen.",
              "hr": "Umjesto da dugo raspravljamo, trebali bismo napokon početi."
            }
          ]
        },
        {
          "id": "de-m19-8",
          "german": "brauchen + nicht/nur + zu + Infinitiv",
          "meta": "Ne morati / Trebati samo",
          "pronunciationHr": "brauhen niht cu",
          "translationHr": "Ne moraš / Trebaš samo",
          "exampleGerman": "Du brauchst morgen nicht früh aufzustehen.",
          "exampleHr": "Sutra ne moraš rano ustati.",
          "note": "nicht brauchen zu = nicht müssen (vrlo prirodno u govoru).",
          "examples": [
            {
              "text": "Du brauchst morgen nicht früh aufzustehen.",
              "hr": "Sutra ne moraš rano ustati."
            },
            {
              "text": "Sie brauchen das Formular nur kurz zu unterschreiben.",
              "hr": "Trebate samo kratko potpisati obrazac."
            },
            {
              "text": "Du brauchst dir wegen der Prüfung keine Sorgen zu machen.",
              "hr": "Ne moraš se brinuti zbog ispita."
            }
          ]
        },
        {
          "id": "de-m19-9",
          "german": "hoffen / vorhaben / beschließen + zu",
          "meta": "Planovi i odluke",
          "pronunciationHr": "hofen / forhaben / bešlisen",
          "translationHr": "Nadati se / Planirati / Odlučiti",
          "exampleGerman": "Wir haben vor, im Sommer nach Italien zu fahren.",
          "exampleHr": "Planiramo na ljeto putovati u Italiju.",
          "note": "vorhaben = imati u planu.",
          "examples": [
            {
              "text": "Wir haben vor, im Sommer nach Italien zu fahren.",
              "hr": "Planiramo na ljeto putovati u Italiju."
            },
            {
              "text": "Wir haben beschlossen, unsere Wohnung im Herbst zu renovieren.",
              "hr": "Odlučili smo na jesen renovirati naš stan."
            },
            {
              "text": "Ich hoffe, bald eine positive Antwort von der Firma zu bekommen.",
              "hr": "Nadam se da ću uskoro dobiti pozitivan odgovor od tvrtke."
            }
          ]
        },
        {
          "id": "de-m19-10",
          "german": "es lohnt sich, ... zu + Infinitiv",
          "meta": "Isplati se",
          "pronunciationHr": "es lont zih ... cu",
          "translationHr": "Isplati se...",
          "exampleGerman": "Es lohnt sich, dieses Museum zu besuchen.",
          "exampleHr": "Isplati se posjetiti ovaj muzej.",
          "note": "Odlična fraza za davanje preporuka.",
          "examples": [
            {
              "text": "Es lohnt sich, dieses Museum zu besuchen.",
              "hr": "Isplati se posjetiti ovaj muzej."
            },
            {
              "text": "Es lohnt sich wirklich, früh am Morgen auf den Berg zu steigen.",
              "hr": "Stvarno se isplati rano ujutro popeti na planinu."
            },
            {
              "text": "Lohnt es sich, ein gebrauchtes Fahrrad zu kaufen?",
              "hr": "Isplati li se kupiti rabljeni bicikl?"
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m19-1",
          "type": "multiple_choice",
          "question": "Gdje stoji 'zu' kod odvojivog glagola 'einkaufen'?",
          "options": [
            "zu einkaufen",
            "einzukaufen",
            "einkaufenzu",
            "ein kaufen zu"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m19-2",
          "type": "multiple_choice",
          "question": "Što izražava konstrukcija 'um ... zu'?",
          "options": [
            "Uzrok",
            "Svrhu / cilj (kako bih)",
            "Suprotnost (umjesto da)",
            "Vrijeme"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m19-3",
          "type": "listening",
          "audioText": "Er ging weg, ohne Tschüss zu sagen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Otišao je kako bi rekao bok",
            "Otišao je a da nije rekao bok",
            "Umjesto da ode, ostao je",
            "Zaboravio je zatvoriti prozor"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m19-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Danas nemam volje kuhati'",
          "blocks": [
            "Ich",
            "habe",
            "heute",
            "keine",
            "Lust,",
            "zu",
            "kochen"
          ],
          "correctOrder": [
            "Ich",
            "habe",
            "heute",
            "keine",
            "Lust,",
            "zu",
            "kochen"
          ]
        },
        {
          "id": "q-de-m19-5",
          "type": "multiple_choice",
          "question": "Što znači 'Statt zu lernen, hat er gespielt'?",
          "options": [
            "Učio je kako bi se igrao",
            "Umjesto da uči, igrao se",
            "Nije se igrao jer je učio",
            "Morao je učiti prije igre"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m19-6",
          "type": "multiple_choice",
          "question": "Kod kojih glagola NIKADA ne koristimo 'zu' ispred infinitiva?",
          "options": [
            "versuchen, vergessen, hoffen",
            "Modalni glagoli (können, müssen, wollen...)",
            "anfangen, beschließen, vorhaben",
            "brauchen + nicht"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m19-7",
          "type": "listening",
          "audioText": "Ich lerne Deutsch, um in Deutschland zu arbeiten",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Učim njemački kako bih radio u Njemačkoj",
            "Zaboravio sam zatvoriti prozor",
            "Sutra ne moraš rano ustati",
            "Isplati se posjetiti ovaj muzej"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m19-8",
          "type": "listening",
          "audioText": "Es lohnt sich, dieses Museum zu besuchen",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Pokušavam sutra rano ustati",
            "Isplati se posjetiti ovaj muzej",
            "Planiramo putovati u Italiju",
            "Danas nemam volje kuhati"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m19-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Zaboravio sam zatvoriti prozor'",
          "blocks": [
            "Ich",
            "habe",
            "vergessen,",
            "das",
            "Fenster",
            "zu",
            "schließen"
          ],
          "correctOrder": [
            "Ich",
            "habe",
            "vergessen,",
            "das",
            "Fenster",
            "zu",
            "schließen"
          ]
        },
        {
          "id": "q-de-m19-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Pokušavam sutra rano ustati'",
          "blocks": [
            "Ich",
            "versuche,",
            "morgen",
            "früh",
            "aufzustehen"
          ],
          "correctOrder": [
            "Ich",
            "versuche,",
            "morgen",
            "früh",
            "aufzustehen"
          ]
        }
      ]
    },
    {
      "id": "de-b1-m20",
      "code": "DE_M20",
      "order": 20,
      "title": "Genitiv i prijedlozi s genitivom",
      "description": "Četvrti padež (des/der + -s/-es) i ključni B1 prijedlozi: wegen, trotz, während, statt.",
      "introHr": "Genitiv odgovara na pitanje 'Čiji?' (Wessen?) i koristi se za posvojnost te iza važnih B1 prijedloga (wegen, trotz, während, statt). Članovi: muški/srednji rod 'der/das → des' (+ nastavak -s ili -es na imenicu!), ženski rod i množina 'die → der'.",
      "items": [
        {
          "id": "de-m20-1",
          "german": "des (+ -s/-es) / der / des (+ -s/-es) / der",
          "meta": "Članovi u Genitivu [M / F / N / Pl.]",
          "pronunciationHr": "des / der",
          "translationHr": "Određeni članovi u Genitivu",
          "exampleGerman": "Das Auto des Mannes / Die Tasche der Frau.",
          "exampleHr": "Muškarčev auto / Ženina torba.",
          "note": "Kratke imenice muškog/srednjeg roda često dobivaju -es (des Mannes, des Kindes), a duže samo -s (des Lehrers).",
          "examples": [
            {
              "text": "Das Auto des Mannes / Die Tasche der Frau.",
              "hr": "Muškarčev auto / Ženina torba."
            },
            {
              "text": "Die Farbe des neuen Autos gefällt der ganzen Familie.",
              "hr": "Boja novog auta sviđa se cijeloj obitelji."
            },
            {
              "text": "Die Ergebnisse der Prüfung werden morgen veröffentlicht.",
              "hr": "Rezultati ispita bit će objavljeni sutra."
            }
          ]
        },
        {
          "id": "de-m20-2",
          "german": "eines / einer / meines / meiner",
          "meta": "Neodređeni i posvojni članovi u Genitivu",
          "pronunciationHr": "ajnes / ajner",
          "translationHr": "Jednog / Jedne / Mog / Moje",
          "exampleGerman": "Die Meinung meines Bruders ist mir wichtig.",
          "exampleHr": "Mišljenje mog brata mi je važno.",
          "note": "Muški i srednji rod: -es; ženski rod i množina: -er.",
          "examples": [
            {
              "text": "Die Meinung meines Bruders ist mir wichtig.",
              "hr": "Mišljenje mog brata mi je važno."
            },
            {
              "text": "Die Adresse einer guten Zahnärztin habe ich dir geschickt.",
              "hr": "Poslao sam ti adresu jedne dobre zubarice."
            },
            {
              "text": "Das Büro meines Chefs befindet sich im fünften Stock.",
              "hr": "Ured mog šefa nalazi se na petom katu."
            }
          ]
        },
        {
          "id": "de-m20-3",
          "german": "wegen (+ Genitiv)",
          "meta": "Uzrok (zbog)",
          "pronunciationHr": "vegen",
          "translationHr": "Zbog",
          "exampleGerman": "Wegen des schlechten Wetters bleiben wir zu Hause.",
          "exampleHr": "Zbog lošeg vremena ostajemo kod kuće.",
          "note": "U svakodnevnom govoru čut ćeš i Dativ (wegen dem Wetter), ali Genitiv je standard za B1.",
          "examples": [
            {
              "text": "Wegen des schlechten Wetters bleiben wir zu Hause.",
              "hr": "Zbog lošeg vremena ostajemo kod kuće."
            },
            {
              "text": "Wegen eines Staus auf der Autobahn kamen wir später an.",
              "hr": "Zbog gužve na autocesti stigli smo kasnije."
            },
            {
              "text": "Das Konzert wurde wegen der Krankheit des Sängers abgesagt.",
              "hr": "Koncert je otkazan zbog bolesti pjevača."
            }
          ]
        },
        {
          "id": "de-m20-4",
          "german": "trotz (+ Genitiv)",
          "meta": "Ustupanje (unatoč)",
          "pronunciationHr": "troc",
          "translationHr": "Unatoč / Usprkos",
          "exampleGerman": "Trotz des Regens gehen wir spazieren.",
          "exampleHr": "Unatoč kiši idemo u šetnju.",
          "note": "der Regen → des Regens.",
          "examples": [
            {
              "text": "Trotz des Regens gehen wir spazieren.",
              "hr": "Unatoč kiši idemo u šetnju."
            },
            {
              "text": "Trotz der hohen Preise war das Hotel komplett ausgebucht.",
              "hr": "Unatoč visokim cijenama hotel je bio potpuno popunjen."
            },
            {
              "text": "Trotz seiner Müdigkeit hat er das Projekt pünktlich beendet.",
              "hr": "Unatoč svom umoru završio je projekt na vrijeme."
            }
          ]
        },
        {
          "id": "de-m20-5",
          "german": "während (+ Genitiv)",
          "meta": "Vrijeme (tijekom / za vrijeme)",
          "pronunciationHr": "verent",
          "translationHr": "Tijekom / Za vrijeme",
          "exampleGerman": "Während der Arbeit darf man nicht privat telefonieren.",
          "exampleHr": "Za vrijeme posla ne smije se privatno telefonirati.",
          "note": "die Arbeit → der Arbeit.",
          "examples": [
            {
              "text": "Während der Arbeit darf man nicht privat telefonieren.",
              "hr": "Za vrijeme posla ne smije se privatno telefonirati."
            },
            {
              "text": "Während des Urlaubs habe ich fast gar nicht auf mein Handy geschaut.",
              "hr": "Tijekom godišnjeg odmora gotovo uopće nisam gledao u mobitel."
            },
            {
              "text": "Während der Besprechung blieben alle Türen geschlossen.",
              "hr": "Za vrijeme sastanka sva su vrata ostala zatvorena."
            }
          ]
        },
        {
          "id": "de-m20-6",
          "german": "statt / anstatt (+ Genitiv)",
          "meta": "Zamjena (umjesto)",
          "pronunciationHr": "štat / anštat",
          "translationHr": "Umjesto (koga/čega)",
          "exampleGerman": "Statt eines Autos habe ich ein Fahrrad gekauft.",
          "exampleHr": "Umjesto auta kupio sam bicikl.",
          "note": "das Auto → eines Autos.",
          "examples": [
            {
              "text": "Statt eines Autos habe ich ein Fahrrad gekauft.",
              "hr": "Umjesto auta kupio sam bicikl."
            },
            {
              "text": "Statt eines langen Briefes schrieb sie mir eine kurze Nachricht.",
              "hr": "Umjesto dugog pisma napisala mi je kratku poruku."
            },
            {
              "text": "Anstatt des teuren Menüs bestellten wir einfach zwei Salate.",
              "hr": "Umjesto skupog menija jednostavno smo naručili dvije salate."
            }
          ]
        },
        {
          "id": "de-m20-7",
          "german": "innerhalb / außerhalb (+ Genitiv)",
          "meta": "Unutar / Izvan (prostora ili vremena)",
          "pronunciationHr": "inerhalp / auserhalp",
          "translationHr": "Unutar (u roku od) / Izvan",
          "exampleGerman": "Bitte antworten Sie innerhalb einer Woche.",
          "exampleHr": "Molimo odgovorite u roku od jednog tjedna.",
          "note": "außerhalb der Stadt = izvan grada.",
          "examples": [
            {
              "text": "Bitte antworten Sie innerhalb einer Woche.",
              "hr": "Molimo odgovorite u roku od jednog tjedna."
            },
            {
              "text": "Außerhalb der Öffnungszeiten erreichen Sie uns per E-Mail.",
              "hr": "Izvan radnog vremena možete nas kontaktirati e-mailom."
            },
            {
              "text": "Die Reparatur wird innerhalb weniger Tage durchgeführt.",
              "hr": "Popravak će biti izvršen u roku od nekoliko dana."
            }
          ]
        },
        {
          "id": "de-m20-8",
          "german": "Annas Buch / Peters Wohnung",
          "meta": "Genitiv s vlastitim imenima",
          "pronunciationHr": "anas buh",
          "translationHr": "Anina knjiga / Peterov stan",
          "exampleGerman": "Das ist Tomislavs neues Handy.",
          "exampleHr": "Ovo je Tomislavov novi mobitel.",
          "note": "Na ime se samo doda -s (BEZ apostrofa u njemačkom, osim ako ime već završava na -s/-x/-z).",
          "examples": [
            {
              "text": "Das ist Tomislavs neues Handy.",
              "hr": "Ovo je Tomislavov novi mobitel."
            },
            {
              "text": "Annas Präsentation war heute mit Abstand die beste.",
              "hr": "Anina prezentacija danas je uvjerljivo bila najbolja."
            },
            {
              "text": "Kennst du Peters neue Wohnung am Stadtrand schon?",
              "hr": "Poznaješ li već Peterov novi stan na rubu grada?"
            }
          ]
        },
        {
          "id": "de-m20-9",
          "german": "am Anfang / am Ende (+ Genitiv)",
          "meta": "Na početku / Na kraju",
          "pronunciationHr": "am anfang / am ende",
          "translationHr": "Na početku / Na kraju (čega)",
          "exampleGerman": "Am Ende des Monats bekomme ich mein Gehalt.",
          "exampleHr": "Na kraju mjeseca dobivam plaću.",
          "note": "das Gehalt = plaća.",
          "examples": [
            {
              "text": "Am Ende des Monats bekomme ich mein Gehalt.",
              "hr": "Na kraju mjeseca dobivam plaću."
            },
            {
              "text": "Am Anfang des Jahres mache ich mir immer klare Ziele.",
              "hr": "Na početku godine uvijek si postavljam jasne ciljeve."
            },
            {
              "text": "Am Ende des Gesprächs bedankte er sich herzlich.",
              "hr": "Na kraju razgovora srdačno se zahvalio."
            }
          ]
        },
        {
          "id": "de-m20-10",
          "german": "die Lösung des Problems / der Preis der Karte",
          "meta": "Česte genitivne fraze",
          "pronunciationHr": "di lözung des problems",
          "translationHr": "Rješenje problema / Cijena karte",
          "exampleGerman": "Die Lösung des Problems war ganz einfach.",
          "exampleHr": "Rješenje problema bilo je jako jednostavno.",
          "note": "Imenica u genitivu uvijek stoji IZA glavne imenice.",
          "examples": [
            {
              "text": "Die Lösung des Problems war ganz einfach.",
              "hr": "Rješenje problema bilo je jako jednostavno."
            },
            {
              "text": "Der Preis der Fahrkarte ist dieses Jahr leider gestiegen.",
              "hr": "Cijena vozne karte ove je godine nažalost porasla."
            },
            {
              "text": "Die Qualität des Services spielt für unsere Kunden eine große Rolle.",
              "hr": "Kvaliteta usluge igra veliku ulogu za naše klijente."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m20-1",
          "type": "multiple_choice",
          "question": "Kako glasi Genitiv od 'der Regen' (unatoč kiši)?",
          "options": [
            "Trotz dem Regen",
            "Trotz des Regens",
            "Trotz der Regen",
            "Trotz den Regen"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m20-2",
          "type": "multiple_choice",
          "question": "Što znači prijedlog 'während'?",
          "options": [
            "Zbog",
            "Unatoč",
            "Tijekom / Za vrijeme",
            "Umjesto"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m20-3",
          "type": "listening",
          "audioText": "Wegen des schlechten Wetters bleiben wir zu Hause",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Unatoč lošem vremenu idemo van",
            "Zbog lošeg vremena ostajemo kod kuće",
            "Za vrijeme posla ne smije se telefonirati",
            "Na kraju mjeseca dobivam plaću"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m20-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Na kraju mjeseca dobivam svoju plaću'",
          "blocks": [
            "Am",
            "Ende",
            "des",
            "Monats",
            "bekomme",
            "ich",
            "mein",
            "Gehalt"
          ],
          "correctOrder": [
            "Am",
            "Ende",
            "des",
            "Monats",
            "bekomme",
            "ich",
            "mein",
            "Gehalt"
          ]
        },
        {
          "id": "q-de-m20-5",
          "type": "multiple_choice",
          "question": "Što znači 'innerhalb einer Woche'?",
          "options": [
            "Prije jednog tjedna",
            "U roku od jednog tjedna",
            "Izvan grada",
            "Svaki tjedan"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m20-6",
          "type": "multiple_choice",
          "question": "Kako glasi Genitiv za ženski rod ('za vrijeme posla' – die Arbeit)?",
          "options": [
            "Während die Arbeit",
            "Während des Arbeits",
            "Während der Arbeit",
            "Während dem Arbeit"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m20-7",
          "type": "listening",
          "audioText": "Statt eines Autos habe ich ein Fahrrad gekauft",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Unatoč kiši idemo u šetnju",
            "Umjesto auta kupio sam bicikl",
            "Rješenje problema bilo je jednostavno",
            "Mišljenje mog brata mi je važno"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m20-8",
          "type": "listening",
          "audioText": "Bitte antworten Sie innerhalb einer Woche",
          "question": "Poslušaj zamolbu i odaberi značenje:",
          "options": [
            "Molimo odgovorite u roku od jednog tjedna",
            "Izvan radnog vremena pošaljite e-mail",
            "Na početku godine postavljam ciljeve",
            "Za vrijeme posla ne telefoniramo privatno"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m20-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Unatoč kiši idemo u šetnju'",
          "blocks": [
            "Trotz",
            "des",
            "Regens",
            "gehen",
            "wir",
            "spazieren"
          ],
          "correctOrder": [
            "Trotz",
            "des",
            "Regens",
            "gehen",
            "wir",
            "spazieren"
          ]
        },
        {
          "id": "q-de-m20-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Rješenje problema bilo je jednostavno'",
          "blocks": [
            "Die",
            "Lösung",
            "des",
            "Problems",
            "war",
            "einfach"
          ],
          "correctOrder": [
            "Die",
            "Lösung",
            "des",
            "Problems",
            "war",
            "einfach"
          ]
        }
      ]
    },
    {
      "id": "de-b1-m21",
      "code": "DE_M21",
      "order": 21,
      "title": "Složeni veznici (obwohl, damit, bevor, nachdem)",
      "description": "Izražavanje suprotnosti, namjere (različiti subjekti) i vremenskog slijeda s glagolom na kraju.",
      "introHr": "Svi ovi B1 veznici uvode zavisnu rečenicu — to znači da konjugirani glagol UVIJEK ide na sam KRAJ rečenice, a ispred veznika stoji zarez.",
      "items": [
        {
          "id": "de-m21-1",
          "german": "obwohl (glagol na kraju)",
          "meta": "Suprotnost (iako / premda)",
          "pronunciationHr": "opvol",
          "translationHr": "Iako / Premda",
          "exampleGerman": "Wir gehen spazieren, obwohl es regnet.",
          "exampleHr": "Idemo u šetnju iako pada kiša.",
          "note": "Značenjem je suprotno od 'weil', a odgovara prilogu 'trotzdem'.",
          "examples": [
            {
              "text": "Wir gehen spazieren, obwohl es regnet.",
              "hr": "Idemo u šetnju iako pada kiša."
            },
            {
              "text": "Obwohl ich sehr müde war, konnte ich nicht einschlafen.",
              "hr": "Iako sam bio jako umoran, nisam mogao zaspati."
            },
            {
              "text": "Er spricht fließend Deutsch, obwohl er erst seit zwei Jahren hier lebt.",
              "hr": "Tečno govori njemački iako ovdje živi tek dvije godine."
            }
          ]
        },
        {
          "id": "de-m21-2",
          "german": "damit (glagol na kraju)",
          "meta": "Namjera / svrha (kako bi – različiti subjekti)",
          "pronunciationHr": "damit",
          "translationHr": "Kako bi / Da bi",
          "exampleGerman": "Ich spreche langsam, damit du mich verstehst.",
          "exampleHr": "Govorim polako kako bi me razumio.",
          "note": "Koristi 'damit' kad su subjekti RAZLIČITI (ich ... du), a 'um...zu' kad je subjekt isti.",
          "examples": [
            {
              "text": "Ich spreche langsam, damit du mich verstehst.",
              "hr": "Govorim polako kako bi me razumio."
            },
            {
              "text": "Ich schicke dir die Unterlagen heute, damit du dich vorbereiten kannst.",
              "hr": "Šaljem ti dokumente danas kako bi se mogao pripremiti."
            },
            {
              "text": "Wir machen das Fenster auf, damit frische Luft hereinkommt.",
              "hr": "Otvaramo prozor kako bi ušao svjež zrak."
            }
          ]
        },
        {
          "id": "de-m21-3",
          "german": "bevor (glagol na kraju)",
          "meta": "Vrijeme (prije nego što)",
          "pronunciationHr": "befor",
          "translationHr": "Prije nego što",
          "exampleGerman": "Bevor ich ins Bett gehe, lese ich noch ein bisschen.",
          "exampleHr": "Prije nego što odem u krevet, još malo čitam.",
          "note": "Kad rečenica počne s 'bevor', iza zareza odmah ide glagol (gehe, lese ich).",
          "examples": [
            {
              "text": "Bevor ich ins Bett gehe, lese ich noch ein bisschen.",
              "hr": "Prije nego što odem u krevet, još malo čitam."
            },
            {
              "text": "Bevor wir den Vertrag unterschreiben, prüfen wir alle Details.",
              "hr": "Prije nego što potpišemo ugovor, provjeravamo sve detalje."
            },
            {
              "text": "Schalte bitte das Licht aus, bevor du das Büro verlässt.",
              "hr": "Molim te ugasi svjetlo prije nego što napustiš ured."
            }
          ]
        },
        {
          "id": "de-m21-4",
          "german": "nachdem (glagol na kraju)",
          "meta": "Vrijeme (nakon što – vremenski pomak!)",
          "pronunciationHr": "nahdem",
          "translationHr": "Nakon što",
          "exampleGerman": "Nachdem ich gegessen habe, gehe ich spazieren.",
          "exampleHr": "Nakon što sam jeo, idem u šetnju.",
          "note": "Radnja uz 'nachdem' uvijek je jedno vrijeme starija od glavne rečenice.",
          "examples": [
            {
              "text": "Nachdem ich gegessen habe, gehe ich spazieren.",
              "hr": "Nakon što sam jeo, idem u šetnju."
            },
            {
              "text": "Nachdem ich den Kurs beendet habe, mache ich die Prüfung.",
              "hr": "Nakon što završim tečaj, polažem ispit."
            },
            {
              "text": "Nachdem der Regen aufgehört hat, gingen wir wieder raus.",
              "hr": "Nakon što je kiša prestala, opet smo izašli van."
            }
          ]
        },
        {
          "id": "de-m21-5",
          "german": "seitdem / seit (glagol na kraju)",
          "meta": "Vrijeme (otkako)",
          "pronunciationHr": "zajtdem / zajt",
          "translationHr": "Otkako",
          "exampleGerman": "Seitdem ich in München wohne, fahre ich oft Fahrrad.",
          "exampleHr": "Otkako živim u Münchenu, često vozim bicikl.",
          "note": "Radnja je počela u prošlosti i još uvijek traje.",
          "examples": [
            {
              "text": "Seitdem ich in München wohne, fahre ich oft Fahrrad.",
              "hr": "Otkako živim u Münchenu, često vozim bicikl."
            },
            {
              "text": "Seitdem ich regelmäßig jogge, schlafe ich deutlich besser.",
              "hr": "Otkako redovito trčim, spavam znatno bolje."
            },
            {
              "text": "Seit ich einen neuen Job habe, muss ich weniger reisen.",
              "hr": "Otkako imam novi posao, moram manje putovati."
            }
          ]
        },
        {
          "id": "de-m21-6",
          "german": "während (glagol na kraju)",
          "meta": "Istovremenost (dok)",
          "pronunciationHr": "verent",
          "translationHr": "Dok (u isto vrijeme)",
          "exampleGerman": "Während ich koche, höre ich Musik.",
          "exampleHr": "Dok kuham, slušam glazbu.",
          "note": "Može izražavati i suprotnost (Dok on radi, ona spava).",
          "examples": [
            {
              "text": "Während ich koche, höre ich Musik.",
              "hr": "Dok kuham, slušam glazbu."
            },
            {
              "text": "Während ich im Zug sitze, beantworte ich meine E-Mails.",
              "hr": "Dok sjedim u vlaku, odgovaram na svoje e-mailove."
            },
            {
              "text": "Während er gern früh aufsteht, schläft sie lieber lange.",
              "hr": "Dok on rado rano ustaje, ona radije dugo spava."
            }
          ]
        },
        {
          "id": "de-m21-7",
          "german": "sobald (glagol na kraju)",
          "meta": "Vrijeme (čim)",
          "pronunciationHr": "zobalt",
          "translationHr": "Čim",
          "exampleGerman": "Ruf mich an, sobald du zu Hause bist.",
          "exampleHr": "Nazovi me čim stigneš kući.",
          "note": "Vrlo koristan veznik u svakodnevnoj komunikaciji.",
          "examples": [
            {
              "text": "Ruf mich an, sobald du zu Hause bist.",
              "hr": "Nazovi me čim stigneš kući."
            },
            {
              "text": "Sobald ich neue Informationen habe, melde ich mich sofort bei Ihnen.",
              "hr": "Čim budem imao nove informacije, odmah ću vam se javiti."
            },
            {
              "text": "Wir starten das Meeting, sobald alle Teilnehmer da sind.",
              "hr": "Započinjemo sastanak čim svi sudionici budu prisutni."
            }
          ]
        },
        {
          "id": "de-m21-8",
          "german": "solange (glagol na kraju)",
          "meta": "Trajanje (dok god)",
          "pronunciationHr": "zolange",
          "translationHr": "Dok god / Sve dok",
          "exampleGerman": "Wir bleiben draußen, solange die Sonne scheint.",
          "exampleHr": "Ostajemo vani dok god sja sunce.",
          "note": "Označava točno trajanje uvjeta.",
          "examples": [
            {
              "text": "Wir bleiben draußen, solange die Sonne scheint.",
              "hr": "Ostajemo vani dok god sja sunce."
            },
            {
              "text": "Solange du Fieber hast, solltest du nicht zur Arbeit gehen.",
              "hr": "Dok god imaš temperaturu, ne bi trebao ići na posao."
            },
            {
              "text": "Ich bleibe in diesem Projekt, solange meine Hilfe gebraucht wird.",
              "hr": "Ostajem u ovom projektu dok god je moja pomoć potrebna."
            }
          ]
        },
        {
          "id": "de-m21-9",
          "german": "falls (glagol na kraju)",
          "meta": "Uvjet (u slučaju da)",
          "pronunciationHr": "fals",
          "translationHr": "U slučaju da / Ako slučajno",
          "exampleGerman": "Falls es morgen regnet, bleiben wir drinnen.",
          "exampleHr": "U slučaju da sutra pada kiša, ostajemo unutra.",
          "note": "Slično kao 'wenn', ali naglašava nesigurnost / mogućnost.",
          "examples": [
            {
              "text": "Falls es morgen regnet, bleiben wir drinnen.",
              "hr": "U slučaju da sutra pada kiša, ostajemo unutra."
            },
            {
              "text": "Falls Sie noch Fragen haben, rufen Sie mich jederzeit an.",
              "hr": "U slučaju da imate još pitanja, nazovite me bilo kada."
            },
            {
              "text": "Nimm einen Schirm mit, falls es am Abend doch noch regnet.",
              "hr": "Uzmi kišobran u slučaju da navečer ipak padne kiša."
            }
          ]
        },
        {
          "id": "de-m21-10",
          "german": "bis (glagol na kraju)",
          "meta": "Krajnja točka (dok ne)",
          "pronunciationHr": "bis",
          "translationHr": "Dok ne / Sve dok ne",
          "exampleGerman": "Ich warte hier, bis der Zug kommt.",
          "exampleHr": "Čekam ovdje dok vlak ne dođe.",
          "note": "U njemačkom NEMA negacije 'nicht' uz 'bis' (nikad 'bis der Zug nicht kommt'!).",
          "examples": [
            {
              "text": "Ich warte hier, bis der Zug kommt.",
              "hr": "Čekam ovdje dok vlak ne dođe."
            },
            {
              "text": "Warte bitte hier, bis ich mit dem Telefonat fertig bin.",
              "hr": "Pričekaj molim te ovdje dok ne završim telefonski razgovor."
            },
            {
              "text": "Wir arbeiten weiter, bis die ganze Aufgabe erledigt ist.",
              "hr": "Nastavljamo raditi dok cijeli zadatak ne bude obavljen."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m21-1",
          "type": "multiple_choice",
          "question": "Koji veznik koristiš kad su subjekti RAZLIČITI ('Govorim polako kako bi me razumio')?",
          "options": [
            "um ... zu",
            "damit",
            "obwohl",
            "bevor"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m21-2",
          "type": "multiple_choice",
          "question": "Što znači 'obwohl'?",
          "options": [
            "Zato što",
            "Iako / Premda",
            "Čim",
            "Prije nego što"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m21-3",
          "type": "listening",
          "audioText": "Ruf mich an, sobald du zu Hause bist",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Nazovi me prije nego što odeš",
            "Nazovi me čim stigneš kući",
            "Čekam te dok vlak ne dođe",
            "Dok kuham, slušam glazbu"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m21-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Idemo u šetnju iako pada kiša'",
          "blocks": [
            "Wir",
            "gehen",
            "spazieren,",
            "obwohl",
            "es",
            "regnet"
          ],
          "correctOrder": [
            "Wir",
            "gehen",
            "spazieren,",
            "obwohl",
            "es",
            "regnet"
          ]
        },
        {
          "id": "q-de-m21-5",
          "type": "multiple_choice",
          "question": "Kako se točno kaže 'Čekam ovdje dok vlak ne dođe'?",
          "options": [
            "Ich warte hier, bis der Zug nicht kommt.",
            "Ich warte hier, bis der Zug kommt.",
            "Ich warte hier, solange der Zug kommt.",
            "Ich warte hier, obwohl der Zug kommt."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m21-6",
          "type": "multiple_choice",
          "question": "Koji veznik označava trajanje ('Dok god sja sunce...')?",
          "options": [
            "sobald",
            "solange",
            "falls",
            "bevor"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m21-7",
          "type": "listening",
          "audioText": "Ich spreche langsam, damit du mich verstehst",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Govorim polako kako bi me razumio",
            "Prije nego što odem u krevet, čitam",
            "Otkako živim u Münchenu, vozim bicikl",
            "U slučaju da sutra pada kiša, ostajemo unutra"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m21-8",
          "type": "listening",
          "audioText": "Während ich koche, höre ich Musik",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Nakon što sam jeo, idem u šetnju",
            "Dok kuham, slušam glazbu",
            "Čekam ovdje dok vlak ne dođe",
            "Ostajemo vani dok god sja sunce"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m21-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Čekam ovdje dok vlak ne dođe'",
          "blocks": [
            "Ich",
            "warte",
            "hier,",
            "bis",
            "der",
            "Zug",
            "kommt"
          ],
          "correctOrder": [
            "Ich",
            "warte",
            "hier,",
            "bis",
            "der",
            "Zug",
            "kommt"
          ]
        },
        {
          "id": "q-de-m21-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'U slučaju da sutra pada kiša, ostajemo unutra'",
          "blocks": [
            "Falls",
            "es",
            "morgen",
            "regnet,",
            "bleiben",
            "wir",
            "drinnen"
          ],
          "correctOrder": [
            "Falls",
            "es",
            "morgen",
            "regnet,",
            "bleiben",
            "wir",
            "drinnen"
          ]
        }
      ]
    },
    {
      "id": "de-b1-m22",
      "code": "DE_M22",
      "order": 22,
      "title": "Plusquamperfekt (Pretprošlo vrijeme)",
      "description": "Izražavanje radnje koja se dogodila PRIJE neke druge prošle radnje (hatte/war + Partizip II).",
      "introHr": "Plusquamperfekt je 'prošlost prije prošlosti'. Tvori se potpuno isto kao Perfekt, samo što umjesto 'habe/bin' koristiš Präteritum: 'hatte' ili 'war' + Partizip II na kraju. Najčešće se koristi uz veznik 'nachdem' ili 'bevor'.",
      "items": [
        {
          "id": "de-m22-1",
          "german": "hatte + Partizip II",
          "meta": "Plusquamperfekt s haben",
          "pronunciationHr": "hate",
          "translationHr": "Bio sam (napravio / jeo / završio)",
          "exampleGerman": "Ich hatte das Buch schon gelesen.",
          "exampleHr": "Već sam (bio) pročitao tu knjigu.",
          "note": "hatte, hattest, hatte, hatten, hattet, hatten.",
          "examples": [
            {
              "text": "Ich hatte das Buch schon gelesen.",
              "hr": "Već sam (bio) pročitao tu knjigu."
            },
            {
              "text": "Bevor ich nach Deutschland zog, hatte ich schon zwei Jahre Deutsch gelernt.",
              "hr": "Prije nego što sam se preselio u Njemačku, već sam dvije godine učio njemački."
            },
            {
              "text": "Sie war erleichtert, weil sie alle Rechnungen bezahlt hatte.",
              "hr": "Osjetila je olakšanje jer je platila sve račune."
            }
          ]
        },
        {
          "id": "de-m22-2",
          "german": "war + Partizip II",
          "meta": "Plusquamperfekt sa sein (kretanje/stanje)",
          "pronunciationHr": "var",
          "translationHr": "Bio sam (otišao / stigao / ustao)",
          "exampleGerman": "Als ich ankam, war der Zug schon abgefahren.",
          "exampleHr": "Kad sam stigao, vlak je već bio otišao.",
          "note": "war, warst, war, waren, wart, waren.",
          "examples": [
            {
              "text": "Als ich ankam, war der Zug schon abgefahren.",
              "hr": "Kad sam stigao, vlak je već bio otišao."
            },
            {
              "text": "Als wir im Restaurant ankamen, waren unsere Freunde schon gegangen.",
              "hr": "Kad smo stigli u restoran, naši prijatelji su već bili otišli."
            },
            {
              "text": "Nachdem ich früh aufgestanden war, ging ich direkt laufen.",
              "hr": "Nakon što sam rano ustao, otišao sam odmah trčati."
            }
          ]
        },
        {
          "id": "de-m22-3",
          "german": "nachdem + Plusquamperfekt → Präteritum / Perfekt",
          "meta": "Glavno B1 pravilo s nachdem",
          "pronunciationHr": "nahdem",
          "translationHr": "Nakon što sam..., učinio sam...",
          "exampleGerman": "Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.",
          "exampleHr": "Nakon što sam doručkovao, otišao sam na posao.",
          "note": "Prvo se dogodilo doručkovanje (Plusquamperfekt), pa odlazak na posao (Präteritum).",
          "examples": [
            {
              "text": "Nachdem ich gefrühstückt hatte, ging ich zur Arbeit.",
              "hr": "Nakon što sam doručkovao, otišao sam na posao."
            },
            {
              "text": "Nachdem wir das Museum besucht hatten, tranken wir einen Kaffee.",
              "hr": "Nakon što smo posjetili muzej, popili smo kavu."
            },
            {
              "text": "Nachdem sie ihre Bewerbung geschickt hatte, bekam sie schnell eine Einladung.",
              "hr": "Nakon što je poslala prijavu, brzo je dobila poziv."
            }
          ]
        },
        {
          "id": "de-m22-4",
          "german": "bevor + Präteritum ← Plusquamperfekt",
          "meta": "Obrnuti redoslijed s bevor",
          "pronunciationHr": "befor",
          "translationHr": "Prije nego što sam..., već sam bio...",
          "exampleGerman": "Ich hatte alles vorbereitet, bevor die Gäste kamen.",
          "exampleHr": "Sve sam bio pripremio prije nego što su gosti došli.",
          "note": "Priprema je bila PRVA (hatte vorbereitet), gosti su došli poslije (kamen).",
          "examples": [
            {
              "text": "Ich hatte alles vorbereitet, bevor die Gäste kamen.",
              "hr": "Sve sam bio pripremio prije nego što su gosti došli."
            },
            {
              "text": "Ich hatte das Fenster geschlossen, bevor das Gewitter begann.",
              "hr": "Zatvorio sam prozor prije nego što je oluja počela."
            },
            {
              "text": "Er hatte den Bericht fertiggestellt, bevor der Chef ins Büro kam.",
              "hr": "Dovršio je izvješće prije nego što je šef ušao u ured."
            }
          ]
        },
        {
          "id": "de-m22-5",
          "german": "vorher / danach",
          "meta": "Vremenski prilozi",
          "pronunciationHr": "forher / danah",
          "translationHr": "Prije toga / Nakon toga",
          "exampleGerman": "Ich war sehr müde, denn vorher hatte ich zehn Stunden gearbeitet.",
          "exampleHr": "Bio sam jako umoran jer sam prije toga radio deset sati.",
          "note": "Odlična alternativa za duge zavisne rečenice.",
          "examples": [
            {
              "text": "Ich war sehr müde, denn vorher hatte ich zehn Stunden gearbeitet.",
              "hr": "Bio sam jako umoran jer sam prije toga radio deset sati."
            },
            {
              "text": "Wir aßen zuerst zu Mittag und danach machten wir einen Spaziergang.",
              "hr": "Prvo smo ručali, a nakon toga smo otišli u šetnju."
            },
            {
              "text": "Vorher hatte ich noch nie eine so große Stadt gesehen.",
              "hr": "Prije toga još nikada nisam vidio tako velik grad."
            }
          ]
        },
        {
          "id": "de-m22-6",
          "german": "bemerken / feststellen",
          "meta": "Glagoli za prepričavanje",
          "pronunciationHr": "bemerken / festštelen",
          "translationHr": "Primijetiti / Utvrditi",
          "exampleGerman": "Ich bemerkte, dass ich meinen Schlüssel vergessen hatte.",
          "exampleHr": "Primijetio sam da sam zaboravio ključ.",
          "note": "Prvo si zaboravio ključ (vergessen hatte), onda si to primijetio (bemerkte).",
          "examples": [
            {
              "text": "Ich bemerkte, dass ich meinen Schlüssel vergessen hatte.",
              "hr": "Primijetio sam da sam zaboravio ključ."
            },
            {
              "text": "Am Flughafen stellte ich fest, dass mein Flug Verspätung hatte.",
              "hr": "Na aerodromu sam utvrdio da moj let kasni."
            },
            {
              "text": "Erst zu Hause bemerkte sie, dass sie ihre Brille im Büro gelassen hatte.",
              "hr": "Tek kod kuće primijetila je da je ostavila naočale u uredu."
            }
          ]
        },
        {
          "id": "de-m22-7",
          "german": "verpassen / erreichen",
          "meta": "Putovanje",
          "pronunciationHr": "ferpasen / erajhen",
          "translationHr": "Propustiti (vlak/let) / Stići na",
          "exampleGerman": "Er kam zu spät, weil er den Bus verpasst hatte.",
          "exampleHr": "Zakasnio je jer je propustio autobus.",
          "note": "den Bus verpassen = propustiti autobus.",
          "examples": [
            {
              "text": "Er kam zu spät, weil er den Bus verpasst hatte.",
              "hr": "Zakasnio je jer je propustio autobus."
            },
            {
              "text": "Zum Glück haben wir den letzten Anschlusszug noch erreicht.",
              "hr": "Na sreću još smo stigli na zadnji povezani vlak."
            },
            {
              "text": "Weil sie den Bus verpasst hatte, musste sie ein Taxi nehmen.",
              "hr": "Jer je propustila autobus, morala je uzeti taksi."
            }
          ]
        },
        {
          "id": "de-m22-8",
          "german": "ausgehen / einschlafen (war eingeschlafen)",
          "meta": "Odvojivi glagoli sa sein",
          "pronunciationHr": "ausgeen / ajnšlafen",
          "translationHr": "Izaći / Zaspati",
          "exampleGerman": "Als der Film endete, war er schon eingeschlafen.",
          "exampleHr": "Kad je film završio, on je već bio zaspao.",
          "note": "einschlafen = promjena stanja → koristi 'sein' (war eingeschlafen).",
          "examples": [
            {
              "text": "Als der Film endete, war er schon eingeschlafen.",
              "hr": "Kad je film završio, on je već bio zaspao."
            },
            {
              "text": "Am Samstag sind wir mit Kollegen schön ausgegangen.",
              "hr": "U subotu smo lijepo izašli s kolegama."
            },
            {
              "text": "Die Kinder waren schon längst eingeschlafen, als wir nach Hause kamen.",
              "hr": "Djeca su već odavno bila zaspala kad smo došli kući."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m22-1",
          "type": "multiple_choice",
          "question": "Kako se tvori Plusquamperfekt?",
          "options": [
            "habe / bin + Partizip II",
            "hatte / war + Partizip II",
            "würde + Partizip II",
            "werde + Partizip II"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m22-2",
          "type": "multiple_choice",
          "question": "Dopuni: 'Als ich ankam, ___ der Zug schon abgefahren.'",
          "options": [
            "hatte",
            "war",
            "ist",
            "wurde"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m22-3",
          "type": "listening",
          "audioText": "Nachdem ich gefrühstückt hatte, ging ich zur Arbeit",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Prije nego što sam doručkovao, otišao sam na posao",
            "Nakon što sam doručkovao, otišao sam na posao",
            "Dok sam doručkovao, zvao me šef",
            "Zaboravio sam doručkovati prije posla"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m22-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Zakasnio je jer je propustio autobus'",
          "blocks": [
            "Er",
            "kam",
            "zu",
            "spät,",
            "weil",
            "er",
            "den",
            "Bus",
            "verpasst",
            "hatte"
          ],
          "correctOrder": [
            "Er",
            "kam",
            "zu",
            "spät,",
            "weil",
            "er",
            "den",
            "Bus",
            "verpasst",
            "hatte"
          ]
        },
        {
          "id": "q-de-m22-5",
          "type": "multiple_choice",
          "question": "Koja se radnja dogodila PRVA u rečenici: 'Ich bemerkte, dass ich meinen Schlüssel vergessen hatte'?",
          "options": [
            "Primijetio sam (bemerkte)",
            "Zaboravio sam ključ (vergessen hatte)",
            "Obje istovremeno",
            "Nijedna još nije završila"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m22-6",
          "type": "multiple_choice",
          "question": "Koji pomoćni glagol u Plusquamperfektu ide uz 'einschlafen' (zaspati – promjena stanja)?",
          "options": [
            "hatte eingeschlafen",
            "war eingeschlafen",
            "ist eingeschlafen",
            "wurde eingeschlafen"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m22-7",
          "type": "listening",
          "audioText": "Ich hatte alles vorbereitet, bevor die Gäste kamen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Sve sam bio pripremio prije nego što su gosti došli",
            "Kad sam stigao, vlak je već bio otišao",
            "Primijetio sam da sam zaboravio ključ",
            "Već sam bio pročitao tu knjigu"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m22-8",
          "type": "listening",
          "audioText": "Als der Film endete, war er schon eingeschlafen",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Kad je film počeo, on je stigao",
            "Kad je film završio, on je već bio zaspao",
            "Bio sam umoran jer sam dugo radio",
            "Na sreću smo stigli na zadnji vlak"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m22-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Već sam bio pročitao tu knjigu'",
          "blocks": [
            "Ich",
            "hatte",
            "das",
            "Buch",
            "schon",
            "gelesen"
          ],
          "correctOrder": [
            "Ich",
            "hatte",
            "das",
            "Buch",
            "schon",
            "gelesen"
          ]
        },
        {
          "id": "q-de-m22-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Kad sam stigao, vlak je već bio otišao'",
          "blocks": [
            "Als",
            "ich",
            "ankam,",
            "war",
            "der",
            "Zug",
            "schon",
            "abgefahren"
          ],
          "correctOrder": [
            "Als",
            "ich",
            "ankam,",
            "war",
            "der",
            "Zug",
            "schon",
            "abgefahren"
          ]
        }
      ]
    },
    {
      "id": "de-b1-m23",
      "code": "DE_M23",
      "order": 23,
      "title": "Konjunktiv II u prošlosti i irealne želje",
      "description": "Izražavanje žaljenja i hipotetskih situacija u prošlosti (hätte gemacht, wäre gegangen).",
      "introHr": "Kad želiš reći 'Da sam barem...', 'Bio bih napravio...' ili 'Trebao sam...', koristiš Konjunktiv II u prošlosti: 'hätte' ili 'wäre' + Partizip II na kraju rečenice.",
      "items": [
        {
          "id": "de-m23-1",
          "german": "hätte + Partizip II",
          "meta": "Konjunktiv II prošlost (s haben)",
          "pronunciationHr": "hete",
          "translationHr": "Bio bih (napravio / rekao / kupio)",
          "exampleGerman": "Ich hätte das anders gemacht.",
          "exampleHr": "Ja bih to napravio drugačije.",
          "note": "hätte, hättest, hätte, hätten, hättet, hätten.",
          "examples": [
            {
              "text": "Ich hätte das anders gemacht.",
              "hr": "Ja bih to napravio drugačije."
            },
            {
              "text": "Ohne deine Hilfe hätte ich das niemals geschafft.",
              "hr": "Bez tvoje pomoći to nikada ne bih uspio."
            },
            {
              "text": "Was hättest du in dieser Situation gesagt?",
              "hr": "Što bi ti rekao u ovoj situaciji?"
            }
          ]
        },
        {
          "id": "de-m23-2",
          "german": "wäre + Partizip II",
          "meta": "Konjunktiv II prošlost (sa sein)",
          "pronunciationHr": "vere",
          "translationHr": "Bio bih (otišao / došao / ostao)",
          "exampleGerman": "Ich wäre gern länger geblieben.",
          "exampleHr": "Rado bih ostao duže.",
          "note": "wäre, wärst, wäre, wären, wärt, wären.",
          "examples": [
            {
              "text": "Ich wäre gern länger geblieben.",
              "hr": "Rado bih ostao duže."
            },
            {
              "text": "Wir wären gern schon am Freitag abgereist, aber es gab keinen Flug.",
              "hr": "Rado bismo otputovali već u petak, ali nije bilo leta."
            },
            {
              "text": "Ohne den Stau wären wir ganz pünktlich angekommen.",
              "hr": "Bez gužve bismo stigli potpuno na vrijeme."
            }
          ]
        },
        {
          "id": "de-m23-3",
          "german": "Wenn ich ... hätte, wäre ich ...",
          "meta": "Irealni uvjet u prošlosti",
          "pronunciationHr": "ven ih ... hete, vere ih",
          "translationHr": "Da sam..., bio bih...",
          "exampleGerman": "Wenn ich Zeit gehabt hätte, wäre ich mitgekommen.",
          "exampleHr": "Da sam imao vremena, pošao bih s vama.",
          "note": "U zavisnoj rečenici (wenn) 'hätte/wäre' ide na sam kraj iza Partizipa II.",
          "examples": [
            {
              "text": "Wenn ich Zeit gehabt hätte, wäre ich mitgekommen.",
              "hr": "Da sam imao vremena, pošao bih s vama."
            },
            {
              "text": "Wenn wir früher gebucht hätten, wären die Tickets viel günstiger gewesen.",
              "hr": "Da smo ranije rezervirali, karte bi bile puno povoljnije."
            },
            {
              "text": "Wenn er besser aufgepasst hätte, wäre der Fehler nicht passiert.",
              "hr": "Da je bolje pazio, greška se ne bi dogodila."
            }
          ]
        },
        {
          "id": "de-m23-4",
          "german": "Wenn ich doch nur ... hätte/wäre!",
          "meta": "Izražavanje žaljenja (Da sam barem!)",
          "pronunciationHr": "ven ih doh nur",
          "translationHr": "Da sam barem...!",
          "exampleGerman": "Wenn ich doch nur früher aufgestanden wäre!",
          "exampleHr": "Da sam barem ranije ustao!",
          "note": "Riječ 'doch nur' ili 'bloß' pojačava osjećaj žaljenja.",
          "examples": [
            {
              "text": "Wenn ich doch nur früher aufgestanden wäre!",
              "hr": "Da sam barem ranije ustao!"
            },
            {
              "text": "Wenn ich doch nur meinen Regenschirm mitgenommen hätte!",
              "hr": "Da sam barem ponio svoj kišobran!"
            },
            {
              "text": "Wenn wir bloß nicht so lange gewartet hätten!",
              "hr": "Da barem nismo toliko dugo čekali!"
            }
          ]
        },
        {
          "id": "de-m23-5",
          "german": "beinahe / fast + hätte/wäre",
          "meta": "Zamalo",
          "pronunciationHr": "bajnae / fast",
          "translationHr": "Zamalo sam...",
          "exampleGerman": "Ich hätte beinahe meinen Pass vergessen!",
          "exampleHr": "Zamalo sam zaboravio putovnicu!",
          "note": "U njemačkom za 'zamalo' gotovo uvijek ide Konjunktiv II prošlosti.",
          "examples": [
            {
              "text": "Ich hätte beinahe meinen Pass vergessen!",
              "hr": "Zamalo sam zaboravio putovnicu!"
            },
            {
              "text": "Ich wäre heute Morgen fast zu spät zum Meeting gekommen.",
              "hr": "Jutros sam zamalo zakasnio na sastanak."
            },
            {
              "text": "Sie hätte beinahe die falsche Bahn genommen.",
              "hr": "Ona je zamalo ušla u krivi vlak."
            }
          ]
        },
        {
          "id": "de-m23-6",
          "german": "An deiner Stelle würde ich...",
          "meta": "Davanje savjeta (Na tvom mjestu)",
          "pronunciationHr": "an dajner štele vürde ih",
          "translationHr": "Na tvom mjestu ja bih...",
          "exampleGerman": "An deiner Stelle würde ich sofort zum Arzt gehen.",
          "exampleHr": "Na tvom mjestu bih odmah otišao liječniku.",
          "note": "Vrlo česta i korisna fraza na B1 ispitu i u govoru.",
          "examples": [
            {
              "text": "An deiner Stelle würde ich sofort zum Arzt gehen.",
              "hr": "Na tvom mjestu bih odmah otišao liječniku."
            },
            {
              "text": "An deiner Stelle würde ich das Angebot sofort annehmen.",
              "hr": "Na tvom mjestu odmah bih prihvatio ponudu."
            },
            {
              "text": "An Ihrer Stelle würde ich noch einmal beim Kundenservice nachfragen.",
              "hr": "Na vašem mjestu još bih jednom pitao službu za korisnike."
            }
          ]
        },
        {
          "id": "de-m23-7",
          "german": "hätte + Infinitiv + sollen / können",
          "meta": "Trebao sam / Mogao sam (ali nisam)",
          "pronunciationHr": "hete ... zolen / könen",
          "translationHr": "Trebao sam / Mogao sam",
          "exampleGerman": "Du hättest mich anrufen können!",
          "exampleHr": "Mogao si me nazvati!",
          "note": "Du hättest früher kommen sollen = Trebao si doći ranije.",
          "examples": [
            {
              "text": "Du hättest mich anrufen können!",
              "hr": "Mogao si me nazvati!"
            },
            {
              "text": "Wir hätten das Hotel schon letzten Monat reservieren sollen.",
              "hr": "Trebali smo rezervirati hotel još prošli mjesec."
            },
            {
              "text": "Ich hätte die Aufgabe eigentlich schon gestern erledigen müssen.",
              "hr": "Zapravo sam trebao završiti zadatak već jučer."
            }
          ]
        },
        {
          "id": "de-m23-8",
          "german": "als ob (glagol na kraju)",
          "meta": "Kao da",
          "pronunciationHr": "als op",
          "translationHr": "Kao da",
          "exampleGerman": "Er tut so, als ob er alles wüsste.",
          "exampleHr": "Ponaša se kao da sve zna.",
          "note": "wüsste = Konjunktiv II od wissen.",
          "examples": [
            {
              "text": "Er tut so, als ob er alles wüsste.",
              "hr": "Ponaša se kao da sve zna."
            },
            {
              "text": "Es sieht so aus, als ob es gleich stark regnen würde.",
              "hr": "Izgleda kao da će uskoro jako padati kiša."
            },
            {
              "text": "Sie lächelte, als ob überhaupt nichts passiert wäre.",
              "hr": "Smiješila se kao da se uopće ništa nije dogodilo."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m23-1",
          "type": "multiple_choice",
          "question": "Kako kažeš 'Rado bih ostao duže'?",
          "options": [
            "Ich hätte gern länger geblieben.",
            "Ich wäre gern länger geblieben.",
            "Ich würde gern länger geblieben.",
            "Ich war gern länger geblieben."
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m23-2",
          "type": "multiple_choice",
          "question": "Što znači 'Ich hätte beinahe meinen Pass vergessen'?",
          "options": [
            "Zaboravio sam putovnicu",
            "Zamalo sam zaboravio putovnicu",
            "Uvijek zaboravljam putovnicu",
            "Ne smijem zaboraviti putovnicu"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m23-3",
          "type": "listening",
          "audioText": "An deiner Stelle würde ich sofort zum Arzt gehen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Ja bih to napravio drugačije",
            "Da sam barem ranije ustao",
            "Na tvom mjestu bih odmah otišao liječniku",
            "Mogao si me nazvati"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m23-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Ja bih to napravio drugačije'",
          "blocks": [
            "Ich",
            "hätte",
            "das",
            "anders",
            "gemacht"
          ],
          "correctOrder": [
            "Ich",
            "hätte",
            "das",
            "anders",
            "gemacht"
          ]
        },
        {
          "id": "q-de-m23-5",
          "type": "multiple_choice",
          "question": "Što znači 'Du hättest mich anrufen können!'?",
          "options": [
            "Možeš me nazvati!",
            "Mogao si me nazvati!",
            "Moraš me nazvati!",
            "Nazvat ćeš me!"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m23-6",
          "type": "multiple_choice",
          "question": "Koji veznik znači 'kao da' (npr. 'Ponaša se kao da sve zna')?",
          "options": [
            "obwohl",
            "als ob",
            "damit",
            "falls"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m23-7",
          "type": "listening",
          "audioText": "Wenn ich Zeit gehabt hätte, wäre ich mitgekommen",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Da sam imao vremena, pošao bih s vama",
            "Zamalo sam zaboravio putovnicu",
            "Da sam barem ranije ustao",
            "Ponaša se kao da sve zna"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m23-8",
          "type": "listening",
          "audioText": "Wenn ich doch nur früher aufgestanden wäre",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Rado bih ostao duže",
            "Da sam barem ranije ustao!",
            "Bez tvoje pomoći ne bih uspio",
            "Trebali smo ranije rezervirati hotel"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m23-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Rado bih ostao duže'",
          "blocks": [
            "Ich",
            "wäre",
            "gern",
            "länger",
            "geblieben"
          ],
          "correctOrder": [
            "Ich",
            "wäre",
            "gern",
            "länger",
            "geblieben"
          ]
        },
        {
          "id": "q-de-m23-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Zamalo sam zaboravio svoju putovnicu'",
          "blocks": [
            "Ich",
            "hätte",
            "beinahe",
            "meinen",
            "Pass",
            "vergessen"
          ],
          "correctOrder": [
            "Ich",
            "hätte",
            "beinahe",
            "meinen",
            "Pass",
            "vergessen"
          ]
        }
      ]
    },
    {
      "id": "de-b1-m24",
      "code": "DE_M24",
      "order": 24,
      "title": "Dvodijelni veznici (Zweiteilige Konnektoren)",
      "description": "Povezivanje ideja na višoj razini: entweder...oder, weder...noch, sowohl...als auch, je...desto.",
      "introHr": "Dvodijelni veznici (Konnektoren) daju tvom njemačkom prirodan B1/B2 stil. Sastoje se od dva dijela koji uvijek idu u paru (npr. ili...ili, ni...ni, ne samo...nego i, što...to).",
      "items": [
        {
          "id": "de-m24-1",
          "german": "entweder ... oder",
          "meta": "Izbor (ili ... ili)",
          "pronunciationHr": "entveder ... oder",
          "translationHr": "Ili ... ili",
          "exampleGerman": "Am Wochenende fahren wir entweder ans Meer oder in die Berge.",
          "exampleHr": "Za vikend idemo ili na more ili u planine.",
          "note": "Ako 'entweder' stoji na samom početku rečenice, odmah iza njega može ići glagol ili subjekt.",
          "examples": [
            {
              "text": "Am Wochenende fahren wir entweder ans Meer oder in die Berge.",
              "hr": "Za vikend idemo ili na more ili u planine."
            },
            {
              "text": "Wir treffen uns entweder am Donnerstag oder am Freitag.",
              "hr": "Nalazimo se ili u četvrtak ili u petak."
            },
            {
              "text": "Entweder nehmen wir die U-Bahn oder wir gehen zu Fuß.",
              "hr": "Ili idemo metroom ili idemo pješice."
            }
          ]
        },
        {
          "id": "de-m24-2",
          "german": "weder ... noch",
          "meta": "Dvostruka negacija (ni ... ni)",
          "pronunciationHr": "veder ... noh",
          "translationHr": "Ni ... ni",
          "exampleGerman": "Ich trinke weder Kaffee noch Alkohol.",
          "exampleHr": "Ne pijem ni kavu ni alkohol.",
          "note": "PAZI: U njemačkom NEMA dodatnog 'nicht/kein' uz weder...noch!",
          "examples": [
            {
              "text": "Ich trinke weder Kaffee noch Alkohol.",
              "hr": "Ne pijem ni kavu ni alkohol."
            },
            {
              "text": "Heute habe ich weder Zeit noch Energie zum Kochen.",
              "hr": "Danas nemam ni vremena ni energije za kuhanje."
            },
            {
              "text": "Die Wohnung hat weder einen Balkon noch einen Aufzug.",
              "hr": "Stan nema ni balkon ni lift."
            }
          ]
        },
        {
          "id": "de-m24-3",
          "german": "sowohl ... als auch",
          "meta": "Zbrajanje (i ... i / kako ... tako i)",
          "pronunciationHr": "zovol ... als auh",
          "translationHr": "I ... i (kako ... tako i)",
          "exampleGerman": "Sie spricht sowohl Deutsch als auch Koreanisch.",
          "exampleHr": "Ona govori i njemački i korejski.",
          "note": "Puno elegantnije od običnog 'und'.",
          "examples": [
            {
              "text": "Sie spricht sowohl Deutsch als auch Koreanisch.",
              "hr": "Ona govori i njemački i korejski."
            },
            {
              "text": "Der Kurs ist sowohl für Anfänger als auch für Fortgeschrittene geeignet.",
              "hr": "Tečaj je prikladan i za početnike i za napredne."
            },
            {
              "text": "Er arbeitet sowohl im Büro als auch regelmäßig im Homeoffice.",
              "hr": "On radi i u uredu i redovito od kuće."
            }
          ]
        },
        {
          "id": "de-m24-4",
          "german": "nicht nur ..., sondern auch",
          "meta": "Naglašavanje (ne samo ..., nego i)",
          "pronunciationHr": "niht nur ... zondern auh",
          "translationHr": "Ne samo ..., nego i",
          "exampleGerman": "Die Stadt ist nicht nur schön, sondern auch sehr sicher.",
          "exampleHr": "Grad nije samo lijep, nego je i jako siguran.",
          "note": "Ispred 'sondern' uvijek ide zarez.",
          "examples": [
            {
              "text": "Die Stadt ist nicht nur schön, sondern auch sehr sicher.",
              "hr": "Grad nije samo lijep, nego je i jako siguran."
            },
            {
              "text": "Sie spricht nicht nur gut Deutsch, sondern versteht auch viel Japanisch.",
              "hr": "Ona ne samo da dobro govori njemački, nego razumije i puno japanskog."
            },
            {
              "text": "Das Restaurant bietet nicht nur Fleisch, sondern auch viele vegane Gerichte.",
              "hr": "Restoran ne nudi samo meso, nego i mnoga veganska jela."
            }
          ]
        },
        {
          "id": "de-m24-5",
          "german": "zwar ..., aber",
          "meta": "Ograničenje (doduše ..., ali)",
          "pronunciationHr": "cvar ... aber",
          "translationHr": "Doduše / Istina ..., ali",
          "exampleGerman": "Das Hotel ist zwar teuer, aber sehr komfortabel.",
          "exampleHr": "Hotel je doduše skup, ali je jako udoban.",
          "note": "Savršeno za argumentiranje (prednosti i mane).",
          "examples": [
            {
              "text": "Das Hotel ist zwar teuer, aber sehr komfortabel.",
              "hr": "Hotel je doduše skup, ali je jako udoban."
            },
            {
              "text": "Der Weg zur Arbeit ist zwar lang, aber die Zugverbindung ist super.",
              "hr": "Put na posao je doduše dug, ali je željeznička veza super."
            },
            {
              "text": "Ich bin zwar müde, aber ich möchte das Kapitel noch fertig lesen.",
              "hr": "Doduše umoran sam, ali želim još pročitati poglavlje do kraja."
            }
          ]
        },
        {
          "id": "de-m24-6",
          "german": "je + Komparativ ..., desto + Komparativ",
          "meta": "Razmjer (što ... to ...)",
          "pronunciationHr": "je ... desto",
          "translationHr": "Što (više/brže)..., to (bolje/teže)...",
          "exampleGerman": "Je mehr ich übe, desto besser spreche ich Deutsch.",
          "exampleHr": "Što više vježbam, to bolje govorim njemački.",
          "note": "U 'je'-rečenici glagol ide na KRAJ; u 'desto'-rečenici glagol ide odmah iza komparativa!",
          "examples": [
            {
              "text": "Je mehr ich übe, desto besser spreche ich Deutsch.",
              "hr": "Što više vježbam, to bolje govorim njemački."
            },
            {
              "text": "Je früher wir losfahren, desto weniger Verkehr gibt es.",
              "hr": "Što ranije krenemo, to će biti manje prometa."
            },
            {
              "text": "Je genauer man plant, desto entspannter verläuft die Reise.",
              "hr": "Što preciznije planiraš, to opuštenije teče putovanje."
            }
          ]
        },
        {
          "id": "de-m24-7",
          "german": "einerseits ..., andererseits",
          "meta": "Usporedba (s jedne strane ..., s druge strane)",
          "pronunciationHr": "ajnerzajts ... anderzajts",
          "translationHr": "S jedne strane ..., s druge strane",
          "exampleGerman": "Einerseits möchte ich reisen, andererseits muss ich sparen.",
          "exampleHr": "S jedne strane želim putovati, s druge strane moram štedjeti.",
          "note": "Iza oba izraza odmah slijedi glagol.",
          "examples": [
            {
              "text": "Einerseits möchte ich reisen, andererseits muss ich sparen.",
              "hr": "S jedne strane želim putovati, s druge strane moram štedjeti."
            },
            {
              "text": "Einerseits ist Homeoffice sehr bequem, andererseits fehlen mir die Kollegen.",
              "hr": "S jedne strane rad od kuće je jako ugodan, s druge strane nedostaju mi kolege."
            },
            {
              "text": "Einerseits möchte ich in einer Großstadt leben, andererseits mag ich die Natur.",
              "hr": "S jedne strane želim živjeti u velikom gradu, s druge strane volim prirodu."
            }
          ]
        },
        {
          "id": "de-m24-8",
          "german": "einmal ... / erstens ..., zweitens ...",
          "meta": "Strukturiranje argumenata",
          "pronunciationHr": "erstens ... cvajtens",
          "translationHr": "Kao prvo ..., kao drugo ...",
          "exampleGerman": "Erstens habe ich keine Zeit, zweitens ist es zu weit.",
          "exampleHr": "Kao prvo nemam vremena, kao drugo predaleko je.",
          "note": "drittens = kao treće; außerdem = osim toga.",
          "examples": [
            {
              "text": "Erstens habe ich keine Zeit, zweitens ist es zu weit.",
              "hr": "Kao prvo nemam vremena, kao drugo predaleko je."
            },
            {
              "text": "Erstens ist das Ticket günstiger, zweitens sind wir mit dem Zug schneller.",
              "hr": "Kao prvo karta je povoljnija, kao drugo vlakom smo brži."
            },
            {
              "text": "Erstens gefällt mir das Team, zweitens ist das Gehalt sehr fair.",
              "hr": "Kao prvo sviđa mi se tim, kao drugo plaća je jako poštena."
            }
          ]
        }
      ],
      "quiz": [
        {
          "id": "q-de-m24-1",
          "type": "multiple_choice",
          "question": "Koji par veznika znači 'ni ... ni'?",
          "options": [
            "entweder ... oder",
            "weder ... noch",
            "sowohl ... als auch",
            "zwar ... aber"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m24-2",
          "type": "multiple_choice",
          "question": "Dopuni: 'Je mehr ich übe, ___ besser spreche ich.'",
          "options": [
            "als",
            "desto",
            "noch",
            "sondern"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m24-3",
          "type": "listening",
          "audioText": "Das Hotel ist zwar teuer, aber sehr komfortabel",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Hotel je i skup i neudoban",
            "Hotel nije ni skup ni udoban",
            "Hotel je doduše skup, ali je jako udoban",
            "Što je hotel skuplji, to je udobniji"
          ],
          "correctIndex": 2
        },
        {
          "id": "q-de-m24-4",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Ne pijem ni kavu ni alkohol'",
          "blocks": [
            "Ich",
            "trinke",
            "weder",
            "Kaffee",
            "noch",
            "Alkohol"
          ],
          "correctOrder": [
            "Ich",
            "trinke",
            "weder",
            "Kaffee",
            "noch",
            "Alkohol"
          ]
        },
        {
          "id": "q-de-m24-5",
          "type": "multiple_choice",
          "question": "Što znači 'sowohl ... als auch'?",
          "options": [
            "Ili ... ili",
            "I ... i (kako ... tako i)",
            "Doduše ..., ali",
            "S jedne strane ..., s druge strane"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m24-6",
          "type": "multiple_choice",
          "question": "Koji par veznika znači 's jedne strane ..., s druge strane'?",
          "options": [
            "entweder ... oder",
            "einerseits ... andererseits",
            "weder ... noch",
            "nicht nur ... sondern auch"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m24-7",
          "type": "listening",
          "audioText": "Sie spricht sowohl Deutsch als auch Koreanisch",
          "question": "Poslušaj rečenicu i odaberi prijevod:",
          "options": [
            "Ona ne govori ni njemački ni korejski",
            "Ona govori i njemački i korejski",
            "Što više vježbam, to bolje govorim",
            "Grad nije samo lijep, nego je i siguran"
          ],
          "correctIndex": 1
        },
        {
          "id": "q-de-m24-8",
          "type": "listening",
          "audioText": "Je mehr ich übe, desto besser spreche ich Deutsch",
          "question": "Poslušaj rečenicu i odaberi značenje:",
          "options": [
            "Što više vježbam, to bolje govorim njemački",
            "S jedne strane želim putovati, s druge moram štedjeti",
            "Za vikend idemo ili na more ili u planine",
            "Kao prvo nemam vremena, kao drugo predaleko je"
          ],
          "correctIndex": 0
        },
        {
          "id": "q-de-m24-9",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'Grad nije samo lijep, nego i jako siguran'",
          "blocks": [
            "Die",
            "Stadt",
            "ist",
            "nicht",
            "nur",
            "schön,",
            "sondern",
            "auch",
            "sehr",
            "sicher"
          ],
          "correctOrder": [
            "Die",
            "Stadt",
            "ist",
            "nicht",
            "nur",
            "schön,",
            "sondern",
            "auch",
            "sehr",
            "sicher"
          ]
        },
        {
          "id": "q-de-m24-10",
          "type": "sentence_build",
          "question": "Složi rečenicu: 'S jedne strane želim putovati, s druge strane moram štedjeti'",
          "blocks": [
            "Einerseits",
            "möchte",
            "ich",
            "reisen,",
            "andererseits",
            "muss",
            "ich",
            "sparen"
          ],
          "correctOrder": [
            "Einerseits",
            "möchte",
            "ich",
            "reisen,",
            "andererseits",
            "muss",
            "ich",
            "sparen"
          ]
        }
      ]
    }
  ]
};
})(window);
