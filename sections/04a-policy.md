# Policy

**Baseline.** [[ODRL]] 2.2: de klasse Policy.

Deze eigenschappen gelden voor elke policy, ongeacht de beleidssoort. De beleidssoorten voegen daar eigen eigenschappen aan toe, zie [[[#im-beleidssoorten]]].

| Eigenschap | URI | Bereik | Kardinaliteit | Optionaliteit | Herkomst |
| --- | --- | --- | --- | --- | --- |
| profiel | `odrl:profile` | IRI van een profiel | 1..n | V | NL |
| beleidssoort | `rdf:type` | `odrl:Set`, `odrl:Offer`, `odrl:Request` of `odrl:Agreement` | 0..1 | O | NL |

De kolommen volgen [[DCAT-AP-NL]]. Optionaliteit is verplicht (V), aanbevolen (A), optioneel (O) of conditioneel (C). Herkomst is ODRL voor een eigenschap zoals [[ODRL]] haar beschrijft en NL voor een eigenschap die dit profiel toevoegt of aanscherpt.

<div class="issue" title="[55] Eigenschappen in voorbereiding">
Deze eigenschappen zijn voorgesteld en nog niet vastgesteld. Zie ook [[[#im-wetgeving]]] en [[[#im-versies]]].

| Eigenschap | URI | Bereik | Kardinaliteit | Optionaliteit | Herkomst |
| --- | --- | --- | --- | --- | --- |
| wetgeving | nog te kiezen | `eli:LegalResource` | 0..n | nog te bepalen | NL |
| datum van uitgifte | `dct:issued` | `rdfs:Literal` | 0..1 | nog te bepalen | NL |
| geldigheid | nog te kiezen | periode | 0..1 | nog te bepalen | NL |
| versie van | `prov:specializationOf` | het beleid waarvan de policy een versie is | 0..1 | nog te bepalen | NL |

ODRL 2.2 regelt versies van beleid niet. Het ODRL Temporal Profile is ingetrokken voordat het klaar was, omdat policies als documenten worden gezien. In het voorstel verwijst elke versie met `prov:specializationOf` naar het beleid waarvan zij een versie is. Die identiteit blijft over de versies gelijk. Een versieaanduiding ontbreekt nog in het voorstel.

Voor een herzien aanbod of verzoek staat `prov:wasRevisionOf` in [[[#im-versies]]]. Te bespreken: of die eigenschap voor elke policy geldt, en of de verwijzing naar wetgeving ook op regels en op andere klassen komt.

Of de overige eigenschappen van `odrl:Policy` uit [[ODRL]], zoals `odrl:uid` en `odrl:inheritFrom`, in de tabel hierboven komen, volgt uit de keuze over klassenbeschrijvingen in [[[#informatiemodel]]].
</div>

## Profiel {#im-profiel}

Een policy verklaart met `odrl:profile` aan welke profielen zij voldoet [[ODRL]]. De IRI van dit profiel is `https://standaarden.overheid.nl/odrl-ap-nl/profiel`, afgekort `apnl:profiel`. Een policy volgens dit profiel noemt die IRI, naast de IRI van elk domeinprofiel waaraan zij voldoet, zie [[[#im-assets-domeinprofiel]]].

Het is AANBEVOLEN dat een domeinprofiel shapes in [[SHACL]] publiceert waarmee een policy tegen het domeinprofiel kan worden gecontroleerd.

<aside class="example" title="Een policy die aan ODRL-AP-NL en aan een domeinprofiel voldoet">

```turtle
@prefix apnl: <https://standaarden.overheid.nl/odrl-ap-nl/> .
@prefix ex:   <https://voorbeeld.overheid.nl/beleid/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .

ex:aanbod a odrl:Offer ;
    odrl:profile apnl:profiel , <https://voorbeeld.overheid.nl/domeinprofiel> .
```

</aside>

<div class="issue" title="[56] IRI van het profiel">
De IRI is een werkversie. Zij verandert als de namespace verandert, zie [[[#ld-ontologie]]]. De voorbeelddata gebruikt deze IRI al.

Voor de keuze van de IRI spelen drie afwegingen, op basis van acht gepubliceerde ODRL-profielen:

- [[ODRL-PROFILE-BP]] raadt af om de IRI van het profiel ook als namespace van de termen te gebruiken. Vrijwel alle bestaande profielen doen dat toch. De werkversie volgt de aanbeveling, met `…/odrl-ap-nl/profiel` naast de namespace `…/odrl-ap-nl/`.
- Bestaande profielen gebruiken het adres van het profiel zelf als IRI, zonder achtervoegsel. `…/odrl-ap-nl/profiel` leest als een term in de namespace, en dat is de verwarring die de aanbeveling wil voorkomen. Een alternatief is het profiel op `…/odrl-ap-nl/` en de termen onder een eigen pad.
- Over de versie is geen vaste praktijk. Twee profielen zetten een versienummer in de IRI, de meeste niet. Te bespreken: of een policy moet kunnen aangeven aan welke versie van het profiel zij voldoet.

</div>

## Wetgeving {#im-wetgeving}

<div class="issue" title="[13] Verwijzen naar wetgeving">
Voorstel uit het overleg van 25 november 2026.

- Het profiel verwijst naar wetgeving als `eli:LegalResource` uit [[ELI]], zoals [[CPSV-AP]] en [[DCAT-AP-NL]] dat doen.
- ELI is in Nederland nog niet geïmplementeerd. De realisatie wordt verwacht vanaf het tweede kwartaal van 2027. Tot die tijd bestaan er geen ELI-identifiers om naar te verwijzen.
- Tussenoplossing: een link naar de bepaling op wetten.overheid.nl volgens Juriconnect, opgenomen als gewone link zonder semantische betekenis. Het profiel documenteert uitdrukkelijk dat dit een tussenoplossing is.

Nog uit te werken: de eigenschap waarmee een policy of regel naar de `eli:LegalResource` verwijst, en de eigenschap voor de tussenoplossing.
</div>

## Versies en geldigheid {#im-versies}

Een herzien aanbod of verzoek is een nieuwe policy en MAG met `prov:wasRevisionOf` naar de vorige versie verwijzen.

<div class="issue" title="[46a] Versies en tijd">
De ODRL Visualisation Note [[ODRL-VIS]] beschrijft een conventie voor versies van beleid en de periode waarin een versie geldt. Het is niet zeker dat de Note internationaal wordt overgenomen. Voorstel (werkgroep van 24 november 2026, nog niet in de schrijversgroep besproken): de conventie hier opnemen als Nederlandse conventie, en niet naar de Note verwijzen als baseline.
</div>
