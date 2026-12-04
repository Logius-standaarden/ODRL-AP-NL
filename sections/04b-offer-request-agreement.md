# Offer, Request en Agreement

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komen de Nederlandse toevoegingen op Offer, Request en Agreement en hun onderlinge relaties.
</div>

**Baseline.** [[ODRL]] 2.2: de beleidssoorten Offer en Agreement; [[ODRL-VOCAB]]: Request.

<div class="issue" title="Inbreng werksessie 6 oktober 2026">

- Aanvraag + Request
- Weigeringsgronden
- Beleid op beleid
  - Onderhandeling / overeenkomsten
  - Federativiteit: hoe omgaan met intrekken van overeenkomst door leverancier ("niet voor hier")
- Aanbod -> Verzoek -> Overeenkomst relaties (voorbereid)
- Hergebruik Offer Duties op Agreements (voorbereid)

</div>

## Aanbod, verzoek en overeenkomst per niveau {#im-totstandkoming}

Op elk niveau uit [[[#niveaus]]] kan beleid drie stappen doorlopen: een aanbod (`odrl:Offer`), een verzoek (`odrl:Request`) en een overeenkomst (`odrl:Agreement`). Een aanbod stelt de voorwaarden voor iedere afnemer. Een overeenkomst legt vast wat voor één afnemer geldt.

| Niveau | Aanbod | Overeenkomst |
|---|---|---|
| Dataset | de voorwaarden waaronder de dataset wordt verstrekt | de verstrekking aan één afnemer, met haar beperkingen |
| Informatiemodel | de gegevens die verstrekt kunnen worden | de gegevens die één afnemer krijgt |
| Applicatie | de operaties en velden die een API of gebruikersinterface biedt | de toegang van één applicatie of gebruiker |

Een verzoek is een `odrl:Request` in de betekenis van [[ODRL-VOCAB]]: 'A Policy that proposes a Rule over an Asset from an assignee'. De afnemer is de assignee en MOET in het verzoek staan. De aanbieder MAG als assigner in het verzoek staan.

Offer, Request en Agreement zijn in ODRL disjuncte klassen. Elke stap is daarom een eigen policy met een eigen `uid`. De relaties tussen de stappen staan in [[[#im-beleidsrelaties]]]. De aansluiting op [[DSP]] staat in [[[#im-dsp]]].

<div class="issue" title="Verzoek zonder aanbod">
Een verzoek komt in dit profiel altijd voort uit een aanbod. Een verzoek zonder voorafgaand aanbod, zoals een aanvraag voor een datavergunning, valt daarmee buiten het profiel. Te bespreken of dit relevant is, nu elke dataset een aanbod MOET hebben.
</div>

<div class="issue" title="Overname van regels uit het aanbod">
Voorstel: een overeenkomst verwijst naar de regels van het aanbod met dezelfde IRI's en schrijft ze niet opnieuw uit. Een viewer kan ze dan tonen als overgenomen uit het aanbod. Nog uit te werken.
</div>

## Relaties tussen Offer, Request en Agreement {#im-beleidsrelaties}

De relaties tussen aanbod, verzoek en overeenkomst worden vastgelegd met `prov:wasDerivedFrom` uit [[PROV-O]]. De beleidssoorten aan beide kanten bepalen de betekenis van de relatie.

| Van | Naar | Betekenis |
|---|---|---|
| `odrl:Request` | `odrl:Offer` | het verzoek vraagt om het aanbod |
| `odrl:Agreement` | `odrl:Offer` | de overeenkomst aanvaardt het aanbod |
| `odrl:Agreement` | `odrl:Request` | de overeenkomst beantwoordt het verzoek |

Een `odrl:Request` MOET met `prov:wasDerivedFrom` verwijzen naar ten minste één `odrl:Offer` waarop het is gebaseerd. Een `odrl:Agreement` MOET met `prov:wasDerivedFrom` verwijzen naar de `odrl:Offer` die zij aanvaardt en, als er een verzoek aan voorafging, naar die `odrl:Request`.

Een herzien aanbod of verzoek is een nieuwe policy en MAG met `prov:wasRevisionOf` naar de vorige versie verwijzen.

<aside class="example" title="Aanbod, verzoek en overeenkomst">

```turtle
@prefix ex:   <https://voorbeeld.overheid.nl/beleid/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .
@prefix prov: <http://www.w3.org/ns/prov#> .

ex:aanbod a odrl:Offer .

ex:verzoek a odrl:Request ;
    prov:wasDerivedFrom ex:aanbod .

ex:overeenkomst a odrl:Agreement ;
    prov:wasDerivedFrom ex:aanbod , ex:verzoek .
```

</aside>

<div class="issue" title="Keuze van de eigenschap">
Keuze: `prov:wasDerivedFrom` voor de drie relaties. Criterium uit de werkgroep van 24 november 2026: een bestaande term met een ruimere betekenis is bruikbaar.
</div>

## Gebruik met het Dataspace Protocol {#im-dsp}

In [[DSP]] komen een aanbieder en een afnemer via een aanbod, een verzoek en een onderhandeling tot een overeenkomst.

Bij gebruik van DSP MOET het verzoek van de afnemer een `odrl:Request` zijn.

| Dit profiel | DSP |
|---|---|
| `odrl:Offer` | aanbod bij een dataset in de catalogus |
| `odrl:Request` | de eigenschap `offer` in het ContractRequestMessage |
| `odrl:Agreement` | het ContractAgreementMessage |

Aanbod, verzoek en overeenkomst MOETEN met `prov:wasDerivedFrom` aan elkaar gerelateerd zijn, volgens [[[#im-beleidsrelaties]]].

<div class="issue" title="Versie van DSP">
Deze paragraaf is gebaseerd op DSP 2024-1. Na te gaan in DSP 2025-1: of het verzoek van de afnemer daar een eigen type heeft, en hoe een `odrl:Request` daarop wordt afgebeeld.
</div>

<div class="issue" title="Wanneer past een verzoek bij een aanbod">
Te bespreken: of het profiel vastlegt wanneer een verzoek bij een aanbod past, zodat een aanbieder een verzoek automatisch kan aanvaarden. Uitgangspunt kan zijn dat een verzoek niet meer vraagt dan het aanbod toestaat en niets raakt wat het aanbod verbiedt. Eerder werk: DUODRL (Pandit en Esteves, 2024) en de vergelijkingssemantiek van Salas e.a. (2025).
</div>
