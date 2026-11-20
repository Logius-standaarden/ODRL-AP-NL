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

## Relaties tussen Offer, Request en Agreement {#im-beleidsrelaties}

De relatie tussen een aanbod, een verzoek en een overeenkomst is een `prov:wasDerivedFrom` tussen de policies, volgens [[ODRL-VIS]] §4. De beleidssoorten aan beide kanten bepalen de betekenis.

| Van | Naar | Betekenis |
|---|---|---|
| `odrl:Request` | `odrl:Offer` | het verzoek vraagt om het aanbod |
| `odrl:Agreement` | `odrl:Offer` | de overeenkomst aanvaardt het aanbod |
| `odrl:Agreement` | `odrl:Request` | de overeenkomst beantwoordt het verzoek |

Een `odrl:Request` op een aanbod MOET met `prov:wasDerivedFrom` naar die `odrl:Offer` verwijzen. Een `odrl:Agreement` MOET met `prov:wasDerivedFrom` verwijzen naar de `odrl:Offer` die zij aanvaardt en, als er een verzoek aan voorafging, naar die `odrl:Request`.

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

<div class="issue" title="Eigen eigenschappen voor de relaties">
[[ODRL-VIS]] beveelt voor ODRL 3 eigen eigenschappen voor deze relaties aan. Te bespreken: of het profiel bij `prov:wasDerivedFrom` blijft tot ODRL 3 ze definieert.
</div>
