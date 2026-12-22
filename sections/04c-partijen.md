# Partijen

## Identificatie van partijen

Het is AANBEVOLEN om een overheidsorganisatie als `odrl:Party` te identificeren met haar identifier uit [[TOOI]], als IRI van de partij. TOOI kent een register per soort organisatie. De identifier verwijst naar de registratie met naam, soort en overige kenmerken van de organisatie; een policy herhaalt die niet en volstaat met een `rdfs:label`.

<aside class="example" title="Een gemeente als partij">

```turtle
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .

<https://identifier.overheid.nl/tooi/id/gemeente/gm0363> a odrl:Party ;
    rdfs:label "gemeente Amsterdam"@nl .
```

</aside>

<div class="issue" title="[20] Partijen die geen overheidsorganisatie zijn">
Voor organisaties buiten TOOI (bedrijven, zorgaanbieders, onderwijsinstellingen) en voor de identificatie van natuurlijke personen is nog geen keuze gemaakt. Kandidaten: OIN, KVK-nummer, en voor personen het uitgangspunt dat zij in gepubliceerd beleid nooit individueel maar alleen als doelgroep voorkomen.
</div>

## Doelgroepen als PartyCollection

Het is AANBEVOLEN om een doelgroep (alle burgers, de inwoners van een gemeente, de medewerkers van een afdeling) te modelleren als `odrl:PartyCollection`, niet als `odrl:Party`. Een subset is een PartyCollection met `odrl:source` naar de bredere collectie en een `odrl:refinement` die de subset afbakent.

Een PartyCollection voor een maatschappelijke doelgroep MOET met `dct:type` het begrip voor die doelgroep uit een beheerd register dragen. Voor Nederlandse doelgroepen is dat het begrippenschema *doelgroep* van [[TOOI]]. Daarnaast MAG de collectie met `skos:exactMatch` of `skos:closeMatch` worden gekoppeld aan verwante begrippen, zoals de categorieën van betrokkenen in [[DPV]] voor internationale uitwisseling. Een subset erft het type van haar `odrl:source` en herhaalt het niet.

| Doelgroep | TOOI | DPV |
| --- | --- | --- |
| burger | `tooikern:c_f6ae0e63` | `dpv:Citizen` |
| bedrijf | `tooikern:c_58a8bb1a` | `dpv:ForProfitOrganisation` |
| overheid | `tooikern:c_43cbb495` | `dpv:GovernmentalOrganisation` |
| ambtenaar | `tooikern:c_f63e6a72` | `dpv:Employee` (ruimer: elke werknemer) |
| volwassene | | `dpv:Adult` |
| kind | | `dpv:Child` |

DPV kent verder onder meer `dpv:Patient`, `dpv:Student`, `dpv:Immigrant`, `dpv:AsylumSeeker`, `dpv:ElderlyHuman` en `dpv:VulnerableHuman`; TOOI heeft daarvoor geen tegenhangers. Het voorvoegsel `tooikern:` staat voor `https://identifier.overheid.nl/tooi/def/thes/kern/`.

De leftOperand van de refinement benoemt het kenmerk waarop de subset is gebaseerd.

<aside class="example" title="Burgers van 18 jaar of ouder">

```turtle
@prefix dct:  <http://purl.org/dc/terms/> .
@prefix dpv:  <https://w3id.org/dpv#> .
@prefix ex:   <https://voorbeeld.overheid.nl/beleid/> .
@prefix foaf: <http://xmlns.com/foaf/0.1/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix rdfs: <http://www.w3.org/2000/01/rdf-schema#> .
@prefix skos: <http://www.w3.org/2004/02/skos/core#> .
@prefix tooikern: <https://identifier.overheid.nl/tooi/def/thes/kern/> .
@prefix xsd:  <http://www.w3.org/2001/XMLSchema#> .

# De doelgroep 'burgers': getypeerd met het TOOI-begrip, gekoppeld aan de DPV-categorie.
ex:burgers a odrl:PartyCollection ;
    rdfs:label "burgers"@nl ;
    dct:type tooikern:c_f6ae0e63 ;
    skos:closeMatch dpv:Citizen .

# De subset: burgers van 18 jaar of ouder.
ex:burgers-18-plus a odrl:PartyCollection ;
    rdfs:label "burgers van 18 jaar of ouder"@nl ;
    skos:closeMatch dpv:Adult ;
    odrl:source ex:burgers ;
    odrl:refinement [ a odrl:Constraint ;
        odrl:leftOperand foaf:age ;
        odrl:operator odrl:gteq ;
        odrl:rightOperand "18"^^xsd:integer ] .

# Gebruik in een regel: de subset is de assignee.
ex:regel-inzage a odrl:Permission ;
    odrl:assignee ex:burgers-18-plus ;
    odrl:action odrl:read ;
    odrl:target ex:mijn-dossier .
```

</aside>

De refinement bepaalt wie tot de doelgroep behoort, niet hoe de PDP het kenmerk bij een toegangsverzoek vaststelt.

<div class="issue" title="[21] Erkende leftOperands">
Het profiel moet kiezen hoe om te gaan met het definiëren van leftOperands. Een beperkt aantal (bijvoorbeeld verwerkingsverzoek) zou in dit profiel gedefinieerd kunnen worden maar een overzicht van alle mogelijke leftOperands voor overheidscontext lijkt niet in scope. Mogelijk kan ook voor ODRL-AP-NL scope gekozen worden om leftOperands toe te staan zonder dat deze expliciet gedefinieerd hoeven te worden (en dus van ODRL 2.2 af te wijken daarin).
</div>

**Meerdere groepen.** Een PartyCollection heeft ten hoogste één `odrl:source`, en meerdere refinements vormen een doorsnede. Een vereniging van groepen wordt daarom niet als één collectie vastgelegd, maar als een regel per groep, of als subsets van een bestaande, ruimere collectie. Bij opsombare partijen, zoals organisaties, MAG het lidmaatschap ook per partij met `odrl:partOf` worden vastgelegd.

<div class="note" title="Machtiging en vertegenwoordiging">
Een partij kan een gemachtigde, een vertegenwoordiger of een gemandateerde zijn, of een geautomatiseerde agent die namens een ander handelt. Het profiel schrijft niet voor hoe dat wordt gemodelleerd.
</div>
