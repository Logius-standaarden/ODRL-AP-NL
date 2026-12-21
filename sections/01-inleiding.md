# Inleiding

**Baseline.** [[ODRL]] 2.2.

## Doel

ODRL (Open Digital Rights Language) biedt een gestandaardiseerde, machine-leesbare taal voor het eenduidig beschrijven van rechten, beperkingen en verplichtingen met betrekking tot digitale content, gegevens en services.

ODRL-AP-NL definieert een applicatieprofiel op ODRL waarmee gegevensaanbieders en -afnemers toegangsbeleid voor gegevensverwerkingen bij het uitvoeren van publieke taken eenduidig kunnen omschrijven en beschikbaar maken.

<div class="note" title="Placeholder">
Relatie met 'gewone' ODRL profielen expliciet maken. We zeggen nu applicatieprofiel omdat we expliciet niet een overheidsdomein definiëren. (Maar suggereren wel hoe je dat zou moeten willen doen)
</div>

## Doelgroep

Nederlandse overheden (Rijk, provincies, gemeenten en waterschappen) en instellingen uit de (semi-)publieke sector.

## Scope

Het profiel gaat over toegangsbeleid voor gegevensverwerkingen bij het uitvoeren van publieke taken.

Gegevensverwerking heeft hier de brede betekenis die de AVG aan verwerking geeft. Raadplegen, verstrekken, combineren, archiveren en vernietigen vallen eronder, en ook een functie van een applicatie of een operatie van een API.

Publieke taken zijn de wettelijke taken van overheden en de wettelijke plichten van private organisaties, zoals onderwijsinstellingen en zorgverzekeraars. Het profiel volgt daarin de term van het Federatief Datastelsel. Publieke taken omvatten zowel de uitvoering van processen en dienstverlening als het beschikbaar maken van gegevens voor maatschappelijke opgaven, zoals analyse over meerdere datasets.

ODRL-AP-NL is een applicatieprofiel en geen domeinprofiel in de zin van [[ODRL-PROFILE-BP]]. Het bevat eisen en aanbevelingen voor het gebruik van ODRL binnen deze scope, ook voor wie een domeinprofiel opstelt.

Binnen scope:

- richtlijnen en vocabulaires voor patronen in toegangsbeleid die overheidsbreed voorkomen;
- de relatie met andere modellen, waaronder de integratie met [[DCAT-AP-NL]], zie [[[#ld-dcat-ap-nl]]];
- aanbevelingen en eisen voor domeinprofielen.

Buiten scope:

- de domeinprofielen zelf;
- de inhoud van het beleid;
- beleid met een ander onderwerp dan gegevensverwerking:
  - aanspraak op een overheidsvoorziening. Daarvoor kan [[CCCEV]] worden gebruikt;
  - toegang tot fysieke objecten;
  - normen voor datakwaliteit. Daarvoor kan [[DQV]] worden gebruikt.

<div class="issue" title="[2a] Patroon: medewerker in organisatie en afdeling">
Beleid kan gebruikt worden om een concept uit te drukken als "medewerker van afdeling X met rol Y". Mogelijk kan hier, net zoals voor doelgroepen als PartyCollection met refinements, een vergelijkbare structuur voor ontwikkeld worden.
</div>

<div class="issue" title="[2b] Patroon: doelbinding">
Veel toegangsbeleid binnen de overheid wordt beperkt tot een gegeven doelbinding. Hier kan ook een standaardpatroon voor ontwikkeld worden; waarschijnlijk door een leftOperand voor dpv:Purpose te definiëren.
</div>

## Delta-principe

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt hoe het profiel zich beperkt tot wat bovenop de baseline komt.
</div>

## Niveaus van toegangsbeleid {#niveaus}

*Niet normatief*

Toegangsbeleid bestaat op meerdere niveaus. Het niveau volgt uit het object waartoe toegang wordt verleend.

| Niveau | Object | Vraag die het beleid beantwoordt | Voorbeeld |
|---|---|---|---|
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

## Leeswijzer

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt de opbouw van dit document.
</div>
