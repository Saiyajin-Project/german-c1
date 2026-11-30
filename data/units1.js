// Original course content written for this app. One U({...}) per unit.
// words: "German | English | Arabic | example"   ex: ['m', question, [options], correctIndex, why]  or  ['g', question, [accepted answers], why]
window.UNITS = window.UNITS || []; window.U = u => window.UNITS.push(u);
U({ id:'u01', t:'Lernen & Gedächtnis', en:'Learning and memory', gt:'Nominalisierung: turning verbs into nouns',
g:`<p>C1 German likes <b>nouns</b>. A clause with a verb becomes a noun group. This is the single most useful C1 tool for writing.</p>
<table><tr><th>Verbal (spoken)</th><th>Nominal (written)</th></tr>
<tr><td>Die Preise <b>steigen</b>.</td><td><b>das Steigen / der Anstieg</b> der Preise</td></tr>
<tr><td>Man <b>untersucht</b> den Patienten.</td><td><b>die Untersuchung</b> des Patienten</td></tr>
<tr><td>Er <b>reist</b> nach Wien <b>ab</b>.</td><td><b>seine Abreise</b> nach Wien</td></tr>
<tr><td>Sie ist <b>fähig</b>, …</td><td>ihre <b>Fähigkeit</b>, …</td></tr></table>
<ul><li>Subject or object → <b>genitive</b> (or <i>von</i> + dative without an article: der Verkauf <b>von</b> Waren).</li>
<li>If both appear: object in genitive, doer with <b>durch</b>: die Entdeckung Amerikas <b>durch</b> Kolumbus.</li>
<li>Pronoun → possessive: <i>Er kommt an → <b>seine</b> Ankunft</i>.</li><li>Adverb → adjective: <i>schnell lernen → das schnelle Lernen</i>.</li></ul>`,
ex:[['g','Die Temperatur steigt. → der ___ der Temperatur',['Anstieg'],'steigen/ansteigen → der Anstieg'],
['g','Er kommt spät an. → seine späte ___',['Ankunft'],'ankommen → die Ankunft'],
['m','Man hat das Medikament entwickelt. → die Entwicklung ___',['das Medikament','des Medikaments','dem Medikament','von das Medikament'],1,'Object becomes genitive.'],
['m','Koch entdeckte den Erreger. → die Entdeckung des Erregers ___ Koch',['von','durch','bei','mit'],1,'The doer takes durch when there is already a genitive object.'],
['g','Sie entscheidet sich schnell. → ihre schnelle ___',['Entscheidung'],'sich entscheiden → die Entscheidung'],
['m','Man verkauft Autos. → der Verkauf ___',['Autos','der Autos von','von Autos','den Autos'],2,'No article → von + dative.'],
['g','Er ist geduldig. → seine ___',['Geduld'],'geduldig → die Geduld'],
['g','Der Zug fährt pünktlich ab. → die pünktliche ___ des Zuges',['Abfahrt'],'abfahren → die Abfahrt']],
words:`sich etwas einprägen | to memorise, commit to memory | يحفظ عن ظهر قلب | Neue Wörter prägt man sich am besten in Sätzen ein.
das Erinnerungsvermögen | ability to remember | القدرة على التذكر | Schlaf stärkt das Erinnerungsvermögen.
abrufen | to retrieve, recall | يسترجع | Gelerntes muss man regelmäßig abrufen.
die Aufmerksamkeit | attention | انتباه | Das Handy zieht unsere Aufmerksamkeit auf sich.
nachhaltig | lasting, sustainable | مستدام | Nur wer wiederholt, lernt nachhaltig.
sich aneignen | to acquire (knowledge) | يكتسب | Sie hat sich drei Sprachen selbst angeeignet.
die Gedächtnislücke | memory gap | ثغرة في الذاكرة | Mitten im Vortrag hatte er eine Gedächtnislücke.
verknüpfen | to link, connect | يربط | Verknüpfen Sie neues Wissen mit altem.
die Auffassungsgabe | quickness of mind | سرعة الفهم | Sie verfügt über eine schnelle Auffassungsgabe.
ablenken | to distract | يشتت | Lärm lenkt beim Lernen ab.
der Reiz | stimulus; appeal | محفز، جاذبية | Das Gehirn filtert ständig Reize.
lückenhaft | incomplete, patchy | ناقص | Seine Kenntnisse sind noch lückenhaft.
etwas im Hinterkopf behalten | to keep in mind | يبقي في باله | Behalten Sie den Termin im Hinterkopf.
verinnerlichen | to internalise | يستوعب بعمق | Die Regel habe ich längst verinnerlicht.`,
read:{t:'Warum Vergessen nützlich ist',x:`Wer vergisst, gilt als unaufmerksam oder gar dumm. Dabei deuten neuere Forschungen darauf hin, dass das Vergessen keineswegs ein Defekt, sondern eine Leistung des Gehirns ist. Würden wir uns jedes Detail merken, so ließe sich Wichtiges kaum noch von Unwichtigem unterscheiden. Das Gehirn räumt also auf: Es schwächt jene Verbindungen, die selten gebraucht werden, und stärkt solche, die regelmäßig aktiviert werden.

Für Lernende hat das eine unbequeme Konsequenz. Das bloße Wiederlesen eines Textes erzeugt zwar ein Gefühl von Vertrautheit, doch Vertrautheit ist nicht mit Wissen gleichzusetzen. Weitaus wirksamer ist es, das Buch zuzuklappen und den Inhalt aus eigener Kraft wiederzugeben. Gerade die Anstrengung, die man dabei empfindet, signalisiert dem Gehirn, dass die Information gebraucht wird. Wer sich also beim Abrufen quält, lernt möglicherweise mehr als jemand, dem alles mühelos erscheint.`,
q:[['Was sagt der Text über das Vergessen?',['Es ist ein Zeichen von Dummheit.','Es hilft, Wichtiges auszuwählen.','Es lässt sich völlig vermeiden.'],1],['Das Wiederlesen …',['ist die wirksamste Methode.','täuscht Wissen nur vor.','schwächt das Gedächtnis.'],1],['Mühe beim Erinnern ist laut Text …',['ein gutes Zeichen.','ein Warnsignal.','bedeutungslos.'],0]]},
listen:{t:'Ein Lerntipp aus dem Radio',x:`Guten Morgen! In unserer Reihe „Besser lernen“ geht es heute um die Frage, wann man wiederholen sollte. Die meisten von uns machen denselben Fehler: Sie lernen am Abend vor der Prüfung stundenlang und wundern sich, dass eine Woche später kaum etwas übrig ist. Besser ist es, den Stoff zu verteilen. Wiederholen Sie am nächsten Tag, dann nach drei Tagen, dann nach einer Woche. Jede Sitzung darf kurz sein, zehn Minuten genügen. Entscheidend ist, dass zwischen den Sitzungen Zeit vergeht. Und noch etwas: Schlafen Sie ausreichend. Im Schlaf ordnet das Gehirn, was am Tag aufgenommen wurde.`,
q:[['Welchen Fehler machen die meisten?',['Sie lernen zu kurz.','Sie lernen alles auf einmal.','Sie wiederholen zu oft.'],1],['Wichtig ist vor allem, …',['dass die Sitzungen lang sind.','dass man morgens lernt.','dass zwischen den Sitzungen Pausen liegen.'],2]]},
write:['Forumsbeitrag (ca. 230 Wörter): Sollte man in der Schule noch auswendig lernen?','Erklären Sie, wozu Auswendiglernen früher diente.','Nennen Sie Vor- und Nachteile.','Geben Sie ein Beispiel aus Ihrer Lernerfahrung.','Schlagen Sie Alternativen vor.'],
speak:'Kurzvortrag (3–4 Min.): Welche Lernmethode hat Ihnen am meisten geholfen, und warum?',
rm:`Es lässt sich nicht leugnen, dass … | It cannot be denied that …
Meines Erachtens … | In my opinion …
Ein Beispiel dafür wäre … | An example of this would be …`});
U({ id:'u02', t:'Arbeitswelt', en:'The world of work', gt:'Cause and contrast: weil, wegen, obwohl, trotz, dennoch',
g:`<p>One idea, three forms. C1 speakers switch between them.</p><table><tr><th></th><th>Subordinate (verb last)</th><th>Adverb (verb second)</th><th>Preposition + noun</th></tr>
<tr><td><b>Cause</b></td><td>weil, da, zumal</td><td>deshalb, daher, folglich, nämlich*</td><td>wegen, aufgrund, infolge (+Gen), aus/vor (+Dat)</td></tr>
<tr><td><b>Contrast</b></td><td>obwohl, obgleich, wenngleich</td><td>trotzdem, dennoch, gleichwohl</td><td>trotz, ungeachtet (+Gen)</td></tr>
<tr><td><b>Result</b></td><td>sodass; so …, dass</td><td>infolgedessen, somit</td><td>infolge (+Gen)</td></tr></table>
<ul><li>*<b>nämlich</b> never stands first: Ich bleibe hier, ich bin <b>nämlich</b> krank.</li><li><b>aus</b> = deliberate motive (aus Liebe); <b>vor</b> = uncontrolled reaction (vor Angst zittern).</li><li><b>zumal</b> = especially since.</li></ul>`,
ex:[['g','___ des schlechten Wetters fand das Fest statt. (contrast)',['Trotz','Ungeachtet'],'trotz / ungeachtet + genitive'],
['m','Sie zitterte ___ Kälte.',['aus','vor','wegen der','durch'],1,'Uncontrolled reaction: vor.'],
['m','Er hat ___ Überzeugung gehandelt.',['aus','vor','trotz','infolge'],0,'Deliberate motive: aus.'],
['m','Er ist krank, ___ arbeitet er.',['obwohl','trotz','dennoch','zumal'],2,'Verb directly after → adverb: dennoch.'],
['g','Ich nehme den Job, ___ er gut bezahlt ist. (especially since)',['zumal'],'zumal = especially since'],
['m','Welcher Satz ist richtig?',['Nämlich bin ich müde.','Ich gehe, ich bin nämlich müde.','Ich gehe, nämlich ich müde bin.','Ich gehe, nämlich bin ich müde.'],1,'nämlich stands after the verb.'],
['g','Weil die Nachfrage sinkt, … → ___ der sinkenden Nachfrage …',['Aufgrund','Wegen','Infolge'],'aufgrund / wegen / infolge + genitive'],
['m','Der Umsatz brach ein. ___ wurden Stellen gestrichen.',['Sodass','Infolgedessen','Obgleich','Zumal'],1,'Adverb + verb second.']],
words:`die Vereinbarkeit | compatibility | توافق | Die Vereinbarkeit von Familie und Beruf ist schwierig.
die Gehaltserhöhung | pay rise | زيادة الراتب | Sie hat eine Gehaltserhöhung durchgesetzt.
kündigen | to resign, dismiss | يستقيل، يفصل | Er hat fristgerecht gekündigt.
die Arbeitskraft | worker; labour | قوة عاملة | Es fehlen qualifizierte Arbeitskräfte.
der Fachkräftemangel | skills shortage | نقص العمالة الماهرة | Der Fachkräftemangel trifft auch Kliniken.
belastbar | resilient, able to work under pressure | قادر على التحمل | Wir suchen belastbare Mitarbeiter.
die Befugnis | authority, authorisation | صلاحية | Dazu fehlt mir die Befugnis.
delegieren | to delegate | يفوض | Gute Chefs delegieren Aufgaben.
sich profilieren | to distinguish oneself | يبرز نفسه | Er will sich im Team profilieren.
die Überstunde | overtime hour | ساعة إضافية | Überstunden werden ausgeglichen.
befristet | fixed-term, temporary | محدد المدة | Der Vertrag ist auf zwei Jahre befristet.
ausschlaggebend | decisive | حاسم | Ausschlaggebend war das Gehalt.
die Eigenverantwortung | personal responsibility | المسؤولية الذاتية | Homeoffice verlangt Eigenverantwortung.
etwas in Kauf nehmen | to put up with | يتقبل على مضض | Er nimmt lange Wege in Kauf.`,
read:{t:'Vier Tage sind genug?',x:`Immer mehr Unternehmen erproben die Viertagewoche. Die Befürworter versprechen sich davon zufriedenere Beschäftigte und, so paradox es klingt, eine höhere Produktivität. In mehreren Pilotprojekten blieb der Umsatz trotz reduzierter Arbeitszeit stabil; zugleich sank die Zahl der Krankheitstage.

Skeptiker wenden allerdings ein, dass an solchen Versuchen vor allem Firmen teilnehmen, die dem Modell ohnehin wohlwollend gegenüberstehen. Zudem lasse sich das Konzept nicht auf alle Branchen übertragen. In der Pflege etwa könne man Zeit nicht einfach durch bessere Organisation einsparen, denn Zuwendung brauche eben ihre Dauer. Wo ohnehin Personal fehlt, müsste zusätzliches eingestellt werden, und das ist teuer.

Vermutlich wird die Zukunft weniger in einem einheitlichen Modell liegen als vielmehr in der Möglichkeit, Arbeitszeit je nach Lebensphase anzupassen.`,
q:[['Die Pilotprojekte zeigten, dass …',['der Umsatz stark stieg.','der Umsatz nicht sank.','mehr Menschen krank wurden.'],1],['Was kritisieren Skeptiker?',['Die Teilnehmer waren nicht repräsentativ.','Die Projekte waren zu teuer.','Die Beschäftigten waren unzufrieden.'],0],['Der Autor erwartet …',['die Viertagewoche für alle.','flexible Lösungen.','längere Arbeitszeiten.'],1]]},
listen:{t:'Gespräch im Büro',x:`Ich habe lange überlegt, ob ich die Leitung der Abteilung übernehmen soll. Einerseits ist es eine Anerkennung, und das Gehalt wäre deutlich höher. Andererseits weiß ich, was es bedeutet: weniger Kontakt zu den Kunden, mehr Sitzungen, mehr Konflikte. Meine Kollegin meinte, ich solle es einfach versuchen, zurück könne man immer. Da bin ich mir nicht so sicher. Wer einmal Chef war, wird selten wieder gleichberechtigter Kollege. Letztlich habe ich um eine Probezeit von sechs Monaten gebeten. Zu meiner Überraschung war die Geschäftsführung sofort einverstanden.`,
q:[['Die Person zögert, weil …',['das Gehalt zu niedrig ist.','sich die Arbeit verändern würde.','die Kollegin dagegen ist.'],1],['Wie endet die Geschichte?',['Die Person lehnt ab.','Die Person beginnt auf Probe.','Die Firma ist dagegen.'],1]]},
write:['E-Mail (ca. 120 Wörter): Sie möchten zwei Tage pro Woche zu Hause arbeiten. Schreiben Sie an Ihre Vorgesetzte, Frau Keller.','Zeigen Sie Verständnis für die Bedenken der Firma.','Begründen Sie Ihren Wunsch.','Machen Sie einen konkreten Vorschlag.','Bitten Sie um ein Gespräch.'],
speak:'Diskussion: „Homeoffice macht einsam.“ Nennen Sie je zwei Argumente dafür und dagegen und finden Sie einen Kompromiss.',
rm:`Ich hätte eine Bitte an Sie: … | I have a request: …
Mir ist durchaus bewusst, dass … | I am well aware that …
Für Rückfragen stehe ich Ihnen gern zur Verfügung. | I am happy to answer any questions.`});
U({ id:'u03', t:'Stadt & Wohnen', en:'City and housing', gt:'Partizipialattribute: the long adjective in front of the noun',
g:`<p>A relative clause can move <b>before</b> the noun. You meet this in every newspaper.</p>
<table><tr><th>Type</th><th>Meaning</th><th>Example</th></tr><tr><td>Partizip I (-end)</td><td>active, going on now</td><td>die Mieten, die steigen → die <b>steigenden</b> Mieten</td></tr>
<tr><td>Partizip II</td><td>passive, or finished (sein verbs)</td><td>das Haus, das gebaut wurde → das <b>gebaute</b> Haus; der Zug, der angekommen ist → der <b>angekommene</b> Zug</td></tr></table>
<p><b>Extended:</b> article + [information] + participle + noun:<br>die Wohnung, die vor einem Jahr renoviert wurde → <b>die</b> [vor einem Jahr] <b>renovierte Wohnung</b></p>
<p><b>Reading trick:</b> if you see article + preposition (<i>die in …</i>), jump to the noun first, then read what lies between.</p>`,
ex:[['g','die Kosten, die ständig wachsen → die ständig ___ Kosten',['wachsenden'],'Active, ongoing → Partizip I + ending'],
['g','das Gebäude, das 1920 errichtet wurde → das 1920 ___ Gebäude',['errichtete'],'Passive → Partizip II'],
['g','die Familie, die nach Köln gezogen ist → die nach Köln ___ Familie',['gezogene'],'sein verb, finished → Partizip II'],
['m','Was bedeutet „die von der Stadt geplante Siedlung“?',['Die Siedlung plant die Stadt.','Die Stadt hat die Siedlung geplant.','Die Siedlung wird von der Stadt verkauft.','Die Stadt liegt in der Siedlung.'],1,''],
['g','ein Kind, das schläft → ein ___ Kind',['schlafendes'],'neuter, no der-word ending → -es'],
['m','der Vertrag, der gestern unterschrieben wurde →',['der gestern unterschreibende Vertrag','der gestern unterschriebene Vertrag','der unterschrieben gestern Vertrag','der gestern zu unterschreibende Vertrag'],1,''],
['g','Menschen, die in Großstädten leben → in Großstädten ___ Menschen',['lebende'],'no article → lebende'],
['m','Welches Partizip geht NICHT vor dem Nomen?',['die verkaufte Wohnung','der gelachte Mann','der eingetroffene Brief','die steigende Miete'],1,'lachen: haben verb without object, no Partizip II attribute.']],
words:`die Verdrängung | displacement | إزاحة، تهجير | Die Verdrängung ärmerer Mieter nimmt zu.
der Wohnraum | living space, housing | مساكن | Bezahlbarer Wohnraum ist knapp.
erschwinglich | affordable | ميسور التكلفة | Kaum eine Wohnung ist noch erschwinglich.
die Infrastruktur | infrastructure | بنية تحتية | Auf dem Land fehlt es an Infrastruktur.
pendeln | to commute | يتنقل يومياً | Er pendelt täglich nach Mainz.
der Ballungsraum | metropolitan area | منطقة حضرية مكتظة | In Ballungsräumen steigen die Mieten.
sanieren | to renovate, refurbish | يرمم | Das Haus wurde energetisch saniert.
das Stadtbild | townscape | مظهر المدينة | Bäume prägen das Stadtbild.
leer stehen | to stand empty | يكون شاغراً | Viele Büros stehen leer.
die Anbindung | (transport) connection | ربط بالمواصلات | Die Anbindung an die Bahn ist gut.
lebenswert | worth living in | صالح للعيش | Wien gilt als besonders lebenswert.
der Anwohner | resident | ساكن مجاور | Die Anwohner protestierten.
abreißen | to demolish | يهدم | Das alte Kino wurde abgerissen.
die Nachbarschaftshilfe | neighbourly help | مساعدة الجيران | Nachbarschaftshilfe stärkt das Viertel.`,
read:{t:'Die Stadt der kurzen Wege',x:`Die Idee klingt bestechend einfach: Arbeit, Schule, Arzt und Supermarkt sollen innerhalb von fünfzehn Minuten zu Fuß oder mit dem Fahrrad erreichbar sein. Die von Stadtplanern seit Jahren diskutierte „15-Minuten-Stadt“ verspricht weniger Verkehr, sauberere Luft und lebendigere Viertel.

Doch ein in der Theorie überzeugendes Konzept stößt in der Praxis auf gewachsene Strukturen. Wer in einer am Reißbrett entworfenen Vorstadt lebt, findet dort oft nicht einmal einen Bäcker. Ein weiteres Problem sind die in beliebten Vierteln rasant steigenden Mieten: Gerade die gut ausgestatteten Quartiere werden für Geringverdiener unbezahlbar. Damit die kurzen Wege nicht zum Privileg werden, müsste die Stadt neben Radwegen vor allem bezahlbaren Wohnraum schaffen.`,
q:[['Die „15-Minuten-Stadt“ …',['ist ein neues Verkehrsmittel.','soll das Nötige in die Nähe bringen.','gibt es nur in Vorstädten.'],1],['Das Problem der Vorstädte ist, dass …',['sie zu teuer sind.','die Versorgung fehlt.','niemand dort leben will.'],1],['Der Autor fordert vor allem …',['günstige Wohnungen.','mehr Autos.','neue Vorstädte.'],0]]},
listen:{t:'Umzug aufs Land',x:`Vor drei Jahren sind wir von Hamburg in ein Dorf mit vierhundert Einwohnern gezogen. Alle haben uns gewarnt: Ihr werdet euch langweilen. Das Gegenteil ist eingetreten. Im Dorf kennt jeder jeden, und wer neu ist, wird sofort eingespannt: Feuerwehr, Chor, Sommerfest. Was mir fehlt, ist die Anonymität. In der Stadt kann man schlechte Laune haben, ohne dass es jemand bemerkt. Und ohne Auto geht hier nichts, der Bus fährt zweimal am Tag. Trotzdem würde ich nicht tauschen. Meine Kinder laufen allein zum See, und das ist mit Geld nicht zu bezahlen.`,
q:[['Was vermisst die Person?',['die Anonymität','die Nachbarn','die Feste'],0],['Wie bewertet sie den Umzug insgesamt?',['negativ','positiv','gleichgültig'],1]]},
write:['Forumsbeitrag (ca. 230 Wörter): Sollten Autos aus den Innenstädten verschwinden?','Beschreiben Sie die aktuelle Situation.','Nennen Sie Vorteile autofreier Zentren.','Gehen Sie auf Probleme ein.','Formulieren Sie Ihre Position.'],
speak:'Kurzvortrag: Stadt oder Land? Vergleichen Sie Lebensqualität, Kosten und soziale Kontakte.',
rm:`Im Gegensatz dazu … | In contrast to that …
Nicht zu unterschätzen ist … | … should not be underestimated
Unter dem Strich … | On balance …`});
U({ id:'u04', t:'Gesundheit', en:'Health', gt:'Passiv and its four replacements',
g:`<p>The passive with a modal can be replaced. All of these mean <b>„kann gelöst werden“</b>:</p>
<table><tr><th>Form</th><th>Example</th></tr><tr><td>sich lassen + Infinitiv</td><td>Das Problem <b>lässt sich lösen</b>.</td></tr><tr><td>sein + zu + Infinitiv</td><td>Das Problem <b>ist zu lösen</b>. (can or must)</td></tr><tr><td>-bar / -lich</td><td>Das Problem ist <b>lösbar</b>.</td></tr><tr><td>man</td><td><b>Man kann</b> das Problem lösen.</td></tr></table>
<ul><li><b>bekommen/kriegen-Passiv:</b> Ich <b>bekomme</b> das Medikament <b>verschrieben</b>.</li><li><b>Zustandspassiv</b> (result): Die Praxis <b>ist geschlossen</b>.</li>
<li>Modal passive, past: Er <b>musste operiert werden</b>. Perfekt: hat operiert <b>werden müssen</b>.</li><li>Subjectless: <b>Es wird</b> hier nicht geraucht. → Hier <b>wird</b> nicht geraucht.</li></ul>`,
ex:[['g','Die Krankheit kann geheilt werden. → Die Krankheit ist heil___.',['bar','heilbar'],'-bar'],
['g','Der Text kann leicht verstanden werden. → Der Text lässt ___ leicht verstehen.',['sich'],'sich lassen + Infinitiv'],
['g','Die Tabletten müssen täglich eingenommen werden. → Die Tabletten sind täglich ___.',['einzunehmen'],'separable: ein-zu-nehmen'],
['m','Der Patient ___ operiert werden. (Präteritum)',['musste','hat müssen','wurde müssen','muss'],0,''],
['m','Sie hat das Rezept zugeschickt ___.',['geworden','bekommen','gelassen','worden sein'],1,'bekommen-Passiv'],
['m','Die Wunde ist verbunden. Das ist …',['Vorgangspassiv','Zustandspassiv','Futur','Konjunktiv'],1,'sein + Partizip II = state'],
['g','Man kann das nicht vermeiden. → Das ist unvermeid___.',['lich','bar','unvermeidlich','unvermeidbar'],'unvermeidlich / unvermeidbar'],
['m','„Die Regeln sind zu beachten“ bedeutet:',['Man kann sie beachten.','Man muss sie beachten.','Man darf sie nicht beachten.','Man hat sie beachtet.'],1,'Instruction → must']],
words:`die Vorsorge | prevention, precaution | وقاية | Vorsorge ist besser als Nachsorge.
die Beschwerden (Pl.) | symptoms, complaints | أعراض، شكاوى | Er klagt über Beschwerden im Rücken.
verschreiben | to prescribe | يصف (دواء) | Die Ärztin verschrieb ein Antibiotikum.
die Nebenwirkung | side effect | عرض جانبي | Das Mittel hat kaum Nebenwirkungen.
genesen | to recover | يتعافى | Sie ist vollständig genesen.
chronisch | chronic | مزمن | Er leidet an chronischen Schmerzen.
die Anfälligkeit | susceptibility | قابلية للإصابة | Stress erhöht die Anfälligkeit für Infekte.
das Immunsystem | immune system | جهاز المناعة | Bewegung stärkt das Immunsystem.
vorbeugen (+Dat) | to prevent | يقي من | Sport beugt vielen Krankheiten vor.
die Wechselwirkung | interaction | تفاعل متبادل | Achten Sie auf Wechselwirkungen.
der Befund | (medical) finding | نتيجة الفحص | Der Befund war unauffällig.
erschöpft | exhausted | منهك | Nach der Schicht war sie völlig erschöpft.
die Linderung | relief | تخفيف | Wärme bringt Linderung.
sich auskurieren | to get fully well | يتعافى تماماً | Kurieren Sie sich erst einmal aus!`,
read:{t:'Dr. Google und seine Patienten',x:`Bevor Patienten eine Praxis betreten, haben viele bereits im Internet recherchiert. Für Ärztinnen und Ärzte ist das Fluch und Segen zugleich. Gut informierte Menschen stellen präzisere Fragen und halten sich eher an Therapien, deren Sinn sie nachvollziehen können. Andererseits lässt sich die Qualität der Quellen von Laien kaum beurteilen. Harmlose Symptome werden dramatisiert, seltene Krankheiten erscheinen plötzlich wahrscheinlich. Für die daraus entstehende Angst hat sich der Begriff „Cyberchondrie“ eingebürgert.

Experten raten davon ab, Patienten ihre Recherche vorzuwerfen. Sinnvoller sei es, gemeinsam über das Gefundene zu sprechen und auf vertrauenswürdige Seiten zu verweisen. Denn das Bedürfnis, den eigenen Körper zu verstehen, ist durchaus legitim, und es ist zugleich eine Chance für das Gespräch, das im überfüllten Praxisalltag allzu oft zu kurz kommt.`,
q:[['Informierte Patienten …',['lehnen Therapien oft ab.','folgen Therapien eher.','brauchen keinen Arzt.'],1],['„Cyberchondrie“ bezeichnet …',['Angst durch Online-Recherche.','eine seltene Krankheit.','eine Online-Praxis.'],0],['Ärzte sollten …',['das Googeln verbieten.','die Recherche besprechen.','das Thema meiden.'],1]]},
listen:{t:'Interview mit einer Schlafforscherin',x:`Frau Doktor Winter, schlafen wir heute wirklich schlechter als früher? Das lässt sich gar nicht so eindeutig sagen. Wir wissen, dass die durchschnittliche Schlafdauer leicht gesunken ist. Viel auffälliger ist aber, dass die Menschen sich mehr Sorgen um ihren Schlaf machen. Manche messen jede Nacht mit der Uhr und stehen morgens unzufrieden auf, obwohl sie sich eigentlich ausgeruht fühlen. Das kann den Schlaf tatsächlich verschlechtern. Mein Rat: Vertrauen Sie Ihrem Gefühl am Tag mehr als den Zahlen. Und legen Sie das Handy eine Stunde vor dem Zubettgehen weg. Das ist nicht neu, aber es wirkt.`,
q:[['Besonders auffällig findet die Forscherin …',['die kurze Schlafdauer.','die Sorge um den Schlaf.','die Müdigkeit am Tag.'],1],['Sie empfiehlt, …',['den Schlaf genau zu messen.','dem eigenen Gefühl zu vertrauen.','länger zu schlafen.'],1]]},
write:['Forumsbeitrag (ca. 230 Wörter): Sollte der Staat ungesunde Lebensmittel höher besteuern?','Erläutern Sie das Problem.','Nennen Sie Argumente dafür.','Nennen Sie Gegenargumente.','Machen Sie eigene Vorschläge.'],
speak:'Kurzvortrag: Was bedeutet für Sie ein gesundes Leben, und was hindert Menschen daran?',
rm:`Es liegt auf der Hand, dass … | It is obvious that …
Dem ist entgegenzuhalten, dass … | Against this one may argue that …
Daraus folgt, dass … | It follows that …`});
U({ id:'u05', t:'Medien', en:'Media', gt:'Konjunktiv I: reporting what others say',
g:`<p>Newspapers use Konjunktiv I to say: <i>someone claims this, I do not vouch for it.</i></p>
<table><tr><th></th><th>sein</th><th>haben</th><th>werden</th><th>können</th><th>gehen</th></tr><tr><td>er/sie</td><td><b>sei</b></td><td><b>habe</b></td><td><b>werde</b></td><td><b>könne</b></td><td><b>gehe</b></td></tr><tr><td>sie (Pl.)</td><td><b>seien</b></td><td>haben → <b>hätten</b></td><td>werden → <b>würden</b></td><td>können → <b>könnten</b></td><td>gehen → <b>gingen / würden gehen</b></td></tr></table>
<ul><li>If Konjunktiv I looks like the indicative, use <b>Konjunktiv II</b>.</li><li>Only <b>one past</b>: Er sagt, er <b>habe</b> geschlafen / er <b>sei</b> gegangen.</li><li>Command: Er sagt, ich <b>solle</b> kommen. Yes/no question: Er fragt, <b>ob</b> ich Zeit <b>hätte</b> (ich habe = same → II).</li><li>Time and person shift: heute → an diesem Tag, ich → er/sie.</li></ul>`,
ex:[['g','„Ich bin müde.“ → Er sagt, er ___ müde.',['sei'],''],['g','„Wir haben keine Zeit.“ → Sie sagen, sie ___ keine Zeit.',['hätten'],'haben = indicative → Konjunktiv II'],
['g','„Ich habe alles gesehen.“ → Sie behauptet, sie ___ alles gesehen.',['habe'],''],['g','„Ich ging nach Hause.“ → Er sagt, er ___ nach Hause gegangen.',['sei'],'one past form with sein'],
['m','„Komm sofort!“ → Sie sagt, er ___ sofort kommen.',['solle','müsste','sei','habe'],0,'command → sollen'],['m','Die Minister erklärten, sie ___ das Gesetz ändern.',['werden','werde','würden','wurden'],2,'werden = indicative → würden'],
['g','„Kannst du helfen?“ → Er fragt sie, ___ sie helfen könne.',['ob'],''],['m','Warum Konjunktiv I in der Presse?',['Höflichkeit','Distanz zur Aussage','Zukunft','Wunsch'],1,'']],
words:`die Berichterstattung | news coverage | تغطية إخبارية | Die Berichterstattung war einseitig.
glaubwürdig | credible | موثوق | Die Quelle ist nicht glaubwürdig.
die Meinungsfreiheit | freedom of opinion | حرية الرأي | Meinungsfreiheit ist ein Grundrecht.
verbreiten | to spread | ينشر | Gerüchte verbreiten sich schnell.
die Falschmeldung | false report | خبر كاذب | Er teilte eine Falschmeldung.
die Schlagzeile | headline | عنوان رئيسي | Der Fall machte Schlagzeilen.
beeinflussen | to influence | يؤثر على | Werbung beeinflusst unser Verhalten.
sich berufen auf (+Akk) | to refer to, cite | يستند إلى | Die Zeitung beruft sich auf Insider.
seriös | serious, reputable | جاد، موثوق | Seriöse Medien prüfen ihre Quellen.
die Reichweite | reach, range | مدى الوصول | Das Video hatte eine enorme Reichweite.
hinterfragen | to question critically | يتساءل نقدياً | Man sollte alles hinterfragen.
die Öffentlichkeit | the public | الرأي العام | Die Öffentlichkeit hat ein Recht auf Information.
verzerren | to distort | يشوه | Die Statistik verzerrt die Lage.
die Aufklärung | enlightenment; clarification | توعية، إيضاح | Aufklärung schützt vor Manipulation.`,
read:{t:'Nachrichtenmüde',x:`Immer mehr Menschen meiden bewusst die Nachrichten. In Umfragen geben viele an, die ständige Flut von Krisen belaste sie und sie fühlten sich machtlos. Medienforscher sprechen von „Nachrichtenvermeidung“ und warnen vor den Folgen: Wer sich ausklinke, verliere den Anschluss an demokratische Debatten.

Manche Redaktionen reagieren darauf mit „konstruktivem Journalismus“. Dieser wolle, so seine Vertreter, nicht beschönigen, sondern neben dem Problem auch mögliche Lösungen zeigen. Kritiker befürchten indes, die Grenze zur Parteinahme könne verschwimmen; Aufgabe der Presse sei es, zu berichten, nicht zu trösten. Dabei schließt das eine das andere keineswegs aus. Auch die Frage, was andernorts funktioniert hat, lässt sich kritisch und mit Belegen beantworten.`,
q:[['Menschen meiden Nachrichten, weil …',['sie ihnen nicht glauben.','sie sich überfordert fühlen.','sie zu teuer sind.'],1],['Kritiker des konstruktiven Journalismus fürchten …',['fehlende Neutralität.','sinkende Einnahmen.','zu viele Krisen.'],0],['Der Autor meint, Lösungen zu zeigen …',['sei unkritisch.','könne kritisch geschehen.','sei Aufgabe der Politik.'],1]]},
listen:{t:'Straßenumfrage: Wie informieren Sie sich?',x:`Also ich lese morgens noch eine richtige Zeitung, aus Papier. Mein Enkel lacht darüber, aber ich weiß wenigstens, wann ich fertig bin. Im Internet hört es ja nie auf. Nun ja, sagt mein Enkel, dafür sei im Netz alles aktueller. Das mag sein, aber muss ich wirklich jede Minute wissen, was passiert? Er hat mir eine App eingerichtet, und nach zwei Wochen habe ich sie gelöscht. Ständig dieses Brummen in der Tasche! Was mich ehrlich gesagt beunruhigt, ist, dass er nur noch Überschriften liest. Eine Überschrift ist doch noch keine Nachricht.`,
q:[['Der Sprecher schätzt an der Zeitung, dass …',['sie aktuell ist.','sie ein Ende hat.','sie billig ist.'],1],['Was beunruhigt ihn?',['Der Enkel liest nur Überschriften.','Der Enkel liest zu viel.','Die App ist kaputt.'],0]]},
write:['Forumsbeitrag (ca. 230 Wörter): Soziale Medien erst ab 16 Jahren?','Beschreiben Sie das Nutzungsverhalten Jugendlicher.','Nennen Sie Gefahren.','Nennen Sie Argumente gegen ein Verbot.','Äußern Sie Ihre Meinung mit Beispielen.'],
speak:'Diskussion: „Gedruckte Zeitungen braucht niemand mehr.“',
rm:`Laut einer Umfrage … | According to a survey …
Befürworter führen an, dass … | Supporters argue that …
Dem kann ich nur bedingt zustimmen. | I can only partly agree with that.`});
U({ id:'u06', t:'Umwelt & Klima', en:'Environment and climate', gt:'Nomen-Verb-Verbindungen 1: fixed noun + verb pairs',
g:`<p>Formal German replaces a simple verb with a noun + light verb. Learn them as one block.</p><table><tr><th>Block</th><th>= simple verb</th></tr>
<tr><td>eine Entscheidung <b>treffen</b></td><td>entscheiden</td></tr><tr><td>Maßnahmen <b>ergreifen</b></td><td>handeln</td></tr><tr><td>zur Verfügung <b>stehen / stellen</b></td><td>be available / provide</td></tr><tr><td>in Frage <b>kommen / stellen</b></td><td>be possible / doubt</td></tr><tr><td>Einfluss <b>nehmen</b> auf</td><td>beeinflussen</td></tr><tr><td>Kritik <b>üben</b> an (+Dat)</td><td>kritisieren</td></tr><tr><td>eine Rolle <b>spielen</b></td><td>matter</td></tr><tr><td>in Kraft <b>treten</b></td><td>become valid</td></tr><tr><td>Rücksicht <b>nehmen</b> auf</td><td>be considerate</td></tr><tr><td>einen Beitrag <b>leisten</b> zu</td><td>beitragen</td></tr><tr><td>zum Ausdruck <b>bringen</b></td><td>ausdrücken</td></tr><tr><td>in Anspruch <b>nehmen</b></td><td>nutzen</td></tr></table>`,
ex:[['g','Die Regierung muss Maßnahmen ___.',['ergreifen'],''],['g','Das Gesetz ___ am 1. Mai in Kraft.',['tritt'],'in Kraft treten'],['g','Jeder kann einen Beitrag ___.',['leisten'],''],['m','Experten ___ Kritik an dem Plan.',['machen','üben','nehmen','geben'],1,''],
['m','Der Wagen steht Ihnen zur ___.',['Frage','Rolle','Verfügung','Kraft'],2,''],['g','Nehmen Sie bitte ___ auf die Nachbarn!',['Rücksicht'],''],['m','Das kommt nicht in ___!',['Anspruch','Frage','Kraft','Ausdruck'],1,''],['g','Wir müssen heute eine Entscheidung ___.',['treffen','fällen'],'']],
words:`der Klimawandel | climate change | تغير المناخ | Der Klimawandel trifft arme Länder besonders hart.
der Ausstoß | emission | انبعاث | Der Ausstoß von CO₂ muss sinken.
erneuerbar | renewable | متجدد | Erneuerbare Energien werden ausgebaut.
die Ressource | resource | مورد | Wasser ist eine knappe Ressource.
verschwenden | to waste | يهدر | Wir verschwenden zu viele Lebensmittel.
die Artenvielfalt | biodiversity | التنوع الحيوي | Die Artenvielfalt nimmt ab.
verheerend | devastating | مدمر | Die Flut hatte verheerende Folgen.
die Dürre | drought | جفاف | Nach der Dürre fiel die Ernte aus.
umweltverträglich | environmentally compatible | صديق للبيئة | Das Material ist umweltverträglich.
die Wegwerfgesellschaft | throwaway society | مجتمع الاستهلاك والرمي | Wir leben in einer Wegwerfgesellschaft.
eindämmen | to contain, curb | يحد من | Die Erwärmung muss eingedämmt werden.
der Verzicht | renunciation, going without | تخلٍّ | Verzicht fällt vielen schwer.
unumkehrbar | irreversible | لا رجعة فيه | Der Schaden ist unumkehrbar.
zu etwas beitragen | to contribute to | يساهم في | Radfahren trägt zum Klimaschutz bei.`,
read:{t:'Das gute Gewissen im Einkaufswagen',x:`Bambuszahnbürste, Stoffbeutel, vegane Wurst: Wer umweltbewusst leben will, findet im Supermarkt reichlich Auswahl. Die Sozialpsychologie kennt allerdings einen Effekt, der Skepsis nahelegt. Wer sich gerade vorbildlich verhalten hat, gönnt sich danach umso eher eine Ausnahme. So wird der Flug in den Urlaub mit dem Hinweis gerechtfertigt, man trenne schließlich das ganze Jahr den Müll.

Hinzu kommt, dass Menschen die Wirkung ihrer Handlungen schlecht einschätzen. Das sichtbare Plastik erscheint schlimmer als die unsichtbare Heizung, obwohl Letztere ein Vielfaches an Emissionen verursacht. Heißt das, kleine Schritte seien sinnlos? Nicht unbedingt. Sie können Normen verschieben und politischen Maßnahmen den Boden bereiten. Nur sollte man sie nicht mit der Lösung verwechseln.`,
q:[['Der beschriebene Effekt besagt, dass …',['gutes Verhalten Ausnahmen rechtfertigt.','alle Menschen gleich handeln.','Verzicht glücklich macht.'],0],['Menschen unterschätzen …',['Plastikmüll.','die Heizung.','Stoffbeutel.'],1],['Kleine Schritte sind laut Text …',['nutzlos.','die Lösung.','begrenzt nützlich.'],2]]},
listen:{t:'Ein Repair-Café stellt sich vor',x:`Unser Repair-Café gibt es jetzt seit sechs Jahren. Jeden ersten Samstag im Monat kommen Leute mit kaputten Toastern, Lampen oder Fahrrädern zu uns, und Ehrenamtliche helfen beim Reparieren. Wohlgemerkt: Sie helfen. Wir sind keine kostenlose Werkstatt, die Gäste sollen selbst Hand anlegen. Etwa zwei Drittel der Geräte können wir retten. Beim Rest scheitert es meist daran, dass sich das Gehäuse nicht öffnen lässt oder Ersatzteile fehlen. Das ärgert uns, denn oft steckt Absicht dahinter. Das Schönste ist aber gar nicht die gesparte Energie, sondern dass hier Menschen ins Gespräch kommen, die sich sonst nie begegnen würden.`,
q:[['Die Gäste sollen …',['bezahlen.','selbst mitarbeiten.','Ersatzteile bringen.'],1],['Am schönsten ist für die Sprecherin …',['das gesparte Geld.','die Begegnung.','die Energieersparnis.'],1]]},
write:['Forumsbeitrag (ca. 230 Wörter): Sollte man Inlandsflüge verbieten?','Beschreiben Sie das Problem.','Nennen Sie Alternativen.','Gehen Sie auf mögliche Nachteile ein.','Vertreten Sie Ihren Standpunkt.'],
speak:'Kurzvortrag: Was kann der Einzelne für das Klima tun, und was muss die Politik tun?',
rm:`Es kommt darauf an, ob … | It depends on whether …
Darüber hinaus … | Moreover …
Abschließend lässt sich festhalten, dass … | In conclusion it can be said that …`});
