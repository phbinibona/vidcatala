(()=>{'use strict';
const bank={
'tres-llimones-per-favor':['Tres llimones, per favor','A1',`On són els protagonistes?|Al mercat d’Inca|A l’escola|A la platja|A l’hospital|La primera estrofa situa la conversa al mercat d’Inca.
Quin dia és?|Dijous|Dilluns|Dissabte|Diumenge|La cançó comença amb «És dijous».
Quant val un quilo de tomàtigues?|Dos euros|Un euro|Tres euros|Quatre euros|La paradista respon «A dos euros es quilo».
Quantes llimones demana?|Tres|Dues|Quatre|Cinc|Demana tres llimones.
Quina quantitat de tomàtigues vol?|Mig quilo|Un quilo|Dos quilos|Un manat|Mig quilo és la meitat d’un quilo.
Què és el julivert?|Una herba aromàtica|Una fruita|Una moneda|Un peix|Es compra en manats.
Què demana amb «Quant és tot plegat?»?|El preu total|L’hora|El pes d’una llimona|El nom de la botiga|Tot plegat vol dir tot junt.
Quant paga?|4,50 €|2,50 €|5,40 €|4,05 €|Quatre euros amb cinquanta són 4,50 €.
Com vol pagar?|Amb targeta|Amb un xec|Amb fruita|Amb un bitllet de tren|Diu «Puc pagar amb targeta?».
Quina expressió serveix per acomiadar-se?|Que vagi bé!|A quant van?|Res més?|Mig quilo.|És un desig de comiat.`],
'bon-dia-amic-meu':['Bon dia, amic meu','A1',`Quina salutació correspon al matí?|Bon dia!|Bona nit!|Adéu!|Fins demà!|Bon dia és la salutació del matí.
Què demana «Com estàs?»?|Com et trobes|Quants anys tens|On vius|Com et dius|És una pregunta sobre l’estat d’ànim o salut.
Com es diu el primer personatge?|Pau|Joan|Marc|Anna|Es presenta amb «Em dic Pau».
Quina expressió indica que no et trobes bé?|No estic gaire bé.|Estic molt feliç.|Estic molt content.|Bon dia!|Gaire bé, amb no, indica malestar.
Com es presenta l’altra persona?|Em dic Anna.|Soc a Inca.|Tinc gana.|Fins aviat.|Em dic introdueix el nom.
Quin és el contrari de «bé»?|Malament|Aviat|Ara|Avui|Bé i malament són oposats.
Què significa «una mica»?|Una quantitat petita|Moltíssim|Mai|Tot|Una mica indica poca quantitat.
Tria la forma correcta: «Jo ___ content».|estic|estàs|està|estan|Estic correspon a jo.
Quina salutació uses al vespre, abans de dormir?|Bona nit!|Bon dia!|Bon matí!|Bona tarda!|Bona nit és la fórmula habitual.
Quina expressió indica que esperes tornar a veure algú prest?|Fins aviat!|Bé o malament.|Em dic Pau.|Hola!|Fins aviat és un comiat.`],
'vora-el-foc':['Vora el foc','A1–A2',`Qui diu que està content?|En Joan|La Maria|El narrador|Un desconegut|En Joan ho diu al primer vers.
Què fa la Maria?|Riu de valent|Dormeix|Plora|Cuina|Riure de valent és riure molt.
Què vol dir «a poc a poc»?|Lentament|De pressa|En silenci|De cop|Indica que es fa sense pressa.
On té lloc la conversa?|Vora el foc|Dins el mar|Al mercat|Al cim|Vora vol dir al costat de.
Què confessa ella?|Que té por|Que té fam|Que té fred|Que té son|La lletra explicita la por.
Quina forma és imperativa: «Escolta bé»?|Escolta|Escoltava|Escoltarà|Escoltat|Escolta és una ordre dirigida a tu.
Què cal fer quan algú parla?|Escoltar|Interrompre|Cridar|Fugir|La cançó destaca l’escolta.
Què representa «t’ho» en «t’ho explico»?|Et + ho|Em + en|Li + hi|Ens + els|T’ representa la persona i ho el contingut.
Què vol dir «no t’oblidis de res»?|Recorda-ho tot|Oblida-ho tot|No parlis|No miris|És una instrucció negativa.
Quina és la idea principal?|Parlar i escoltar ens uneix|És millor no parlar|Cal tenir sempre raó|El foc és perillós|La connexió creix amb el diàleg.`],
'un-somriure-al-mirall':['Un somriure al mirall','A2–B1',`Què fa el narrador al matí?|Es desperta d’hora|Se’n va a dormir|Sopa|Es perd al bosc|La rutina comença quan es desperta.
Completa: «Jo ___ rento la cara».|em|et|es|ens|Em és el pronom de primera persona singular.
Quina forma correspon a tu de «em pentino»?|Et pentines|Es pentina|Ens pentinem|Em pentino|Tu exigeix et i la terminació -es.
Què significa «m’afaito»?|Em llevo els pèls de la cara|Em rento els cabells|Em poso sabates|Em poso a dormir|Afaitar-se és tallar o eliminar la barba.
Quin és un verb pronominal?|Adonar-se|Beure|Caminar|Cantar|Adonar-se es construeix amb pronom.
Completa: «___ n’adono que avui és fantàstic».|Me|Te|Se|Us|Me n’adono és la primera persona.
Què substitueix «el» a «me’l bec»?|El cafè|El gos|El mirall|El carrer|El pronom el remet al cafè.
Passa al plural: «Em trobo bé».|Ens trobem bé.|Us trobau bé.|Es troba bé.|Et trobes bé.|Ens trobem correspon a nosaltres.
Què significa «em canso»?|Perdo energia|Em diverteixo|Em pentino|Em desperto|Cansar-se és sentir fatiga.
Quin sentiment domina la cançó?|Alegria|Ràbia|Enveja|Pànic|El somriure i la felicitat donen un to optimista.`],
'el-miratge-de-les-obligacions':['El miratge de les obligacions','B2',`Què suggereix «miratge» en el títol?|Una aparença enganyosa|Una exigència indiscutible|Un mirall trencat|Un record exacte|Un miratge sembla real sense ser-ho.
Completa: «No cal que sempre ___ la solució a mà».|tinguis|tens|tindràs|tenies|No cal que requereix subjuntiu.
Quina frase expressa manca d’obligació?|No tens per què fer-ho.|Ho has de fer.|T’obliguen a fer-ho.|Fes-ho ara.|No tens per què equival a no és necessari.
«Posa límits» és una forma de...|imperatiu|condicional|infinitiu|passat|Posa és una ordre afirmativa.
Completa: «Et suggereixo que ___ un racó de silenci».|trobis|trobes|trobaràs|trobaves|Suggerir que demana subjuntiu.
Què expressa «Potser hauries d’escoltar el cos»?|Un consell prudent|Una prohibició|Una certesa passada|Una ordre inflexible|El condicional suavitza el consell.
Què significa «vigència»?|Validesa actual|Soroll constant|Cansament físic|Velocitat|Una cosa vigent continua tenint valor.
Quin refrany s’acosta a «qui molt corre sovint es perd»?|A poc a poc i bona lletra.|Qui no arrisca no pisca.|Tal faràs, tal trobaràs.|Qui canta els seus mals espanta.|Convé actuar amb calma.
Quina forma està ben apostrofada?|T’envolta|Te envolta|T envolta|T’en volta|Et s’elideix davant una vocal.
Quina idea defensa la cançó?|Descansar no és egoisme.|Tota tasca és urgent.|Cal ignorar el cos.|Cal superar els altres.|El benestar personal és legítim.`],
'el-repos-es-necessari':['El repòs és necessari','B1–B2',`Quina és la idea principal?|Necessitam descansar i posar límits.|Hem de controlar-ho tot.|El repòs és una pèrdua de temps.|Hem d’evitar totes les responsabilitats.|La lletra defensa el benestar.
Quina forma és un imperatiu afirmatiu?|Fes|Facis|Feies|Faràs|Fes és l’imperatiu de fer.
Completa: «No ___ controlar tot el que passa».|vulguis|vols|voldràs|volies|La prohibició usa el subjuntiu.
Quina forma negativa correspon a «mira»?|No miris|No mira|No miraràs|No miraves|No + subjuntiu expressa prohibició.
Què significa «deixa anar»?|Allibera o deixa de retenir|Agafa amb força|Tanca la porta|Torna enrere|Deixar anar és deixar de retenir.
Quina forma incorpora un pronom posposat?|Fes-te|Et fes|Et fas|Te fes|A l’imperatiu afirmatiu el pronom va darrere.
Què expressa «Hauries de trobar el teu propi espai»?|Un consell|Una ordre militar|Un fet passat|Una pregunta|Hauries de és una recomanació.
Completa: «No ho ___ mai».|oblidis|oblida|oblidaves|oblidaràs|L’imperatiu negatiu empra subjuntiu.
Què vol dir «benestar»?|Estat de satisfacció física o emocional|Pressa|Obligació|Cansament|És sentir-se bé.
Quina frase és una prohibició?|No et perdis dins el teu desvari.|Fes una pausa.|Mira el camí.|Prioritza el teu benestar.|No et perdis és un imperatiu negatiu.`],
'el-patro-que-flueix':['El patró que flueix','B1',`Quina terminació es repeteix en «serveix» i «ofereix»?|-eix|-ava|-arà|-ut|La terminació -eix apareix en aquestes formes de present.
Quina és la forma de tercera persona de servir?|Serveix|Servim|Serveixo|Serviu|Ell serveix.
Completa: «Ell sempre ___ ara» (oferir).|ofereix|oferava|ofereixen|oferir|Ofereix correspon a ell.
Quin mot és l’infinitiu de «creix»?|Créixer|Creixar|Creixent|Creixia|Créixer és la forma d’infinitiu.
Quina forma correspon a «ells», del verb servir?|Serveixen|Serveix|Servim|Servia|Ells serveixen.
Què significa «flueix»?|Circula o avança amb facilitat|S’atura|Desapareix|Es trenca|Fluir és moure’s o desenvolupar-se amb continuïtat.
Quina forma és present d’indicatiu?|Afegeix|Afegirà|Afegia|Afegit|Afegeix pot ser tercera persona del present.
Completa: «La idea s’___» (enriquir).|enriqueix|enric|enriquiran|enriquia|S’enriqueix és present.
Quina paraula no acaba amb -eix?|Sap|Coneix|Creix|Serveix|Sap prové del verb saber.
Quin és el missatge didàctic de la cançó?|Reconèixer patrons verbals|Aprendre nombres|Practicar el passat|Aprendre articles|El ritme ajuda a recordar formes.`],
'el-cami-trobaras':['El camí trobaràs','A2–B1',`Quin temps verbal domina la tornada?|Futur|Imperfet|Present de subjuntiu|Perfet|Trobaràs, veuràs i podràs són futurs.
Completa: «Demà tu ___» (créixer).|creixeràs|creixies|creixes|creixis|La terminació -às indica futur de tu.
Quina és la primera persona plural de «viatjaré»?|Viatjarem|Viatjareu|Viatjaran|Viatjaria|Nosaltres viatjarem.
Què significa «llar»?|Casa o lloc on vivim|Camí|Muntanya|Estrella|Construir una llar és establir una casa.
Qui parla amb el narrador quan era petit?|La mare|Un mestre|Un veí|Un metge|La primera estrofa menciona la mare.
Què significa «el futur no el sabem pas»?|No podem saber què passarà.|El futur ja és conegut.|No existeix el futur.|El futur és passat.|Pas reforça la negació.
Quin és el futur de poder per a tu?|Podràs|Pots|Podies|Puguis|Tu podràs és un futur irregular.
Completa: «Tu i jo ___ una llar».|construirem|construireu|construiran|construïa|Tu i jo equival a nosaltres.
Què significa «mirar enrere» en sentit figurat?|Tornar mentalment al passat|Mirar cap al cel|Anar al mercat|Tancar els ulls|El passat és l’espai simbòlic que deixem.
Quina actitud transmet la cançó?|Esperança davant el futur|Fatalisme|Indiferència|Enuig|El futur és incert, però la veu l’afronta amb esperança.`],
'les-hores-com-a-flors':['Les hores com a flors','A2–B1',`Quin temps verbal domina els records?|Imperfet|Futur|Imperatiu|Present|Cantava, reies i somiàvem són imperfets.
Completa: «Jo ___ cada matí» (cantar).|cantava|cantaré|canto|cantat|Cantava expressa una acció habitual passada.
Què significa «queien»?|Anaven cap avall|Pujaven|Cantaven|Corrien|Queien és l’imperfet de caure.
Quina forma és de primera persona plural?|Érem|Era|Eres|Eren|Érem correspon a nosaltres.
Completa: «Vosaltres ___ amb molt d’amor».|veníeu|veníem|venien|venia|Veníeu correspon a vosaltres.
Quin és l’infinitiu de «reies»?|Riure|Reiar|Reure|Riar|Reies és una forma del verb riure.
Quin contrast hi ha al final entre «t’estimava» i «t’estimo»?|Passat i present|Present i futur|Dos futurs|Dos imperatius|T’estimava situa l’amor abans i t’estimo ara.
Què expressa «les hores com a flors»?|Una comparació|Una ordre|Una pregunta|Una enumeració|Com a flors crea una imatge poètica.
Quina emoció domina els records?|Nostàlgia afectuosa|Enveja|Fúria|Por extrema|S’evoquen moments dolços del passat.
Què vol dir «de tot cor»?|Amb sinceritat i intensitat|Sense interès|A mitjanit|Amb pressa|L’expressió significa plenament, amb sentiment.`],
'entre-ahir-i-avui':['Entre ahir i avui','A2',`Quin temps és «vaig cantar»?|Passat perifràstic|Imperfet|Futur|Present|Vaig + infinitiu forma el passat perifràstic.
Quin temps és «he cantat»?|Perfet d’indicatiu|Imperatiu|Futur|Imperfet|He + participi forma el perfet.
Quina paraula indica el dia anterior?|Ahir|Avui|Demà|Ara|Ahir és abans d’avui.
Completa: «Ahir ___ estudiar».|vaig|he|soc|estic|Vaig estudiar és passat perifràstic.
Completa: «Avui he ___».|treballat|treballar|treballaré|treballava|Haver requereix el participi treballat.
Quina forma és el participi de fer?|Fet|Fer|Feia|Faig|He fet és el perfet de fer.
Què significa «afany»?|Esforç o ànsia|Descans|Por|Oblit|Afany expressa esforç o interès intens.
Quina expressió indica una situació acabada abans d’avui?|Ahir vaig comprar fruita.|Demà compraré fruita.|Ara compro fruita.|Vull comprar fruita.|Ahir situa l’acció en el passat.
Què substitueix «ho» en «ho he fet»?|Allò que he fet|Una persona|Un lloc|Una hora|Ho representa una acció o cosa neutra.
Quin objectiu gramatical té la cançó?|Distingir dos temps del passat|Practicar el subjuntiu|Aprendre el futur|Practicar l’imperatiu|Contrasta vaig fer i he fet.`],
'raco-felic':['Racó feliç','B1–B2',`Quin temps és «volguessis»?|Imperfet de subjuntiu|Present d’indicatiu|Futur|Perfet|Volguessis és una forma hipotètica de voler.
Quin temps és «t’acompanyaria»?|Condicional|Imperatiu|Imperfet|Present|Acompanyaria expressa una conseqüència hipotètica.
Completa: «Si poguéssim aturar el temps, ___ aquí».|ens quedaríem|ens quedam|ens quedàrem|ens quedàvem|Una conseqüència hipotètica admet el condicional.
Què significa «fer el salt» figuradament?|Prendre una decisió important|Caure a terra|Pujar una escala|Fer esport|És una metàfora d’atrevir-se a actuar.
Què expressa «t’agafaria la mà»?|Suport i proximitat|Rebuig|Indiferència|Desconfiança|El gest indica acompanyament.
Quina forma és primera persona plural del condicional?|Ballaríem|Ballaria|Ballaríeu|Ballarien|Nosaltres ballaríem.
Completa: «Si tot ___ possible...»|fos|és|serà|seria|Fos és imperfet de subjuntiu de ser.
Quin és el significat de «racó»?|Lloc petit o apartat|Objecte rodó|Vent fort|Camí llarg|Un racó pot simbolitzar intimitat.
Quina paraula expressa possessió a «el meu cor»?|Meu|El|Cor|Sempre|Meu és un possessiu de primera persona.
Quin tema domina?|L’amor i el desig de compartir|La por al mar|El treball agrícola|La competició|La veu imagina un futur compartit.`],
'sostre-d-estels':['Sostre d’estels','B1–B2',`Quin mode verbal domina després de «Vull que»?|Subjuntiu|Indicatiu|Imperatiu|Infinitiu|Vull que introdueix un desig amb subjuntiu.
Completa: «Vull que tu ___ a prop».|vinguis|vens|vindràs|venies|La forma de subjuntiu de venir és vinguis.
Quina forma és subjuntiu de tenir?|Tinguis|Tens|Tindràs|Tenies|Tinguis correspon al subjuntiu de tu.
Completa: «Espero que ___ el pas».|facis|fas|faràs|feies|Esperar que exigeix aquí el subjuntiu.
Què significa «anhels»?|Desitjos intensos|Obligacions|Malalties|Deutes|Anhel és un desig profund.
Quina paraula s’escriu correctament?|Desig|Desitg|Dessig|Desich|La grafia normativa és desig.
Què expressa «un camí pla» figuradament?|Un futur sense obstacles|Una muntanya difícil|Un carrer desconegut|Una nit llarga|Camí pla suggereix facilitat.
Quin verb és «puguin»?|Poder|Posar|Pujar|Pregar|Puguin és subjuntiu de poder, plural.
Quina interpretació té «sostre d’estels»?|Una imatge de somnis i possibilitats|Una teulada literal de metall|Una tempesta|Una gàbia|El sostre d’estels és una imatge poètica.
Quin és el to de la lletra?|Desitjos i esperança|Sarcasme|Ordres burocràtiques|Crítica política|La veu expressa desitjos per a una altra persona.`],
'emporda-mai-no-dorm':['L’Empordà mai no dorm','B1–B2',`Quin vent és central en la cançó?|Tramuntana|Xaloc|Llebeig|Ponent|La tramuntana és el vent del nord que modela el paisatge.
Què és el suro?|Escorça de l’alzina surera|Una pedra|Una herba|Un vent|El suro s’obté de l’escorça de l’alzina surera.
Què és un recer?|Un lloc protegit del vent|Una badia|Una carretera|Un camp|Recer significa protecció.
Quin recurs hi ha a «el jou del vent»?|Metàfora|Enumeració|Pregunta|Hipèrbole numèrica|El vent sembla una força que sotmet els arbres.
Quina categoria té «velles» a «oliveres velles»?|Adjectiu|Verb|Adverbi|Pronom|Qualifica oliveres.
Quina forma és l’imperfet de «s’atura»?|S’aturava|S’aturarà|S’ha aturat|Es va aturar|S’aturava és imperfet.
Quina funció té «ho» a «tot ho esborra»?|Complement directe|Subjecte|Complement de lloc|Complement indirecte|Ho representa allò que el vent esborra.
Què significa «s’arrecera»?|Es posa a cobert|S’allunya|Es despulla|S’enfila|Arrecerar-se és cercar protecció.
Quina forma és el femení de gruixut?|Gruixuda|Gruixuta|Gruisuda|Gruixuida|Una paret gruixuda.
Què suggereix el títol?|Una terra sempre viva|Que ningú no dorm|Que no hi ha nit|Que el vent ha desaparegut|La personificació expressa identitat i vitalitat.`],
'murs-de-paper':['Murs de paper','B2–C1',`Quin contrast suggereix el títol?|Barreres polítiques enfront de vincles culturals|El paper és més fort que la pedra|Les fronteres només són físiques|La muntanya és de paper|El mur de paper simbolitza divisions imposades.
Què significa «esquinçades»?|Estripades violentament|Protegides|Cosides|Enfortides|Esquinçar és trencar o estripar.
Què representa «l’arrel» figuradament?|L’origen i la continuïtat|Una frontera administrativa|Una signatura|Un cim|L’arrel remet als vincles profunds.
Què suggereix «tractats de paper net»?|El contrast entre formalitat i patiment|La qualitat del paper|Una festa|La fi de tota memòria|La pulcritud formal contrasta amb les conseqüències humanes.
Què és un «batec»?|Un moviment del cor|Un document|Un camí|Una muntanya|Figuradament pot representar vitalitat.
Què transmet «la muntanya guarda el nostre vell secret»?|El paisatge conserva la memòria|La muntanya parla literalment|El secret ja no existeix|El paisatge és irrellevant|La personificació converteix la muntanya en dipositària de memòria.
Quin recurs hi ha a «Vallespir és batec»?|Metàfora|Pregunta|Onomatopeia|Antítesi|El territori s’identifica amb una pulsació vital.
Quina paraula significa absència de record?|Oblit|Arrel|Cim|Tractat|Oblit s’oposa a memòria.
Quin any apareix a la lletra?|1659|1492|1714|1936|La data evoca la divisió històrica que qüestiona la cançó.
Quina lectura resumeix millor la lletra?|La identitat i els vincles poden persistir malgrat una frontera.|Els tractats eliminen sempre tota cultura.|El paisatge no té memòria.|La llengua és una qüestió exclusivament individual.|La lletra defensa la continuïtat cultural i la memòria compartida.`],
'paradis-sense-duty-free':['Paradís sense duty free','B2–C1',`Què qüestiona el rap?|La conversió de les illes en un producte turístic|La necessitat de parlar llengües|La història marítima|El valor de l’agricultura|El rap examina els costos del model turístic.
Què posa en relleu «Aigua escassa, piscines plenes»?|El conflicte pels recursos|L’abundància d’aigua|Un problema gramatical|La bellesa de les piscines|Contrasta dues maneres d’utilitzar un recurs limitat.
Quin recurs retòric predomina en «Elit global, lluita local»?|Antítesi|Onomatopeia|Pregunta|Eufemisme|Global i local estableixen un contrast de poder.
Què vol dir «cruïlles» figuradament?|Llocs de contacte i intercanvi|Illes deshabitades|Murs tancats|Camins sense sortida|Les illes tenen una història de trobades.
Quina connotació té «venedors de paradís»?|Crítica a la comercialització del territori|Felicitació als pagesos|Neutralitat meteorològica|Elogi de la publicitat|La metàfora presenta el territori com un producte.
Què evoca la imatge de les oliveres antigues?|Memòria col·lectiva|Modernitat tecnològica|Trànsit urbà|Oblit voluntari|Les oliveres vinculen paisatge i història.
Què significa «resilient»?|Capaç de resistir i recuperar-se|Fràgil sense remei|Indiferent|Invariable per obligació|Resiliència és capacitat de resistència i adaptació.
Quin missatge transmet el títol «sense duty free»?|El paradís té costos socials i ambientals.|Tots els productes són gratuïts.|El turisme no genera cap cost.|Cal comprar a l’aeroport.|El joc de paraules qüestiona un paradís sense conseqüències.
Quin contrast hi ha entre «baixos» i «oliveres»?|El soroll de festa i una memòria persistent|Dos instruments musicals|Dues espècies d’arbre|Dos preus|La vida local persisteix sota la imatge turística.
Quina lectura és més matisada?|La promoció turística pot ocultar desigualtats.|Tot visitant és culpable.|La història de les illes no té importància.|Només importen els impostos.|El rap contraposa les aparences i les tensions socials.`],
'el-vei-que-va-guanyar-la-loteria':['El veí que va guanyar la loteria','A2–B1',`Què li ha passat al veí?|Ha guanyat la loteria.|Ha perdut la feina.|Ha trobat un tresor al mar.|Ha venut el barri.|El títol explica l’esdeveniment.
Què significa «quina sort!»?|Una expressió d’alegria per un fet favorable|Una queixa|Una ordre|Un comiat|Sort indica fortuna.
Què vol dir «el seu cor és molt gran»?|És generós.|És alt.|Està malalt.|Té por.|És una metàfora de la generositat.
Què significa «un somni fet realitat»?|Un desig que s’ha complert|Un malson|Un record oblidat|Una promesa impossible|Fer realitat és aconseguir allò desitjat.
Quin temps és «va guanyar»?|Passat perifràstic|Present|Imperfet|Futur|Va + infinitiu forma el passat perifràstic.
Quin temps és «viurà»?|Futur|Imperfet|Present|Condicional|Viurà és futur de viure.
Què significa «tothom»?|Totes les persones|Ningú|Només els amics|Una persona|Tothom equival a tota la gent.
Quin és el participi de guanyar?|Guanyat|Guanyant|Guanyarà|Guanyava|Ha guanyat usa el participi guanyat.
Quina actitud té el veí envers el barri?|Vol ajudar-hi.|Vol abandonar-lo sempre.|No li interessa.|Vol tancar-lo.|La tornada diu que vol ajudar a tothom.
Què expressa «El barri viurà millor»?|Una esperança de millora compartida|Que abans era millor|Que desapareixerà|Que el veí marxarà|El futur expressa una millora col·lectiva.`],
'un-amic-al-llac-daurat':['Un amic al llac daurat','A2–B1',`Quin animal protagonitza la cançó?|Un aneguet|Un cavall|Un ca|Un moix|La història segueix un aneguet.
Com se sent al principi?|Abandonat|Furiós|Triomfant|Cansat de jugar|Vol trobar un amic perquè se sent sol.
Què significa «estany»?|Una extensió d’aigua|Una muntanya|Un desert|Una casa|Un estany és una extensió d’aigua més petita que molts llacs.
Què significa «a poc a poc»?|Lentament|De cop|De pressa|Mai|Expressa lentitud.
Què cerca l’aneguet?|Un bon amic|Una moneda|Una escola|Una ciutat|La seva necessitat és trobar companyia.
On troba els seus iguals?|En un llac de l’Empordà|En una gran ciutat|Al desert|A la mar oberta|La lletra situa l’encontre en un llac de l’Empordà.
Què significa «joia»?|Alegria|Tristesa|Enuig|Por|Joia és una alegria intensa.
Quina forma és imperativa a «Vola lliure»?|Vola|Volava|Volarà|Volant|Vola és una exhortació.
Què representa el reflex a l’aigua?|L’acceptació d’un mateix|Un enemic|Una tempesta|Una frontera|L’aneguet es reconeix i somriu.
Quina és la idea final?|L’amistat i la pertinença ajuden a ser feliç.|Cal viure sempre sol.|Els amics són un obstacle.|La tristesa no canvia mai.|La història acaba amb amistat i felicitat.`],
'set-camins-de-llum':['Set camins de llum','B1',`Què ha passat abans que surti l’arc de Sant Martí?|Hi ha hagut un temporal.|Hi ha hagut neu.|Hi ha hagut un incendi.|Hi ha hagut una festa.|El carrer encara brilla amb l’aigua del temporal.
Què són els «set camins de llum»?|Els colors de l’arc de Sant Martí|Set carrers|Set muntanyes|Set llums elèctrics|La imatge representa l’arc de Sant Martí.
Què significa «claror»?|Llum|Foscor|Soroll|Fred|Claror indica lluminositat.
Què significa «de sobte»?|Inesperadament|A poc a poc|Sempre|Mai|De sobte introdueix un canvi brusc.
Quin és el participi de passar?|Passat|Passarà|Passant|Passava|Hem passat és perfet amb participi.
Quina forma de futur apareix a «es quedarà»?|Quedarà|Quedava|Queda|Quedat|Quedarà és tercera persona del futur.
Què significa «fondre» en el context dels colors?|Desaparèixer gradualment|Fer més soroll|Augmentar el pes|Tornar-se pedra|Els colors es dilueixen després del fenomen.
Què uneix la gent de l’avinguda?|La contemplació de l’arc de Sant Martí|Una competició|Una discussió|Una obligació|La gent mira amunt i oblida les presses.
Quin recurs expressiu hi ha a «una carícia de colors»?|Metàfora|Pregunta|Ordre|Repetició literal|Els colors es presenten com una carícia.
Què persisteix quan desapareixen els colors?|El record de la llum|El temporal|La foscor permanent|El soroll|La memòria del moment queda dins la veu poètica.`],
'mes-amunt-que-el-vent':['Més amunt que el vent','B1–B2',`Quin desig expressa la veu al principi?|Deixar enrere les pors|Tornar a la ciutat|Aturar el temps|Evitar el mar|La primera estrofa parla de deixar les pors.
Què representa volar?|Llibertat|Immobilitat|Obligació|Oblit de la llengua|Volar és una metàfora d’alliberament.
Què significa «horitzó»?|Línia aparent entre cel i terra o mar|Una roca|Una casa|Un núvol|L’horitzó és també una imatge de possibilitats.
Quin pronom és «em» a «l’aire em crida»?|Pronom feble|Article|Adjectiu|Conjunció|Em es refereix a la primera persona.
Quin temps és «s’allunya»?|Present d’indicatiu|Futur|Imperfet|Perfet|S’allunya descriu un procés present.
Quina expressió indica que el passat no el limita?|No hi ha pes que em lligui al passat.|La terra ja es fa petita.|Miro el mar intens.|Sento la cançó.|El pes simbolitza un lligam que es trenca.
Quin mode té «lligui»?|Subjuntiu|Indicatiu|Imperatiu|Infinitiu|Lligui és subjuntiu de lligar.
Què significa «indrets»?|Llocs|Records|Persones|Vents|Un indret és un lloc determinat.
Quin recurs hi ha a «soc un ocell»?|Metàfora|Enumeració|Interrogació|Onomatopeia|La veu s’identifica amb un ocell lliure.
Quin és el tema principal?|L’alliberament personal|La descripció d’una ciutat|El turisme|La nostàlgia sense esperança|La lletra transforma el vol en un símbol de llibertat.`]
};

const make=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e};
function mount(key,pane){
 const data=bank[key];if(!data)return false;
 const rows=data[2].trim().split('\n').map(r=>r.split('|'));
 if(rows.length!==10||rows.some(r=>r.length!==6||r.some(x=>!x)))return false;
 let count=0,correct=0;
 const render=()=>{
  count=correct=0;pane.replaceChildren();
  pane.append(make('h2','vc-q-title','Quiz de la cançó'),make('p','vc-q-sub','Escolta, tria una resposta i revela-la.'));
  const bar=make('div','vc-q-progress'),score=make('span'),progress=make('progress');score.setAttribute('role','status');progress.max=rows.length;progress.setAttribute('aria-label','Preguntes corregides');bar.append(score,progress);pane.append(bar);
  const result=make('div','vc-q-result');result.setAttribute('role','status');
  const refresh=()=>{score.textContent='Encerts: '+correct+'/'+rows.length+' · Corregides: '+count+'/'+rows.length;progress.value=count;result.hidden=count!==rows.length;result.textContent='Resultat final: '+correct+'/'+rows.length};
  rows.forEach(([prompt,answer,d1,d2,d3,explain],i)=>{
   const section=make('section','vc-q-card'),h=make('h3','',String(i+1)+'. '+prompt);h.id='vc-q-'+i;section.append(h);
   const fs=make('fieldset','vc-q-options');fs.setAttribute('aria-labelledby',h.id);
   const right=(i*3+key.length)%4,opts=[d1,d2,d3];opts.splice(right,0,answer);
   const inputs=[],labels=[],reveal=make('button','vc-q-reveal','Revela la resposta'),fb=make('div','vc-q-feedback');
   reveal.type='button';reveal.disabled=true;fb.hidden=true;fb.setAttribute('role','status');
   opts.forEach((opt,j)=>{const label=make('label'),input=make('input');input.type='radio';input.name='vc-q-choice-'+i;input.value=String(j);input.onchange=()=>reveal.disabled=false;label.append(input,make('span','',opt));fs.append(label);inputs.push(input);labels.push(label)});
   reveal.onclick=()=>{const selected=inputs.findIndex(x=>x.checked);if(selected<0||reveal.disabled)return;count++;const ok=selected===right;if(ok)correct++;inputs.forEach(x=>x.disabled=true);labels[right].classList.add('vc-q-correct');if(!ok)labels[selected].classList.add('vc-q-wrong');fb.textContent=(ok?'✓ Molt bé! ':'Resposta correcta: '+answer+'. ')+explain;fb.hidden=false;reveal.disabled=true;reveal.textContent='Resposta revelada';refresh()};
   section.append(fs,reveal,fb);pane.append(section);
  });
  const reset=make('button','vc-q-reset','Torna a començar');reset.type='button';reset.onclick=()=>{render();pane.scrollTop=0};pane.append(result,reset);refresh();
 };render();return true;
}
window.VidCatalaSongQuiz={mount,keys:Object.keys(bank)};
})();