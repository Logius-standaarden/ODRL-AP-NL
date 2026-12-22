# Linked Data-integratie

**Baseline.** [[ODRL-VOCAB]]: de ODRL-namespace en het profielmechanisme; [[ODRL-PROFILE-BP]].

<div class="issue" title="[34a] Labels">

Om ODRL te kunnen visualiseren moeten IRI's tekstuele labels hebben. Er moet gedefinieerd worden hoe dat ondersteund wordt. Voor ondersteunde talen kunnen labels met @nl / @en en dergelijke ondersteund worden. De vraag is vooral of/hoe labels zonder @tld annotatie opgenomen worden.

</div>

<div class="issue" title="[34b] Groepering op basis van attributen">
Er zijn overeenkomsten met een grote hoeveelheid Permissions (zoals de fijnmazige doelbindingen voor BRP). Om die effectief te kunnen visualiseren is het handig om die te kunnen groeperen.
De Visualisation Note stelt hiervoor een qb:DimensionProperty IRI voor op geselecteerde relaties. Dit is makkelijk te doen maar ietwat vergezocht. Er kan ook een relatie voor gedefinieerd worden in dit profiel óf de SHACL van een domeinprofiel kan gebruikt worden om gepaste groeperingselementen te vinden (een relatie die gegarandeerd is om altijd één waarde te hebben).

</div>

<div class="issue" title="[34c] rightOperand afwijking">

ODRL 2.2 zelf definieert de rightOperand als een enkelvoudige waarde (DatatypeProperty). In de praktijk worden echter ook IRI's toegestaan en dat is essentieel voor ons gebruik van ODRL. Daar willen we dus een uitzondering voor definiëren in ons profiel.
</div>

## Ontologie en namespace {#ld-ontologie}

<div class="issue" title="[35] Ontologie prefix">
Het profiel definieert eigen termen, zoals `:conformsToPolicy`. Het krijgt daarom een eigen ontologie. Het voorvoegsel daarvan dient nog wel gekozen te worden. `odrlapnl` lijkt het meest logisch gezien de keuze voor 'dcatapnl-sh' bij DCAT-AP-NL.
</div>

<div class="issue" title="[62] Opzet van de SHACL-shapes">
DCAT-AP-NL definieert alleen de shapes die het toevoegt aan DCAT-AP. Wie valideert, gebruikt beide sets. Voor ODRL bestaat geen Europees profiel om op voort te bouwen. @Wessel zoekt uit hoe ODRL-AP-NL zijn shapes opzet (schrijversgroep van 27 november 2026).
</div>

<div class="issue" title="[36] Namespace en URI-patroon">
De namespace `https://standaarden.overheid.nl/odrl-ap-nl/` is een werkversie. Voorstel van @Wessel is om het te publiceren onder `https://identifier.overheid.nl/`, met een eigen pad voor ODRL-AP-NL. Logius beheert dat domein en leidt verzoeken door tot en met dat pad. De beheerder van het profiel bouwt zelf de resolver voor alles daarachter. @Wessel stemt het voorstel af binnen Logius.
</div>

## Eigenaarschap van vocabulaires en waardelijsten

<div class="issue" title="[37] Principes eigenaarschap ontologieën">

We willen uitschrijven hoe we aanraden om te gaan met (keuze van) vocabularies. Dit is in volgorde van wenselijkheid:

1. bestaande ontologie/relaties hergebruiken; mits de definitie overeenkomt. De definitie mag generieker/algemener zijn.
2. aandragen van de ontologie/relaties bij de gewenste/logische eigenaar
3. zelf definiëren van de ontologie/relaties

</div>

## Integratie in DCAT-AP-NL {#ld-dcat-ap-nl}

**Baseline.** [[DCAT-AP-NL]] en [[DCAT-3]] §6.4.22 (`odrl:hasPolicy`).

<div class="issue" title="[38] Harvesting in DCAT ecosysteem">
Er zou beschreven kunnen worden hoe de ODRL triples meegenomen zouden worden bij de harvesting aanpak van DCAT binnen de Nederlandse overheid. Aangezien DCAT-AP-NL dat zelf ook niet definieert is het voorstel om dit *niet* te benoemen in deze standaard.
</div>

<div class="issue" title="[39] Plaats van odrl:hasPolicy">
[[DCAT-AP-NL]] 3.0 kent `odrl:hasPolicy` alleen op de distributie (paragraaf 4.2.12): optioneel en ten hoogste één. Twee wensen wijken daarvan af.

- [[DSP]] verplicht een policy op de dataset en staat haar toe op de distributie (bevinding van Rens, 20 november 2026). Beleid op de dataset is daar het algemene beleid. Beleid op de distributie bevat de gebruiksvoorwaarden voor één vorm van ontsluiting.
- Het Federatief Datastelsel wil de policy ook op de dataservice.

Stand: de uitbreiding van `odrl:hasPolicy` naar dataset en dataservice is internationaal bij DCAT aangevraagd. DCAT-AP-NL volgt de uitkomst.
</div>

## Nederlandse standaarden

<div class="issue" title="[41a] NL-SBB">

Benoem de relatie ten opzichte van NL-SBB.

</div>

<div class="issue" title="[41b] NORA">

NORA rollen mapping ([Rollen van organisaties bij gegevensuitwisseling](https://www.noraonline.nl/wiki/Rollen_van_organisaties_bij_gegevensuitwisseling), met per rol een mapping naar DCAT-AP-NL 3.0; zie ook [Rollen binnen gegevensmanagement](https://www.noraonline.nl/wiki/Rollen_binnen_gegevensmanagement))

</div>

<div class="issue" title="[42] Register van verwerkingsactiviteiten en logboek dataverwerkingen">
Het register van verwerkingsactiviteiten beschrijft verwerkingen op het niveau van de activiteit. Het logboek dataverwerkingen verwijst per verwerking naar zo'n activiteit. Te bespreken: of het profiel beschrijft hoe een regel naar een verwerkingsactiviteit verwijst, zodat beleid, register en logboek op elkaar aan kunnen sluiten.
</div>

### TOOI

[[TOOI]] (Thesauri en Ontologieën voor Overheidsinformatie, KOOP) levert de identifiers van overheidsorganisaties en de begrippenschema's waarnaar het profiel verwijst.

## Europese standaarden

<div class="issue" title="[43] Benoemen Europese vocabulaires">

Er moet gekozen worden of, en zo ja welke, gerelateerde Europese vocabulaires benoemd worden. De vraag is óf dit ook betekenisvolle vereisten en aanbevelingen oplevert. Kandidaatstandaarden zijn:

- Data Privacy Vocabulary (GDPR; W3C-kern met EU-extensies)
- ELI Legal Resource
- CPSV/CPRMV
- CCCEV (benoemen dat odrl:Constraint niet gelijk is aan m8g:Constraint)
- Verifiable Credentials

</div>

## Internationale vocabulaires

**Baseline.** Vocabulaires die [[ODRL]] 2.2 al hergebruikt: rdf, rdfs, xsd (fundament en datatypes), dct en skos (metadata en termdefinities: `dct:title`, `dct:creator`, `dct:issued`, `dct:modified`, `dct:replaces`, `dct:isReplacedBy`, `skos:definition`, `skos:note`), vcard en foaf (partijen en typen); daarnaast de W3C-vocabulaires org (`org:Role`) en prov ([[PROV-O]]).

<div class="issue" title="[44] Benoemen internationale vocabulaires">

Vergelijkbaar aan de EU standaarden discussie. De vraag is echter op dit niveau nog groter of dit niet vanzelfsprekend is en beter weggelaten kan worden.

Kandidaten:

- PROV
- DCT

</div>
