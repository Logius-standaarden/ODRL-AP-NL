# Inleiding

**Baseline.** [[ODRL]] 2.2.

## Doel

ODRL (Open Digital Rights Language) biedt een gestandaardiseerde, machine-leesbare taal voor het eenduidig beschrijven van rechten, beperkingen en verplichtingen met betrekking tot digitale content, gegevens en services.

ODRL-AP-NL definieert een applicatieprofiel op ODRL waarmee gegevensaanbieders en -afnemers toegangsbeleid voor gegevensverwerkingen bij het uitvoeren van publieke taken eenduidig kunnen omschrijven en beschikbaar maken.

## Doelgroep

Nederlandse overheden (Rijk, provincies, gemeenten en waterschappen) en instellingen uit de (semi-)publieke sector.

## Scope

Het profiel gaat over toegangsbeleid voor [=gegevensverwerkingen=] bij het uitvoeren van [=publieke taken=].

ODRL-AP-NL is een applicatieprofiel en geen domeinprofiel in de zin van [[ODRL-PROFILE-BP]]. Het bevat richtlijnen en vocabulaires voor het vastleggen van dit beleid in ODRL. Daaronder vallen overheidsbrede patronen ([[[#informatiemodel]]]) en richtlijnen voor domeinprofielen.

De aansluiting op andere modellen en vocabulaires, waaronder [[DCAT-AP-NL]], staat in [[[#linked-data]]].

Buiten de scope vallen de domeinprofielen zelf en de inhoud van het beleid. Beleid met een ander onderwerp dan gegevensverwerking valt ook buiten de scope: de aanspraak op een overheidsvoorziening, de toegang tot fysieke objecten en normen voor datakwaliteit. Voor het eerste kan [[CCCEV]] worden gebruikt, voor het laatste [[DQV]].

<div class="issue" title="[2a] Patroon: medewerker in organisatie en afdeling">
Beleid kan gebruikt worden om een concept uit te drukken als "medewerker van afdeling X met rol Y". Mogelijk kan hier, net zoals voor doelgroepen als PartyCollection met refinements, een vergelijkbare structuur voor ontwikkeld worden.
</div>

<div class="issue" title="[2b] Patroon: doelbinding">
Veel toegangsbeleid binnen de overheid wordt beperkt tot een gegeven doelbinding. Hier kan ook een standaardpatroon voor ontwikkeld worden; waarschijnlijk door een leftOperand voor dpv:Purpose te definiëren.
</div>

## Delta-principe

## Niveaus van toegangsbeleid {#niveaus}

*Niet normatief.*

Toegangsbeleid bestaat op meerdere niveaus. Het niveau volgt uit het object waartoe toegang wordt verleend.

| Niveau | Object | Vraag die het beleid beantwoordt | Voorbeeld |
| --- | --- | --- | --- |
| Dataset | een dataset uit een catalogus [[DCAT-AP-NL]] | onder welke voorwaarden krijgt een afnemer de dataset, en welke beperkingen gelden voor het gebruik | de systematische verstrekking uit de BRP |
| Informatiemodel | objecttypen, attributen en relaties binnen de dataset | wat mag een afnemer binnen de dataset | de gegevens in de bijlagen van een autorisatiebesluit |
| Applicatie | een API of gebruikersinterface, met operaties en velden | welke gebruiker krijgt in welke context welke operatie en welke velden | het beleid dat een Policy Decision Point uitvoert, zie [[[#im-technisch-beleid]]] |

Het informatiemodelniveau beschrijft de gegevens los van de techniek. Het applicatieniveau beschrijft de technische toegang. Dat niveau kan zich herhalen: in een keten heeft elke schakel eigen applicatiebeleid. Beleid op het applicatieniveau autoriseert op operaties of functies. Welke gegevens die opleveren, volgt uit het informatiemodelniveau.

<div class="note" title="Datastelsels">
Beleid voor toetreding tot een datastelsel valt buiten de scope. Een datastelsel is in dit profiel geen doelobject van beleid. De voorwaarden van een datastelsel kunnen wel als samenhangende set van toestemmingen, verboden en verplichtingen worden gepubliceerd. Beleid op een dataset hergebruikt die regels.
</div>

<div class="issue" title="[5] Relatie tussen de niveaus en MIM">
Er is nog niet vastgelegd hoe beleid op een lager niveau verwijst naar het beleid op het niveau erboven waarbinnen het geldt, en hoe de objecten van de niveaus aan elkaar hangen. Dit zou met `prov:wasDerivedFrom` kunnen gebeuren, maar dat heeft ook overlap met versionering.
</div>

<div class="issue" title="[6] Relatie met MIM">
In de gesprekken bleek dat er een sterke koppeling lijkt te zijn tussen de genoemde niveaus en MIM-niveaus.
Er moet nog verkend worden met MIM-specialisten of die koppeling echt één op één standhoudt. Het toekomstbeeld van niveaus die direct vertaald kunnen worden naar MIM-modellen op de corresponderende niveaus werd als waardevol gezien.
</div>

## Levenscyclus van toegangsbeleid {#levenscyclus}

Het profiel stelt eisen aan de levenscyclus van toegangsbeleid. De totstandkoming verloopt via een aanbod, een verzoek en een overeenkomst, zie [[[#im-beleidssoorten]]]. De eisen aan versies van beleid en aan de periode waarin een versie geldt, staan in [[[#im-versies]]].

De fase in de totstandkoming staat los van het niveau uit [[[#niveaus]]]. Een aanbod op een dataset is een eerdere fase dan een overeenkomst op die dataset, geen hoger niveau.
