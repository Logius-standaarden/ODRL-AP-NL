# Constraints en refinements

**Baseline.** [[ODRL]] 2.2: de klassen Constraint en LogicalConstraint, en refinements op Action, Asset en Party.

<div class="issue" title="[29] Locatiegebonden voorwaarden">
Inbreng van Niels (18 november 2026). Voor de Green Deal Data Space zijn location policies uitgewerkt als aanvulling op de policies van [[DSP]]. Zij maken toegang afhankelijk van locatie en detailniveau: een afnemer ziet een deel van het gebied wel en een deel niet, of een deel gedetailleerd en een deel geaggregeerd. Niels heeft ze vastgelegd als OGC Building Block. Te bespreken: of het profiel hiervoor leftOperands erkent.
</div>

## Toets tegen technisch beleid {#im-technisch-beleid}

Het profiel schrijft niet voor in welke taal technisch beleid is geschreven. Dat kan een beleidstaal zijn, code in een applicatie of ODRL zelf, als een organisatie haar ODRL-beleid rechtstreeks uitvoert.

Een constraint met de operator `apnl:conformsToPolicy` koppelt een regel aan het technische beleid dat haar afdwingt. De toets zelf is de beoordeling van een verwerkingsverzoek volgens [[AUTHZEN-NLGOV]].

Het voorvoegsel `apnl:` staat voor `https://standaarden.overheid.nl/odrl-ap-nl/`. De namespace is een werkversie, zie [[[#ld-ontologie]]].

### Operator `apnl:conformsToPolicy` {#im-conformstopolicy}

`apnl:conformsToPolicy` is een `odrl:Operator` met het label "voldoet aan beleid".

Voor een constraint met deze operator geldt:

- De leftOperand MOET `apnl:verwerkingsverzoek` zijn.
- De rightOperand MOET verwijzen naar technisch beleid.
- De constraint is vervuld als de beoordeling van het verwerkingsverzoek tegen dat technische beleid de beslissing `"decision": true` uit [[AUTHZEN]] oplevert.
- Kan de beoordeling niet worden uitgevoerd, dan is de constraint niet vervuld.

De constraint staat naast de andere voorwaarden van de regel, op dezelfde plaats: als `odrl:constraint` op de regel of als `odrl:refinement` op de handeling. Zij is de voorwaarde die een Policy Decision Point technisch uitvoert; de andere voorwaarden beschrijven de norm.

<div class="issue" title="[30] Verwijzing naar technisch beleid">
De vorm van de rightOperand is nog niet vastgelegd. Te bespreken: of het profiel die verwijzing uitschrijft, en zo ja hoe. Waarschijnlijk zal dit niet vastgelegd worden in dit profiel aangezien de structuur kan verschillen per PDP. Waarschijnlijk zal OpenFTV zijn eigen klasse hiervoor definiëren; maar die zal niet op dit niveau afgedwongen of aanbevolen worden.
</div>

### LeftOperand `apnl:verwerkingsverzoek` {#im-verwerkingsverzoek}

`apnl:verwerkingsverzoek` is een `odrl:LeftOperand`. De waarde is het verwerkingsverzoek dat wordt beoordeeld, een `apnl:Verwerkingsverzoek`.

### Klasse `apnl:Verwerkingsverzoek` {#im-verwerkingsverzoek-klasse}

Een `apnl:Verwerkingsverzoek` is de Linked Data-weergave van een Access Evaluation-verzoek uit [[AUTHZEN]], met alle gegevens die nodig zijn om de beslissing te nemen.

| AuthZEN | Linked Data |
| --- | --- |
| `subject` | `apnl:subject`, één resource |
| `action` | `apnl:action`, één resource |
| `resource` | `apnl:resource`, één resource |
| `context` | `apnl:context`, één resource |
| `type` van subject en resource | `rdf:type` van die resource |
| `id` van subject en resource | de IRI van die resource |
| `name` van action | de IRI van de handeling |
| `properties` | RDF-eigenschappen van die resource |

Elke eigenschap uit `properties` MOET een RDF-eigenschap van de resource zelf zijn. Het verzoek bevat geen aparte resource voor de verzameling eigenschappen.

Een verwerkingsverzoek in JSON MOET met een JSON-LD-context naar deze weergave te vertalen zijn [[JSON-LD11]]. De context MAG `properties` daarvoor als `@nest` declareren.

[[AUTHZEN]] staat geen `@context` of `@type` op het bericht toe. De JSON-LD-context staat daarom in `context["ld-context"]`, zoals [[AUTHZEN-NLGOV]] aanbeveelt. De waarde daarvan geldt als de `@context` op het hoogste niveau van het bericht. De sleutel `ld-context` zelf is geen onderdeel van de Linked Data-weergave. Het bericht is een `apnl:Verwerkingsverzoek`, ook zonder dat het een type draagt.

<aside class="example" title="Een AuthZEN-verzoek en zijn Linked Data-weergave">

Het verzoek verwijst met `ld-context` naar de context.

```json
{
  "subject": {
    "type": "Medewerker",
    "id": "https://voorbeeld.overheid.nl/id/medewerker/4711",
    "properties": { "afdeling": "Burgerzaken" }
  },
  "action": { "name": "read" },
  "resource": {
    "type": "Persoonslijst",
    "id": "https://voorbeeld.overheid.nl/id/persoonslijst/999993653"
  },
  "context": {
    "ld-context": "https://voorbeeld.overheid.nl/context/verwerkingsverzoek.jsonld",
    "doel": "https://voorbeeld.overheid.nl/id/doel/registratie-laadpalen"
  }
}
```

De context staat op dat adres en wordt door elk verzoek hergebruikt.

```json
{
  "@context": {
    "apnl": "https://standaarden.overheid.nl/odrl-ap-nl/",
    "ex": "https://voorbeeld.overheid.nl/def/",
    "@vocab": "https://voorbeeld.overheid.nl/def/",
    "id": "@id",
    "type": "@type",
    "properties": "@nest",
    "subject": "apnl:subject",
    "resource": "apnl:resource",
    "context": "apnl:context",
    "action": {
      "@id": "apnl:action",
      "@context": { "@base": "http://www.w3.org/ns/odrl/2/", "name": "@id" }
    },
    "doel": { "@id": "ex:doel", "@type": "@id" }
  }
}
```

De Linked Data-weergave van het verzoek.

```turtle
@prefix apnl: <https://standaarden.overheid.nl/odrl-ap-nl/> .
@prefix ex:   <https://voorbeeld.overheid.nl/def/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .

[] a apnl:Verwerkingsverzoek ;
    apnl:subject <https://voorbeeld.overheid.nl/id/medewerker/4711> ;
    apnl:action odrl:read ;
    apnl:resource <https://voorbeeld.overheid.nl/id/persoonslijst/999993653> ;
    apnl:context [ ex:doel <https://voorbeeld.overheid.nl/id/doel/registratie-laadpalen> ] .

<https://voorbeeld.overheid.nl/id/medewerker/4711> a ex:Medewerker ;
    ex:afdeling "Burgerzaken" .

<https://voorbeeld.overheid.nl/id/persoonslijst/999993653> a ex:Persoonslijst .
```

</aside>

Een subprofiel MAG een subklasse van `apnl:Verwerkingsverzoek` definiëren die vastlegt welke eigenschappen subject, action, resource en context dragen.

<div class="issue" title="[31] Verwerkingsverzoek van een subprofiel">
Er is nog niet vastgelegd hoe een constraint aangeeft welke subklasse van `apnl:Verwerkingsverzoek` het technische beleid verwacht.
</div>

<div class="issue" title="[32] Aansluiting op de ODRL-klassen">
Te bespreken: of de AuthZEN-velden ook gekoppeld worden aan corresponderende ODRL-klassen (subject als `odrl:Party`, action als `odrl:Action`, resource als `odrl:Asset`).
</div>

<div class="issue" title="[33] Context en naamgeving">
De JSON-LD-context voor verwerkingsverzoeken hoort in [[AUTHZEN-NLGOV]]. Die legt nu alleen vast hoe een verzoek aan een Linked Data-weergave gekoppeld kan worden. De namen en IRI's in deze paragraaf zijn een werkversie, ook de keuze tussen een Nederlandse en een Engelse naam voor de klasse.
</div>

## Technische en organisatorische maatregelen {#im-maatregelen}

Het is AANBEVOLEN om een constraint met `apnl:conformsToPolicy` te typeren als `dpv:TechnicalMeasure` uit [[DPV]], zie [[[#im-conformstopolicy]]]. Zij is de technische maatregel die de regel of een deel ervan afdwingt.

Het is AANBEVOLEN om een regel of voorwaarde die het technische beleid afdwingt, met `dpv:hasTechnicalMeasure` naar die constraint te laten verwijzen. Een regel is hier een `odrl:Permission`, `odrl:Prohibition` of `odrl:Duty`. Een regel of voorwaarde zonder zo'n verwijzing wordt niet technisch afgedwongen.

Een regel of voorwaarde MAG als `dpv:OrganisationalMeasure` worden getypeerd. Dat legt vast dat zij organisatorisch wordt ingevuld en niet, of nog niet, door technisch beleid. Een voorbeeld is een archiveringsplicht. Die is op het moment van toegang niet af te dwingen. Een regel met dit type is als geheel organisatorisch ingevuld, met al haar voorwaarden.

De verwijzing MAG in een andere bron staan dan de policy, bijvoorbeeld in de bron van de partij die het technische beleid uitvoert.

<aside class="example" title="Een technische constraint naast de andere voorwaarden">

```turtle
@prefix apnl: <https://standaarden.overheid.nl/odrl-ap-nl/> .
@prefix dpv:  <https://w3id.org/dpv#> .
@prefix ex:   <https://voorbeeld.overheid.nl/beleid/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

ex:regel-raadplegen a odrl:Permission ;
    odrl:action odrl:read ;
    odrl:constraint ex:vw-doel , ex:vw-aantal , ex:vw-geheimhouding , ex:vw-technisch .

# Twee voorwaarden die technisch worden afgedwongen.
ex:vw-doel a odrl:Constraint ;
    odrl:leftOperand odrl:purpose ;
    odrl:operator odrl:eq ;
    odrl:rightOperand ex:doel-registratie-laadpalen ;
    dpv:hasTechnicalMeasure ex:vw-technisch .

ex:vw-aantal a odrl:Constraint ;
    odrl:leftOperand odrl:count ;
    odrl:operator odrl:lteq ;
    odrl:rightOperand "10"^^xsd:integer ;
    dpv:hasTechnicalMeasure ex:vw-technisch .

# Een voorwaarde die organisatorisch wordt ingevuld.
ex:vw-geheimhouding a odrl:Constraint , dpv:OrganisationalMeasure ;
    odrl:leftOperand ex:geheimhoudingsverklaring ;
    odrl:operator odrl:eq ;
    odrl:rightOperand ex:getekend .

# De technische maatregel waarnaar doel en aantal verwijzen.
ex:vw-technisch a odrl:Constraint , dpv:TechnicalMeasure ;
    odrl:leftOperand apnl:verwerkingsverzoek ;
    odrl:operator apnl:conformsToPolicy ;
    odrl:rightOperand ex:technisch-beleid-raadplegen .
```

</aside>

<div class="issue" title="[46b] Weergave van technische en organisatorische invulling">
De ODRL Visualisation Note [[ODRL-VIS]] beschrijft een conventie voor de weergave van de technische en organisatorische invulling van voorwaarden. Het is niet zeker dat de Note internationaal wordt overgenomen. Voorstel (werkgroep van 24 november 2026, nog niet in de schrijversgroep besproken): de conventie hier opnemen als Nederlandse conventie, en niet naar de Note verwijzen als baseline.
</div>

<div class="issue" title="[61] Relatie naar de maatregel">
De relatie tussen een regel of voorwaarde en de maatregel die haar afdwingt is `dpv:hasTechnicalMeasure`, van de regel naar de maatregel (schrijversgroep van 2 december 2026, zonder bezwaar van de aanwezigen). De eigenschap zegt wat bedoeld is en komt uit hetzelfde vocabulaire als de typen. Eerdere versies gebruikten `prov:wasDerivedFrom`, van de maatregel naar de regel.

- De voorbeelddata en de viewer gebruiken nog `prov:wasDerivedFrom`. Een viewer leest beide richtingen.
- Te bespreken: of `dpv:hasOrganisationalMeasure` op dezelfde manier naar een organisatorische maatregel verwijst, zoals een werkinstructie.
- Te bespreken: of ook `dpv:LegalMeasure` wordt erkend, voor een voorwaarde die in een overeenkomst is vastgelegd, en de bovenliggende klasse `dpv:TechnicalOrganisationalMeasure` voor een regel waarvan niet is vastgelegd hoe zij wordt ingevuld.
- Te bespreken: of een regel zelf als `dpv:TechnicalMeasure` mag worden getypeerd, zoals [[ODRL-VIS]] toestaat.

</div>
