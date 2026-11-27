# Constraints en refinements

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komen de Nederlandse leftOperands, operatoren en refinements.
</div>

**Baseline.** [[ODRL]] 2.2: de klassen Constraint en LogicalConstraint, en refinements op Action, Asset en Party.

De leftOperands die het profiel erkent, staan in [[[#reg-leftoperands]]].

<div class="issue" title="Inbreng werksessie 6 oktober 2026">

- AuthZEN conformsToPolicy
- Obligation & Prohibition Compliance Proving
- Bijv. ≥ 18 jr: algoritme als actie met constraints
- Constraint & refinement: doel, doelgroep, kanaal, rol, conformsToPolicy (voorbereid)
- Doelbinding (voorbereid)
- Kanaal/verstrekkingsvorm (voorbereid)

</div>

<div class="issue" title="Locatiegebonden voorwaarden">
Inbreng van Niels (18 november 2026). Voor de Green Deal Data Space zijn location policies uitgewerkt als aanvulling op de policies van [[DSP]]. Zij maken toegang afhankelijk van locatie en detailniveau: een afnemer ziet een deel van het gebied wel en een deel niet, of een deel gedetailleerd en een deel geaggregeerd. Niels heeft ze vastgelegd als OGC Building Block. Te bespreken: of het profiel hiervoor leftOperands erkent.
</div>

## Toets tegen technisch beleid {#im-technisch-beleid}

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

Het is AANBEVOLEN om de constraint te typeren als `dpv:TechnicalMeasure` uit [[DPV]] en met `prov:wasDerivedFrom` te laten verwijzen naar de voorwaarden van dezelfde regel die het technische beleid afdwingt. Een voorwaarde waarnaar geen technische constraint verwijst, wordt niet technisch afgedwongen.

Een voorwaarde MAG als `dpv:OrganisationalMeasure` worden getypeerd. Dat legt vast dat zij door organisatorisch beleid wordt ingevuld en niet, of nog niet, door technisch beleid.

<aside class="example" title="Een technische constraint naast de andere voorwaarden">

```turtle
@prefix apnl: <https://standaarden.overheid.nl/odrl-ap-nl/> .
@prefix dpv:  <https://w3id.org/dpv#> .
@prefix ex:   <https://voorbeeld.overheid.nl/beleid/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix prov: <http://www.w3.org/ns/prov#> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

ex:regel-raadplegen a odrl:Permission ;
    odrl:action odrl:read ;
    odrl:constraint ex:vw-doel , ex:vw-aantal , ex:vw-geheimhouding , ex:vw-technisch .

# Twee voorwaarden die technisch worden afgedwongen.
ex:vw-doel a odrl:Constraint ;
    odrl:leftOperand odrl:purpose ;
    odrl:operator odrl:eq ;
    odrl:rightOperand ex:doel-registratie-laadpalen .

ex:vw-aantal a odrl:Constraint ;
    odrl:leftOperand odrl:count ;
    odrl:operator odrl:lteq ;
    odrl:rightOperand "10"^^xsd:integer .

# Een voorwaarde die organisatorisch wordt ingevuld.
ex:vw-geheimhouding a odrl:Constraint , dpv:OrganisationalMeasure ;
    odrl:leftOperand ex:geheimhoudingsverklaring ;
    odrl:operator odrl:eq ;
    odrl:rightOperand ex:getekend .

# De technische uitvoering: dwingt doel en aantal af.
ex:vw-technisch a odrl:Constraint , dpv:TechnicalMeasure ;
    odrl:leftOperand apnl:verwerkingsverzoek ;
    odrl:operator apnl:conformsToPolicy ;
    odrl:rightOperand ex:technisch-beleid-raadplegen ;
    prov:wasDerivedFrom ex:vw-doel , ex:vw-aantal .
```

</aside>

<div class="issue" title="Verwijzing naar technisch beleid">
De vorm van de rightOperand is nog niet vastgelegd. Te bespreken: of het profiel die verwijzing uitschrijft, en zo ja hoe. Kandidaten: een beschrijving van het beleidsbestand met formaat, locatie, ingang en hash; een verwijzing naar een beleidsbundel met versie; een verwijzing naar het Policy Decision Point dat het beleid uitvoert.
</div>

### LeftOperand `apnl:verwerkingsverzoek` {#im-verwerkingsverzoek}

`apnl:verwerkingsverzoek` is een `odrl:LeftOperand`. De waarde is het verwerkingsverzoek dat wordt beoordeeld, een `apnl:Verwerkingsverzoek`.

### Klasse `apnl:Verwerkingsverzoek` {#im-verwerkingsverzoek-klasse}

Een `apnl:Verwerkingsverzoek` is de Linked Data-weergave van een Access Evaluation-verzoek uit [[AUTHZEN]], met alle gegevens die nodig zijn om de beslissing te nemen.

| AuthZEN | Linked Data |
|---|---|
| `subject` | `apnl:subject`, één knoop |
| `action` | `apnl:action`, één knoop |
| `resource` | `apnl:resource`, één knoop |
| `context` | `apnl:context`, één knoop |
| `type` van subject en resource | `rdf:type` van de knoop |
| `id` van subject en resource | de IRI van de knoop |
| `name` van action | de IRI van de knoop |
| `properties` | RDF-eigenschappen van de knoop |

Elke eigenschap uit `properties` MOET als RDF-eigenschap op de knoop zelf staan. Het verzoek bevat geen aparte knoop voor de verzameling eigenschappen.

Een verwerkingsverzoek in JSON MOET met een JSON-LD-context naar deze weergave te vertalen zijn [[JSON-LD11]]. De context MAG `properties` daarvoor als `@nest` declareren.

<aside class="example" title="Een AuthZEN-verzoek en zijn Linked Data-weergave">

```json
{
  "@context": {
    "apnl": "https://standaarden.overheid.nl/odrl-ap-nl/",
    "ex": "https://voorbeeld.overheid.nl/def/",
    "@vocab": "https://voorbeeld.overheid.nl/def/",
    "@base": "https://voorbeeld.overheid.nl/id/",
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
  },
  "@type": "apnl:Verwerkingsverzoek",
  "subject": {
    "type": "Medewerker",
    "id": "medewerker/4711",
    "properties": { "afdeling": "Burgerzaken" }
  },
  "action": { "name": "read" },
  "resource": { "type": "Persoonslijst", "id": "persoonslijst/999993653" },
  "context": { "doel": "doel/registratie-laadpalen" }
}
```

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

<div class="issue" title="Verwerkingsverzoek van een subprofiel">
Nog niet vastgelegd is hoe een constraint aangeeft welke subklasse van `apnl:Verwerkingsverzoek` het technische beleid verwacht. Kandidaten: een leftOperand per subprofiel onder `apnl:verwerkingsverzoek`; een eigenschap van het technische beleid waarnaar de rightOperand verwijst.
</div>

<div class="issue" title="Aansluiting op de ODRL-klassen">
Te bespreken: of de knopen van het verzoek de ODRL-klassen dragen (subject als `odrl:Party`, action als `odrl:Action`, resource als `odrl:Asset`), zodat een verzoek rechtstreeks tegen de partijen, handelingen en doelobjecten van een regel te leggen is.
</div>

<div class="issue" title="Context en naamgeving">
De JSON-LD-context voor verwerkingsverzoeken hoort in [[AUTHZEN-NLGOV]]. Die legt nu alleen vast dat een verzoek aan een Linked Data-weergave gekoppeld moet zijn. De namen en IRI's in deze paragraaf zijn een werkversie, ook de keuze tussen een Nederlandse en een Engelse naam voor de klasse.
</div>
