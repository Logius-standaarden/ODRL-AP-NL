# Beleidssoorten

**Baseline.** [[ODRL]] 2.2: de beleidssoorten Set, Offer en Agreement; [[ODRL-VOCAB]]: Request.

Een policy zonder beleidssoort is een `odrl:Set` [[ODRL]]. Geeft een policy een beleidssoort op, dan MOET dat `odrl:Set`, `odrl:Offer`, `odrl:Request` of `odrl:Agreement` zijn.

`odrl:Request` staat in de Common Vocabulary van [[ODRL-VOCAB]], die niet normatief is. [[ODRL]] staat toe dat een profiel beleidssoorten toevoegt. Dit profiel neemt `odrl:Request` op die manier normatief op.

De beleidssoorten `odrl:Ticket`, `odrl:Assertion` en `odrl:Privacy` uit [[ODRL-VOCAB]] MOGEN NIET worden gebruikt.

Een aanbod (`odrl:Offer`), een verzoek (`odrl:Request`) en een overeenkomst (`odrl:Agreement`) zijn de drie fasen in de totstandkoming van beleid tussen een aanbieder en een afnemer, zie [[[#levenscyclus]]]. Zij kunnen voorkomen op elk niveau uit [[[#niveaus]]].

Offer, Request en Agreement zijn in ODRL disjuncte klassen. Elke fase is daarom een eigen policy met een eigen `uid`. De relaties tussen de fasen staan in [[[#im-beleidsrelaties]]]. De aansluiting op [[DSP]] staat in [[[#im-dsp]]].

## Set {#im-set}

Een `odrl:Set` is een bundel van regels. Een Set is geen fase in de totstandkoming. Zij kan worden gebruikt voor regels die niet aan één afnemer gebonden zijn, zoals de regels uit één bron of de voorwaarden van een datastelsel, zie [[[#niveaus]]]. Een Set kan ook partijen noemen.

<div class="issue" title="[57] Gebruik van Set">
Nog uit te werken: wanneer beleid een Set is en wanneer een aanbod, en hoe een aanbod of overeenkomst de regels uit een Set hergebruikt.
</div>

## Offer {#im-offer}

Een `odrl:Offer` is een aanbod. Het stelt de voorwaarden waaronder een aanbieder gegevens beschikbaar stelt, voor iedere afnemer.

Een aanbod is het begin van de keten. Verzoeken en overeenkomsten verwijzen ernaar.

## Request {#im-request}

Een verzoek is een `odrl:Request` in de betekenis van [[ODRL-VOCAB]]: 'A Policy that proposes a Rule over an Asset from an assignee'. Het is de vraag van één afnemer om toegang op basis van een aanbod, toegespitst op zijn situatie. Een verzoek kan afwijken van het aanbod.

De afnemer is de assignee en MOET in het verzoek staan. De aanbieder MAG als assigner in het verzoek staan.

| Eigenschap | URI | Bereik | Kardinaliteit | Optionaliteit | Herkomst |
| --- | --- | --- | --- | --- | --- |
| vraagt om | `prov:wasDerivedFrom` | `odrl:Offer` | 1..n | V | NL |

Een `odrl:Request` MOET met `prov:wasDerivedFrom` verwijzen naar ten minste één `odrl:Offer` waarop het is gebaseerd.

Een regel die het verzoek ongewijzigd overneemt uit het aanbod, MOET in het verzoek dezelfde IRI hebben als in het aanbod.

<div class="issue" title="[51] Verzoek zonder aanbod">
Een verzoek komt in dit profiel altijd voort uit een aanbod. Een verzoek zonder voorafgaand aanbod, zoals een aanvraag voor een datavergunning, valt daarmee buiten het profiel. Te bespreken of dit relevant is, nu elke dataset een aanbod MOET hebben.
</div>

<div class="issue" title="[53] Wanneer past een verzoek bij een aanbod">
Te bespreken: of het profiel vastlegt wanneer een verzoek bij een aanbod past, zodat een aanbieder een verzoek automatisch kan aanvaarden. Uitgangspunt kan zijn dat een verzoek niet meer vraagt dan het aanbod toestaat en niets raakt wat het aanbod verbiedt. Eerder werk: DUODRL (Pandit en Esteves, 2024) en de vergelijkingssemantiek van Salas e.a. (2025).
</div>

## Agreement {#im-agreement}

Een `odrl:Agreement` is een overeenkomst. Zij legt vast wat voor één afnemer geldt. Een overeenkomst kan afwijken van het verzoek.

| Eigenschap | URI | Bereik | Kardinaliteit | Optionaliteit | Herkomst |
| --- | --- | --- | --- | --- | --- |
| aanvaardt | `prov:wasDerivedFrom` | `odrl:Offer` | 1..n | V | NL |
| beantwoordt | `prov:wasDerivedFrom` | `odrl:Request` | 0..n | C | NL |

Een `odrl:Agreement` MOET met `prov:wasDerivedFrom` verwijzen naar de `odrl:Offer` die zij aanvaardt en, als er een verzoek aan voorafging, naar die `odrl:Request`.

Een regel die de overeenkomst ongewijzigd overneemt uit het aanbod, MOET in de overeenkomst dezelfde IRI hebben als in het aanbod. Het profiel legt geen koppeling vast tussen afzonderlijke onderdelen van een verzoek en van een overeenkomst.

## Relaties tussen Offer, Request en Agreement {#im-beleidsrelaties}

De relaties tussen aanbod, verzoek en overeenkomst worden vastgelegd met `prov:wasDerivedFrom` uit [[PROV-O]]. De beleidssoorten aan beide kanten bepalen de betekenis van de relatie. De eigenschap heeft daarom per beleidssoort een eigen naam.

| Van | Naar | Betekenis | Eisen |
| --- | --- | --- | --- |
| `odrl:Request` | `odrl:Offer` | het verzoek vraagt om het aanbod | [[[#im-request]]] |
| `odrl:Agreement` | `odrl:Offer` | de overeenkomst aanvaardt het aanbod | [[[#im-agreement]]] |
| `odrl:Agreement` | `odrl:Request` | de overeenkomst beantwoordt het verzoek | [[[#im-agreement]]] |

Een regel met dezelfde IRI als in het aanbod is uit het aanbod overgenomen. Een viewer kan zulke regels in een verzoek of overeenkomst tonen als aanvaarding van het aanbod, apart van de regels die het verzoek of de overeenkomst zelf toevoegt.

<aside class="example" title="Aanbod, verzoek en overeenkomst">

```turtle
@prefix ex:   <https://voorbeeld.overheid.nl/beleid/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix prov: <http://www.w3.org/ns/prov#> .

ex:aanbod a odrl:Offer ;
    odrl:permission ex:regel-raadplegen ;
    odrl:obligation ex:plicht-vernietiging .

ex:verzoek a odrl:Request ;
    prov:wasDerivedFrom ex:aanbod ;
    odrl:permission ex:regel-raadplegen .

# De overeenkomst neemt beide regels over uit het aanbod en voegt er een toe.
ex:overeenkomst a odrl:Agreement ;
    prov:wasDerivedFrom ex:aanbod , ex:verzoek ;
    odrl:permission ex:regel-raadplegen ;
    odrl:obligation ex:plicht-vernietiging , ex:plicht-rapportage .
```

</aside>

## Gebruik met het Dataspace Protocol {#im-dsp}

In [[DSP]] komen een aanbieder en een afnemer via een aanbod, een verzoek en een onderhandeling tot een overeenkomst.

Bij gebruik van DSP MOET het verzoek van de afnemer een `odrl:Request` zijn.

| Dit profiel | DSP |
| --- | --- |
| `odrl:Offer` | aanbod bij een dataset in de catalogus |
| `odrl:Request` | de eigenschap `offer` in het ContractRequestMessage |
| `odrl:Agreement` | het ContractAgreementMessage |

Aanbod, verzoek en overeenkomst MOETEN met `prov:wasDerivedFrom` aan elkaar gerelateerd zijn, volgens [[[#im-beleidsrelaties]]].

<div class="issue" title="[52] Versie van DSP">
Deze paragraaf is gebaseerd op DSP 2024-1. Na te gaan in DSP 2025-1: of het verzoek van de afnemer daar een eigen type heeft, en hoe een `odrl:Request` daarop wordt afgebeeld.
</div>
