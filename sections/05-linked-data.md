# Linked Data-integratie

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt hoe het profiel wordt opgenomen in het bredere Linked Data-speelveld, op Nederlands, Europees en internationaal niveau.
</div>

**Baseline.** [[ODRL-VOCAB]]: de ODRL-namespace en het profielmechanisme; [[ODRL-PROFILE-BP]].

<div class="issue" title="[34] Inbreng werksessie 6 oktober 2026">

- Gelokaliseerde labels en definities: @nl verplicht; @en of ontbrekend aanbevolen (voorbereid)
- Groepering via SHACL: selectie/beperking shape idioom (voorbereid)
- rightOperand als DatatypeProperty: IRI's toestaan; agenderen voor ODRL 3 (voorbereid)

</div>

## Ontologie en namespace {#ld-ontologie}

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komen de ontologie met de eigen termen van het profiel, de namespace waarin die wordt gepubliceerd en het URI-patroon.
</div>

<div class="issue" title="[35] Ontologie">
Het profiel definieert eigen termen, zoals `apnl:conformsToPolicy` en `apnl:Verwerkingsverzoek`, en krijgt daarom een ontologie (werkgroep van 24 november 2026). Te bespreken: het voorvoegsel, `apnl:` of `odrl-ap-nl:`.
</div>

<div class="issue" title="[36] Namespace en URI-patroon">
De namespace `https://standaarden.overheid.nl/odrl-ap-nl/` is een werkversie. Voorstel van @Rob (overleg van 25 november 2026): publiceren onder `https://identifier.overheid.nl/`, met een eigen pad voor ODRL. Logius beheert dat domein en leidt verzoeken door tot en met dat pad. De beheerder van het profiel bouwt zelf de resolver voor alles daarachter. @Rob stemt het voorstel af binnen Logius.

Het URI-patroon volgt uit de klassen die het profiel hanteert. Te bespreken: of het patroon aansluit op wat andere overheidsprojecten hanteren.
</div>

## Eigenaarschap van vocabulaires en waardelijsten

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt de voorkeursladder voor elke term die het profiel nodig heeft: eerst een bestaand vocabulaire vinden, dan de term aandragen bij de verantwoordelijke beheerder, en pas als laatste redmiddel zelf een term minten.
</div>

<div class="issue" title="[37] Inbreng werksessie 6 oktober 2026">

- Eigenaarschap van waardelijsten (AANDACHTSPUNT)
- Principes(lijst?): zoeken / aandragen / zelf
- Ontologieen hergebruiken of zelf definieren (voorbereid)
- Voorkeursladder als opening van dit hoofdstuk: bestaand vocabulaire vinden, vocabulaire aandragen bij de verantwoordelijke, zelf minten als last resort

</div>

## Integratie in DCAT-AP-NL {#ld-dcat-ap-nl}

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt de verwijzing vanuit een DCAT-AP-NL-record naar de policyset (het makkelijke deel) en hoe de verwezen beleidsdata bij harvesting wordt meegenomen (het moeilijke deel).
</div>

**Baseline.** [[DCAT-AP-NL]] en [[DCAT-3]] §6.4.22 (`odrl:hasPolicy`).

<div class="issue" title="[38] Inbreng werksessie 6 oktober 2026">

- DCAT-AP-NL
- (SKOS / SBB) → DCAT voor catalogusbeschrijving
- Stelselcatalogus
- Vindbaarheid van beleid: Koppeling vanuit DCAT-AP-NL-record? (bij 4.5 Assets, voorbereid)
- DCAT-AP-NL: omschrijven hoe DCAT het beleid ook fysiek kan vinden? hasPolicy toevoegen op DataService? (voorbereid)

</div>

<div class="issue" title="[39] Plaats van odrl:hasPolicy">
[[DCAT-AP-NL]] 3.0 kent `odrl:hasPolicy` alleen op de distributie (paragraaf 4.2.12): optioneel en ten hoogste één. Twee wensen wijken daarvan af.

- [[DSP]] verplicht een policy op de dataset en staat haar toe op de distributie (bevinding van Rens, 20 november 2026). Beleid op de dataset is daar het algemene beleid. Beleid op de distributie bevat de gebruiksvoorwaarden voor één vorm van ontsluiting.
- Het Federatief Datastelsel wil de policy ook op de dataservice.

Stand: de uitbreiding van `odrl:hasPolicy` naar dataset en dataservice is internationaal bij DCAT aangevraagd. DCAT-AP-NL volgt de uitkomst.
</div>

<div class="issue" title="[40] Vindbaarheid en ontsluiting van beleid">
Open is waar gepubliceerd beleid staat en hoe een harvester het ophaalt. Uit het overleg van 18 november 2026:

- Kandidaten voor de plaats zijn data.overheid.nl, op voorwaarde dat de werkgroep een viewer levert, en de catalogus van het Federatief Datastelsel.
- OGC API Records is een kandidaat voor het koppelvlak. Een record hoeft geen geografische weergave te hebben en kan dus een policy beschrijven. Niels heeft dit nog niet onderzocht.
- De blueprint van het Data Spaces Support Centre kent meerdere patronen, waaronder een centrale catalogus en een federatieve catalogus die de bronnen harvest. Tussen de Nederlandse datastelsels is hierover nog niets afgesproken.
- Te bespreken: of dit onderwerp in het profiel hoort of in de afspraken van een stelsel. Het model en de voorzieningen eromheen zijn twee niveaus.

Met Wessel bespreken hoe de harvesters van data.overheid.nl werken.
</div>

## Nederlandse standaarden

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt welke Nederlandse standaarden en vocabulaires het profiel hergebruikt en waarvoor.
</div>

<div class="issue" title="[41] Inbreng werksessie 6 oktober 2026">

- NL-SBB, ook grondslagen
- NORA rollen mapping ([Rollen van organisaties bij gegevensuitwisseling](https://www.noraonline.nl/wiki/Rollen_van_organisaties_bij_gegevensuitwisseling), met per rol een mapping naar DCAT-AP-NL 3.0; zie ook [Rollen binnen gegevensmanagement](https://www.noraonline.nl/wiki/Rollen_binnen_gegevensmanagement))
- CPRMV (regels.overheid.nl, ext. op CPSV-AP) (voorbereid)
- AuthZEN: `apnl:conformsToPolicy` operator definieren (bij 4.6 Constraints en refinements, voorbereid)

</div>

<div class="issue" title="[42] Register van verwerkingsactiviteiten en logboek dataverwerkingen">
Uit de werkgroep van 24 november 2026. Het register van verwerkingsactiviteiten beschrijft verwerkingen op het niveau van de activiteit. Toegangsbeleid in ODRL zit daar vaak boven. Het logboek dataverwerkingen verwijst per verwerking naar zo'n activiteit. Te bespreken: of het profiel beschrijft hoe een regel naar een verwerkingsactiviteit verwijst, zodat beleid, register en logboek op elkaar aansluiten.
</div>

### TOOI

[[TOOI]] (Thesauri en Ontologieën voor Overheidsinformatie, KOOP) levert de identifiers van overheidsorganisaties en de begrippenschema's waarnaar het profiel verwijst. De registers en schema's staan in [[[#reg-tooi]]].

## Europese standaarden

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt de aansluiting op de Europese vocabulaires en kaders.
</div>

<div class="issue" title="[43] Inbreng werksessie 6 oktober 2026">

- ELI Legal Resource
- EU LD benoemen: CPSV / RM(?), CCCEV / VC(?)
- CCCEV: odrl:Constraint != m8g:Constraint; VC-formaat lenen? (voorbereid)
- Verifiable Credentials
- Data Privacy Vocabulary (GDPR; W3C-kern met EU-extensies)
- DPV voor doel/grondslag-semantiek (voorbereid)

</div>

## Internationale vocabulaires

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt welke W3C- en andere internationale vocabulaires het profiel hergebruikt.
</div>

**Baseline.** Vocabulaires die [[ODRL]] 2.2 al hergebruikt: rdf, rdfs, xsd (fundament en datatypes), dct en skos (metadata en termdefinities: `dct:title`, `dct:creator`, `dct:issued`, `dct:modified`, `dct:replaces`, `dct:isReplacedBy`, `skos:definition`, `skos:note`), vcard en foaf (partijen en typen); daarnaast de W3C-vocabulaires org (`org:Role`) en prov ([[PROV-O]]).

<div class="issue" title="[44] Inbreng werksessie 6 oktober 2026">

- DQV / PROV
- DQV: verdieping met externe experts
- prov:hadRole

</div>

## Vocabulairekeuze per begrip

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt per begrip uit het informatiemodel welke term uit welk vocabulaire het draagt.
</div>

<div class="issue" title="[45] Inbreng werksessie 6 oktober 2026">

- Herkomst: `prov:hadPrimarySource` naar het besluit/de wet (bij 4.1 Policy, voorbereid)
- `odrl:uid` identifier (bij 4.1 Policy, voorbereid)
- Aanbod -> Verzoek -> Overeenkomst relaties: `prov:wasDerivedFrom` of `apnl:___` (bij 4.2 Offer, Request en Agreement, voorbereid)
- Rol: `org:Role` ? (bij 4.3 Partijen, voorbereid)
- Doelgroep: `apnl:....` ? (bij 4.3 Partijen, voorbereid)
- Technische/organisatorische realisatie: dpv:OrganizationalMeasure dpv:TechnicalMeasure (bij 4.4 Regels, voorbereid)
- Doelbinding: `odrl:purpose` naar `dpv:Purpose` (bij 4.6 Constraints en refinements, voorbereid)
- Kanaal/verstrekkingsvorm: `odrl:deliveryChannel` -> ?? (bij 4.6 Constraints en refinements, voorbereid)

</div>
