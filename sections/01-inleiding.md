# Inleiding

**Baseline.** [[ODRL]] 2.2.

## Doel

ODRL (Open Digital Rights Language) biedt een gestandaardiseerde, machine-leesbare taal voor het eenduidig beschrijven van rechten, beperkingen en verplichtingen met betrekking tot digitale content, gegevens en services.

ODRL-AP-NL definieert een applicatieprofiel op ODRL waarmee gegevensaanbieders en -afnemers toegangsbeleid voor gegevensverwerkingen bij het uitvoeren van overheidstaken en het werken aan maatschappelijke opgaven eenduidig kunnen omschrijven en beschikbaar maken.

<div class="note" title="Placeholder">
Relatie met 'gewone' ODRL profielen expliciet maken. We zeggen nu applicatieprofiel omdat we expliciet niet een overheidsdomein definieren. (Maar suggereren wel hoe je dat zou moeten willen doen)
</div>

<div class="issue" title="Inbreng werksessie 6 oktober 2026">
- Aandachtspunt uit de sessie: het document gaat al snel diep de techniek in. Voor "anderen" moet het doel, het nut en het toepassingsgebied van het profiel goed duidelijk gemaakt kunnen worden.
</div>

## Doelgroep

Nederlandse overheden (Rijk, provincies, gemeenten en waterschappen) en instellingen uit de (semi-)publieke sector.

## Scope

Het profiel gaat over toegangsbeleid voor gegevensverwerkingen bij het uitvoeren van overheidstaken en het werken aan maatschappelijke opgaven.

Gegevensverwerking heeft hier de brede betekenis die de AVG aan verwerking geeft. Raadplegen, verstrekken, combineren, archiveren en vernietigen vallen eronder, en ook een functie van een applicatie of een operatie van een API.

Overheidstaken omvatten zowel de uitvoering van processen en dienstverlening als het beschikbaar maken van gegevens voor maatschappelijke opgaven, zoals analyse over meerdere datasets.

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

<div class="issue" title="Overheidsbrede patronen">
Werklijst van patronen waarvoor het profiel richtlijnen geeft. De lijst hoort niet in de scopetekst en wordt later samengevat uit de toevoegingen in [[[#informatiemodel]]].

- medewerker in organisatie en afdeling
- doelbinding
- juridisch brede doelgroepen (alle burgers met attributen X en Y)

</div>

<div class="issue" title="Processen en analytische gegevens">
Beide zijn nu in scope: beleid voor de uitvoering van processen en dienstverlening, en beleid voor het beschikbaar maken van gegevens voor analyse. In het overleg van 20 november 2026 is de verwachting uitgesproken dat processen op termijn een eigen soort profiel vragen. Splitsen kan later. Vervalt een van beide, dan vraagt dat afstemming met de opdrachtgevers van de deelnemers.
</div>

<div class="issue" title="Integratie met DCAT-AP-NL">
Niels Hoffmann te zijner tijd vragen om een verwijzing van DCAT-AP-NL naar ODRL-AP-NL.
</div>

<div class="issue" title="Dataspace Protocol">
@Rens: hoe komt gebruik van [[DSP]] in het profiel terug? Eerste bevindingen (20 november 2026), nog uit te werken:

- In DSP begint de totstandkoming bij een aanbod op een dataset. Een afnemer reageert met een verzoek, de partijen onderhandelen en het resultaat is een overeenkomst. DSP gebruikt daarvoor `odrl:Offer` en `odrl:Agreement`. Bij toegangsbeleid met een wettelijke basis ligt de verhouding tussen de partijen vooraf vast en volgt het beleid uit de regelgeving.
- Te beantwoorden: hoe een aanbod in de Nederlandse context tot stand komt, en of het uit regelgeving wordt afgeleid.
- DSP legt de policy op een andere plaats in de catalogus dan DCAT-AP-NL, zie [[[#ld-dcat-ap-nl]]].
- Onderhandeling met meerdere aanbieders is een mogelijke plaats voor de vraagstukken bij het combineren van bronnen.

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

Het informatiemodelniveau beschrijft de gegevens los van de techniek. Het applicatieniveau beschrijft de technische toegang. Dat niveau kan zich herhalen: in een keten heeft elke schakel eigen applicatiebeleid.

Op elk niveau kan beleid een aanbod, een verzoek of een overeenkomst zijn, zie [[[#im-totstandkoming]]].

<div class="issue" title="Stelselniveau">
Het niveau stelsel (de voorwaarden waaronder een organisatie toetreedt tot een afsprakenstelsel) is op 20 november 2026 uit de tabel gehaald en staat open. @Niels en @Rens werken een voorstel uit.

- Toetreden tot een stelsel is een lidmaatschap en geen gegevensverwerking. Daarmee valt het buiten de scope zoals die nu is verwoord.
- Een stelsel is ruimer dan één voorziening of dataset. Meerdere voorzieningen kunnen onder het beleid van één stelsel vallen. Bij de BRP vallen stelsel en dataset samen.
- Onderscheid uit het overleg: de plicht om de afspraken van het stelsel na te leven hoort in het toegangsbeleid, bijvoorbeeld als verplichting op de dataset die naar die afspraken verwijst. Het proces van toetreden is organisatorisch.
- Voor opname pleit dat het profiel dan alle niveaus dekt. Komt het niveau terug, dan beschrijft het profiel wat er op dat niveau wordt vastgelegd.

</div>

<div class="issue" title="Naam en afbakening van het applicatieniveau">
Te bespreken: de naam van het niveau en of het zowel een API als een gebruikersinterface omvat. Beleid op dit niveau autoriseert op functies of operaties. Welke gegevens daaruit komen, staat daarmee nog niet vast.
</div>

<div class="issue" title="Relatie tussen de niveaus">
Nog niet vastgelegd is hoe beleid op een lager niveau verwijst naar het beleid op het niveau erboven waarbinnen het geldt, en hoe de objecten van de niveaus aan elkaar hangen. Kandidaten: `prov:wasDerivedFrom` tussen de policies; `odrl:partOf` tussen de doelobjecten.
</div>

<div class="issue" title="Relatie met MIM">
@Rob: de niveaus informatiemodel en applicatie relateren aan de niveaus 2, 3 en 4 van [[MIM]].
</div>

<div class="issue" title="Aantekeningen uit het overleg">

1 - relatie domeinspecifieke ODRL profielen
2 -
3 -
4 - wel in scope; niet perse normatief - odrl evaluator of AuthZEN dynamiek

- Stelselniveau (RvIG aansluitvoorwaarden; Federatief Datastelsels)
- Omschrijvende policy op een publieke dataset (DCAT-AP-NL niveau)
- Voor een applicatie op echt specifieke velden/kolommen in tabellen/resultaten

</div>

## Leeswijzer

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt de opbouw van dit document.
</div>
