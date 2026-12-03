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

## Aansluiting op het Dataspace Protocol {#im-dsp}

*Niet normatief*

[[DSP]] beschrijft hoe een aanbieder en een afnemer in een dataspace tot een overeenkomst komen. DSP legt de berichten en de toestanden van de onderhandeling vast. Dit profiel legt de inhoud van het beleid vast en de relaties tussen aanbod, verzoek en overeenkomst.

| Stap | Dit profiel | DSP |
|---|---|---|
| Aanbod | `odrl:Offer` | `odrl:Offer` bij een dataset in de catalogus |
| Verzoek | `odrl:Request` | de eigenschap `offer` in het ContractRequestMessage |
| Overeenkomst | `odrl:Agreement` | `odrl:Agreement` in het ContractAgreementMessage |

**Aanbod.** DSP verplicht een aanbod bij elke dataset in de catalogus en staat een aanbod bij een distributie toe. Voor de verhouding tot DCAT-AP-NL, zie [[[#ld-dcat-ap-nl]]].

**Verzoek.** In DSP stuurt de afnemer een verzoek met een eigenschap `offer`, die een `@id` moet hebben. Dat `@id` verwijst in de regel naar een aanbod in de catalogus. De tekst van DSP noemt geen klasse voor het verzoek. Het voorbeeld en het schema typeren het als `odrl:Offer`. ODRL definieert een aanbod als voorstel van de assigner en een verzoek als voorstel van de assignee. Dit profiel beschrijft het voorstel van de afnemer daarom als `odrl:Request`.

**Onderhandeling.** Beide partijen kunnen een tegenvoorstel doen, tot de afnemer het laatste aanbod aanvaardt of de aanbieder een overeenkomst stuurt. DSP legt niet vast wanneer een verzoek bij een aanbod past. Die beoordeling laat DSP aan de implementaties over.

**Overeenkomst.** Een overeenkomst in DSP heeft een tijdstempel, een assigner, een assignee en een target, en hoort bij precies één dataset. DSP vereist geen verwijzing van de overeenkomst naar het aanbod of het verzoek. Dit profiel legt die herkomst vast met `prov:wasDerivedFrom`, zie [[[#im-beleidsrelaties]]].

<div class="issue" title="Versie van DSP">
Deze paragraaf is gebaseerd op DSP 2024-1. Na te gaan in DSP 2025-1: of het verzoek van de afnemer daar een eigen type heeft, en hoe een `odrl:Request` daarop wordt afgebeeld.
</div>

<div class="issue" title="Wanneer past een verzoek bij een aanbod">
Te bespreken: of het profiel vastlegt wanneer een verzoek bij een aanbod past, zodat een aanbieder een verzoek automatisch kan aanvaarden. Uitgangspunt kan zijn dat een verzoek niet meer vraagt dan het aanbod toestaat en niets raakt wat het aanbod verbiedt. Eerder werk: DUODRL (Pandit en Esteves, 2024) en de vergelijkingssemantiek van Salas e.a. (2025).
</div>
