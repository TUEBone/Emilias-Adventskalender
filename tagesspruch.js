const dailySayings = [
  {
    "text": "Weihnachten ist die Zeit, in der Kekse offiziell als Frühstück gelten."
  },
  {
    "credit": "Theodor Storm",
    "text": "Von drauß’ vom Walde komm ich her;\nIch muss euch sagen, es weihnachtet sehr!\nAllüberall auf den Tannenspitzen\nSah ich goldene Lichtlein sitzen."
  },
  {
    "text": "Wie nennt man einen alten Schneemann? Pfütze."
  },
  {
    "credit": "Albert Einstein",
    "text": "„Fantasie ist wichtiger als Wissen.“"
  },
  {
    "image": "comic-05.jpg",
    "alt": "Weihnachtsmann und Wolf im Schnee"
  },
  {
    "text": "Was sagt der Nikolaus, wenn er gegen eine Tür läuft? Ho, ho, aua!"
  },
  {
    "text": "Nicht jeder Tag ist wunderbar, doch jeder Tag kann etwas Wunderbares enthalten."
  },
  {
    "text": "„Zieh dich warm an“, sagten alle. Jetzt kann ich meine Arme nur noch auf Schulterhöhe halten. Aber warm ist mir."
  },
  {
    "credit": "Joseph von Eichendorff",
    "text": "Markt und Straßen stehn verlassen,\nStill erleuchtet jedes Haus,\nSinnend geh ich durch die Gassen,\nAlles sieht so festlich aus."
  },
  {
    "text": "„Papa, ich wünsche mir zu Weihnachten ein Pony.“ „Na gut, dann gehen wir morgen zum Friseur.“"
  },
  {
    "credit": "Hedwig Haberkern",
    "text": "Schneeflöckchen, Weißröckchen,\nwann kommst du geschneit?\nDu wohnst in den Wolken,\ndein Weg ist so weit."
  },
  {
    "image": "comic-12.jpg",
    "alt": "Comic am geschmückten Weihnachtsbaum"
  },
  {
    "text": "Ich bin bereit für Weihnachten. Mein Zimmer leider noch nicht."
  },
  {
    "credit": "Anita Menger",
    "text": "Auf der Suche nach dem Chor\nschaut Petrus durch das Himmelstor.\nPlatsch! – Oh je, du glaubst es nicht:\nVoller Schnee ist sein Gesicht!\nDenn die Engel sind hier oben\nkeineswegs nur brav am Proben.\nHeut tobt eine Schneeballschlacht …\nHört ihr wie das Christkind lacht?"
  },
  {
    "text": "Wo macht der Weihnachtsmann Urlaub? Im Ho-Ho-Hotel."
  },
  {
    "text": "Im Dezember\nträgt das Rotkehlchen\nden Morgen\nauf seiner Brust.",
    "image": "rotkehlchen.jpg",
    "alt": "Aquarell eines Rotkehlchens mit roter Brust auf einem verschneiten Ast"
  },
  {
    "text": "Warum hat der Weihnachtsmann einen so dicken Bauch? Weil er bei jeder Familie eine Kleinigkeit isst."
  },
  {
    "credit": "Eduard Ebel",
    "text": "Leise rieselt der Schnee,\nStill und starr liegt der See,\nWeihnachtlich glänzet der Wald:\nFreue dich, Christkind kommt bald."
  },
  {
    "text": "Mein Adventskalender hat ein Problem: Er öffnet sich viel zu langsam."
  },
  {
    "image": "comic-20.jpg",
    "alt": "Weihnachtscomic mit der Schnecke"
  },
  {
    "text": "Ich wollte heute nur ein Plätzchen essen. Das hat ungefähr zehnmal funktioniert."
  },
  {
    "text": "Auch der kleinste Stern kann in der dunkelsten Nacht leuchten. Unterschätze niemals, was du bewirken kannst."
  },
  {
    "text": "„Du riechst auch nach Karotte.“",
    "image": "schneemaenner.jpg",
    "alt": "Zwei lachende Schneemänner mit Karottennasen"
  },
  {
    "text": "Am Abend leuchtet Haus für Haus.\nDie Sterne sehen näher aus.\nUnd irgendwo fällt leis und sacht\nein letzter Wunsch in diese Nacht."
  }
];

function showDailySaying(day) {
  const section = document.getElementById('daily-saying');
  const entry = dailySayings[day - 1];
  section.hidden = !entry;
  while (section.children.length > 1) section.lastElementChild.remove();
  if (!entry) return;
  if (entry.text) {
    const text = document.createElement('p');
    text.textContent = entry.text;
    section.append(text);
  }
  if (entry.credit) {
    const credit = document.createElement('cite');
    credit.textContent = entry.credit;
    section.append(credit);
  }
  if (entry.image) {
    const illustration = document.createElement('img');
    illustration.src = './tagesspruch-bilder/' + entry.image;
    illustration.alt = entry.alt;
    section.append(illustration);
  }
}

const bvbFacts = [
  {
    "title": "Dortmund spielte mal in Blau-Weiß.",
    "text": "Das erste BVB-Trikot war blau-weiß gestreift und hatte eine rote Schärpe. Erst 1913 wechselte der Verein zu Schwarz-Gelb.",
    "source": "https://www.bvb.de/de/de/aktuelles/news/news.html/News/Uebersicht/Von-Blau-Weiss-zu-Schwarz-Gelb.html"
  },
  {
    "title": "Der Name kam vom Bier.",
    "text": "Ein Emailleschild der Dortmunder Borussia-Brauerei im Gründungslokal soll die Gründer bei der Namenswahl inspiriert haben.",
    "source": "https://www.bvb.de/de/de/aktuelles/news/news.html/News/Uebersicht/Von-Blau-Weiss-zu-Schwarz-Gelb.html"
  },
  {
    "title": "Leichtathletik war der Türöffner.",
    "text": "Der Verband nahm zeitweise keine neuen Fußballvereine auf. Deshalb meldete der BVB zunächst eine Leichtathletikabteilung an. Sein erstes offizielles Fußballspiel gewann er 1911 mit 9:3 gegen den VfB Dortmund.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie/jahrzehnte/1909-die-gruenderjahre.html"
  },
  {
    "title": "Die erste Heimat sah aus wie eingeschneit.",
    "text": "Der damalige Platz hieß „Weiße Wiese“, weil weiße Pappelblüten im Sommer den Boden bedeckten.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Eine Schalke-Legende trainierte den BVB.",
    "text": "Ernst Kuzorra sprang zu Beginn der Saison 1935/36 für seinen Schwager Fritz Thelen ein und betreute Dortmund einige Wochen.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Neun Tore in einem Spiel.",
    "text": "Als August Lenz beim BVB als Ersatz einsprang, schoss er gegen Mengede neun der 14 Dortmunder Tore. Später wurde er der erste Nationalspieler des Vereins.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Zwei Meistertitel mit exakt derselben Elf.",
    "text": "Trainer Helmut Schneider schickte in den Meisterschaftsfinals 1956 und 1957 dieselben elf Dortmunder aufs Feld. Beide Male gewann der BVB.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Der letzte Meister vor der Bundesliga war der BVB.",
    "text": "Dortmund gewann 1963 das letzte Endspiel um die deutsche Meisterschaft vor Einführung der Bundesliga mit 3:1 gegen den 1. FC Köln.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Das erste Bundesliga-Tor verpassten die Kameras.",
    "text": "Timo Konietzka traf 1963 nach 58 Sekunden für den BVB gegen Werder Bremen. Vom Originaltreffer gibt es keine Filmaufnahme.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Ein 5:0 gegen Eusébios Benfica.",
    "text": "Im Dezember 1963 gewann der BVB im Europapokal mit 5:0 gegen Benfica Lissabon, für das Eusébio spielte.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Beim Europapokalsieg half ein Liverpooler mit.",
    "text": "Stan Libudas entscheidender Schuss im Endspiel 1966 prallte vom Pfosten an Liverpools Ron Yeats und von dort ins Tor.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Köln machte den Weg fürs Westfalenstadion frei.",
    "text": "Durch Kölns Verzicht als WM-Spielort stiegen Dortmunds Chancen auf die WM 1974. Das gab dem Stadionprojekt den entscheidenden Schub.",
    "source": "https://www.bvb.de/de/de/aktuelles/news/news.html/News/Uebersicht/Die-Eroeffnung-des-Stadions-und-dann-fiel-das-Licht-aus.html"
  },
  {
    "title": "Das erste Tor im Westfalenstadion schoss eine Frau.",
    "text": "Elisabeth Podschwadtke erzielte bei der Eröffnung 1974 den ersten Treffer, im Spiel zwischen dem TBV Mengede und dem VfB Waltrop.",
    "source": "https://www.bvb.de/de/de/aktuelles/news/news.html/News/Uebersicht/Die-Eroeffnung-des-Stadions-und-dann-fiel-das-Licht-aus.html"
  },
  {
    "title": "Ein späterer BVB-Torjäger stand beim ersten Pflichtspiel auf der Gegenseite.",
    "text": "Manfred Burgsmüller spielte damals für Bayer Uerdingen. Erst später wurde er Stürmer beim BVB.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Ein Aufstiegsduell mit verdrehten Trainerrollen.",
    "text": "1976 traf der BVB in der Relegation auf Nürnberg. Dortmunds Trainer Horst Buhtz hatte bereits für die nächste Saison in Nürnberg unterschrieben. Kurz vor dem Duell übernahm Otto Rehhagel den BVB. Nürnbergs Trainer Hans Tilkowski hatte zuvor selbst für Dortmund im Tor gestanden.",
    "source": "https://www.bvb.de/de/de/aktuelles/news/news.html/2026/5/22/Relegation-76-Rehhagels-Nacht-und-Nebel-Wechsel.html"
  },
  {
    "title": "Zehn Dortmunder Tore nach der Pause.",
    "text": "1982 stand es gegen Arminia Bielefeld zur Halbzeit 1:1. Der BVB gewann 11:1. Manfred Burgsmüller erzielte fünf Treffer.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Fast abgestiegen, dann 8:0 gewonnen.",
    "text": "In der Relegation 1986 verlor der BVB gegen Fortuna Köln zunächst 0:2, gewann das Rückspiel 3:1 und siegte im Entscheidungsspiel in Düsseldorf mit 8:0.",
    "source": "https://www.bvb.de/de/de/aktuelles/news/news.html/2026/5/22/Relegation-86-Aufbruchstimmung-ersetzt-Abstiegsangst.html"
  },
  {
    "title": "Dickels Comeback im Pokalfinale.",
    "text": "Nach sechs Wochen Verletzungspause traf Norbert Dickel 1989 im DFB-Pokalfinale gegen Werder Bremen zweimal. Dortmund gewann 4:1.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Vier Dortmunder Champions-League-Sieger hatten den BVB schon in einem Finale besiegt.",
    "text": "Júlio César, Jürgen Kohler, Paulo Sousa und Andreas Möller gewannen 1993 mit Juventus den UEFA-Pokal gegen Dortmund. Vier Jahre später schlugen sie mit dem BVB im Champions-League-Finale Juventus.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "In Madrid fiel das Tor schon vor dem Anpfiff.",
    "text": "Vor dem Champions-League-Halbfinale 1998 kippte ein Tor um. Bis ein Ersatz aufgebaut war, warteten Real und Dortmund 76 Minuten auf den Anpfiff.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Ein Stürmer in der Elf des Tages, als Torwart.",
    "text": "Als Jens Lehmann 2002 gegen die Bayern vom Platz flog, ging Jan Koller ins BVB-Tor. Er kassierte keinen weiteren Treffer und landete beim kicker auf der Torwartposition in der Elf des Tages.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "69 Sekunden für zwei Tore.",
    "text": "Gegen Málaga lag der BVB 2013 kurz vor dem Aus. In der Nachspielzeit drehte Dortmund das Spiel innerhalb von 69 Sekunden vom 1:2 zum 3:2.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "1.625 Zuschauer beim Kreisliga-Debüt.",
    "text": "Das erste Ligaspiel der BVB-Fußballerinnen 2021 sahen 1.625 Menschen. Dortmund gewann gegen den BV Brambauer mit 8:0.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  },
  {
    "title": "Ein Meistertitel ganz ohne Niederlage.",
    "text": "Die BVB-Handballerinnen wurden in der Saison 2020/21 ungeschlagen Deutscher Meister.",
    "source": "https://www.bvb.de/de/de/der-bvb/die-bvb-historie.html"
  }
];

const ronaldoFacts = [
  "Ronaldo wurde nach Ronald Reagan benannt, dem Lieblingsschauspieler seines Vaters.",
  "Als Kind nannten sie Ronaldo „kleine Biene“, weil er so schnell war.",
  "Mit 15 Jahren wurde Ronaldo wegen einer Herzrhythmusstörung am Herzen operiert. Wenige Tage später trainierte er wieder.",
  "Mit zwölf Jahren zog Ronaldo ohne seine Familie von Madeira nach Lissabon.",
  "Ronaldo verzichtet auf Tattoos und hat schon oft Blut gespendet.",
  "Schon mit zwölf Jahren spielte Ronaldo gegen 16-Jährige.",
  "Bei Sporting Lissabon trug Ronaldo die Rückennummer 28.",
  "Der Flughafen auf Ronaldos Heimatinsel Madeira trägt seinen Namen.",
  "An einer kanadischen Universität beschäftigte sich ein ganzer Soziologiekurs mit Ronaldo.",
  "Als Kind weinte Ronaldo manchmal, wenn seine Mitspieler seine Vorlagen nicht in Tore verwandelten.",
  "Seit 2013 gibt es auf Madeira ein Museum über Ronaldos Leben und seine Karriere.",
  "Sein „Siuuu“-Jubel entstand 2013 spontan bei einem Spiel gegen Chelsea.",
  "Bei Ronaldos erstem Vereinswechsel als Kind bekam sein bisheriger Verein Sportausrüstung für ihn.",
  "Ronaldo ließ sich als möglicher Knochenmarkspender registrieren.",
  "Als Kind bewunderte Cristiano Ronaldo die brasilianischen Fußballer Ronaldo Nazário und Ronaldinho.",
  "Ronaldo ist das jüngste von vier Kindern. Er hat einen älteren Bruder und zwei ältere Schwestern.",
  "Sein Patenonkel erzählte, dass Ronaldo als Kind manchmal aus dem Fenster kletterte, um Fußball zu spielen.",
  "Mit 22 Jahren veröffentlichte Ronaldo sein Buch „Moments“.",
  "Eine von Ronaldos Urgroßmüttern stammte von den Kapverdischen Inseln.",
  "Für seinen Dokumentarfilm begleitete ein Filmteam Ronaldo ein Jahr lang.",
  "Ronaldos Vater kümmerte sich bei seinem ersten Verein um die Sportausrüstung.",
  "Auf Madeira steht eine rund 3,40 Meter hohe Bronzestatue von Ronaldo.",
  "Bei seinem ersten Ligaspiel in der Startaufstellung von Sporting erzielte Ronaldo gleich zwei Tore.",
  "Als Kind teilte sich Ronaldo ein Schlafzimmer mit seinen drei Geschwistern."
];

function showDailyBvbFact(day) {
  const details = document.getElementById('daily-bvb');
  const entry = bvbFacts[day - 1];
  const panel = details.querySelector('div');
  details.open = false;
  details.hidden = !entry;
  panel.replaceChildren();
  if (!entry) return;
  const title = document.createElement('h3');
  title.textContent = entry.title;
  const text = document.createElement('p');
  text.textContent = entry.text;
  const link = document.createElement('a');
  link.href = entry.source;
  link.textContent = 'Quelle beim BVB';
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  details.querySelector('summary').textContent = 'BVB- und Ronaldo-Fakten';
  const ronaldoTitle = document.createElement('h3');
  ronaldoTitle.textContent = 'Cristiano Ronaldo';
  const ronaldoText = document.createElement('p');
  ronaldoText.textContent = ronaldoFacts[day - 1];
  panel.append(title,text,link,ronaldoTitle,ronaldoText);
}
