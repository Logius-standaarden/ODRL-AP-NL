# Assets

**Baseline.** [[ODRL]] 2.2: de klassen Asset en AssetCollection.

Het doelobject van een regel is een `odrl:Asset` of een `odrl:AssetCollection`. Wat het doelobject is, bepaalt het niveau van het beleid, zie [[[#niveaus]]].

## Hiërarchie van assets {#im-assets-hierarchie}

Een hiërarchie van assets is niet verplicht. Legt beleid een hiërarchie vast, dan MOET de relatie tussen een deel en het geheel `odrl:partOf` zijn.

<div class="issue" title="[59] Afstemming op MIM">
@Niels gaat na hoe de hiërarchie aansluit op [[MIM]], waar objecttypen, gegevensgroepen en attribuutsoorten dezelfde gelaagdheid hebben, en houdt daarbij rekening met MIM 2.0 (schrijversgroep van 27 november 2026). Open is ook hoe de niveaus van de hiërarchie worden getypeerd (`rdf:type`) en of de tekst MIM noemt. De gedachte is een aanbeveling om aan te sluiten op een MIM-model als dat er is.
</div>

## Assets in een domeinprofiel {#im-assets-domeinprofiel}

Het is AANBEVOLEN om de assets waarnaar beleid verwijst te beschrijven in een domeinprofiel, met hun IRI's en hun ontologie, en de policy met `odrl:profile` naar dat domeinprofiel te laten verwijzen.
