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

<div class="issue" title="Betekenis van Request">
[[ODRL-VOCAB]] definieert een Request als 'A Policy that proposes a Rule over an Asset from an assignee'. Het profiel gebruikt een Request als verzoek om een overeenkomst op een aanbod. @Rens gaat na of dat gebruik binnen de definitie en de eisen van ODRL-VOCAB valt, en hoe het aansluit op [[DSP]]. De eerste inschatting in het overleg van 20 november 2026 is dat het past.

Past het niet, dan kiest de werkgroep tussen twee mogelijkheden: het profiel gebruikt `odrl:Request` niet, of het legt de afwijkende betekenis uitdrukkelijk vast.
</div>

<div class="issue" title="Overname van regels uit het aanbod">
Voorstel: een overeenkomst verwijst naar de regels van het aanbod met dezelfde IRI's en schrijft ze niet opnieuw uit. Een viewer kan ze dan tonen als overgenomen uit het aanbod. Nog uit te werken.
</div>

## Relaties tussen Offer, Request en Agreement {#im-beleidsrelaties}

De relatie tussen een aanbod, een verzoek en een overeenkomst is een `prov:wasDerivedFrom` tussen de policies. De beleidssoorten aan beide kanten bepalen de betekenis.

| Van | Naar | Betekenis | Kandidaat voor een eigen eigenschap |
|---|---|---|---|
| `odrl:Request` | `odrl:Offer` | het verzoek vraagt om het aanbod | `apnl:verzoektOm` |
| `odrl:Agreement` | `odrl:Offer` | de overeenkomst aanvaardt het aanbod | `apnl:aanvaardt` |
| `odrl:Agreement` | `odrl:Request` | de overeenkomst beantwoordt het verzoek | `apnl:beantwoordt` |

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

<div class="issue" title="Keuze van de eigenschap">
Over deze paragraaf is geen consensus (overleg van 20 november 2026). De eisen hierboven zijn een voorstel.

Het bezwaar is dat `prov:wasDerivedFrom` de ene policy voorstelt als een bewerking van de andere. Voor een overeenkomst die het aanbod overneemt is dat verdedigbaar. Voor een verzoek op een aanbod is het dat minder. Voor `prov:wasDerivedFrom` pleit dat het profiel een bestaande term hergebruikt en dat [[ODRL-VIS]] dezelfde keuze maakt. ODRL-VIS beveelt voor ODRL 3 eigen eigenschappen aan.

Criterium uit de werkgroep van 24 november 2026: een bestaande term met een ruimere betekenis is bruikbaar, een term waarvan de betekenis maar deels overlapt niet.

Mogelijkheden:

1. `prov:wasDerivedFrom` voor de drie relaties, tot ODRL 3 eigen eigenschappen definieert.
2. `prov:wasDerivedFrom` alleen van overeenkomst naar aanbod, en eigen eigenschappen voor de andere twee.
3. Eigen eigenschappen voor de drie relaties, zoals in de laatste kolom van de tabel. De namen zijn werknamen. De keuze tussen Nederlandse en Engelse namen staat open.

Toets voor de keuze: nagaan of Offer, Request en Agreement als `prov:Entity` te lezen zijn en of de relatie dan past. [[PROV-O]] rekent tot afleiding ook 'the construction of a new entity based on a pre-existing entity'. De uitkomst hangt samen met het issue over de betekenis van Request in [[[#im-totstandkoming]]].
</div>
