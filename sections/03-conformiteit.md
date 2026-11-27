# Conformiteit

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt wanneer een policy of implementatie conform ODRL-AP-NL is.
</div>

**Baseline.** De eisen die [[ODRL]] 2.2 al stelt; de profielverklaring volgens [[ODRL-PROFILE-BP]].

**Overzicht normatieve uitspraken**

| nr | uitspraak | niveau (MOET / AANBEVOLEN / MAG) | sectie |
|---|---|---|---|
| 1 | SHOULD: asset types (hiërarchieën) | ZOU MOETEN | [[[#im-assets]]] |
| 2 | Een overheidsorganisatie als partij wordt geïdentificeerd met haar TOOI-identifier | AANBEVOLEN | [[[#im-partijen]]] |
| 3 | Een doelgroep wordt gemodelleerd als PartyCollection, niet als Party | AANBEVOLEN | [[[#im-partijen]]] |
| 4 | Een PartyCollection voor een maatschappelijke doelgroep draagt met `dct:type` het begrip uit een beheerd register (TOOI) | MOET | [[[#im-partijen]]] |
| 5 | Een PartyCollection is met `skos:exactMatch` of `skos:closeMatch` gekoppeld aan verwante begrippen, zoals de DPV-categorie | MAG | [[[#im-partijen]]] |
| 6 | Een Request op een aanbod verwijst met `prov:wasDerivedFrom` naar de Offer (voorstel, geen consensus) | MOET | [[[#im-beleidsrelaties]]] |
| 7 | Een Agreement verwijst met `prov:wasDerivedFrom` naar de Offer die zij aanvaardt en naar de Request die zij beantwoordt (voorstel, geen consensus) | MOET | [[[#im-beleidsrelaties]]] |
| 8 | Een constraint met `apnl:conformsToPolicy` heeft `apnl:verwerkingsverzoek` als leftOperand en een verwijzing naar technisch beleid als rightOperand | MOET | [[[#im-conformstopolicy]]] |
| 9 | Een technische constraint is getypeerd als `dpv:TechnicalMeasure` en verwijst met `prov:wasDerivedFrom` naar de voorwaarden die zij afdwingt | AANBEVOLEN | [[[#im-conformstopolicy]]] |
| 10 | Een voorwaarde die organisatorisch wordt ingevuld is getypeerd als `dpv:OrganisationalMeasure` | MAG | [[[#im-conformstopolicy]]] |
| 11 | Eigenschappen uit `properties` van een verwerkingsverzoek staan als RDF-eigenschap op de knoop zelf | MOET | [[[#im-verwerkingsverzoek-klasse]]] |
| 12 | Een verwerkingsverzoek in JSON is met een JSON-LD-context naar de Linked Data-weergave te vertalen | MOET | [[[#im-verwerkingsverzoek-klasse]]] |
| 13 | Een policy heeft de beleidssoort `odrl:Set`, `odrl:Offer`, `odrl:Request` of `odrl:Agreement` | MOET | [[[#im-beleidssoorten]]] |
| 14 | De beleidssoorten `odrl:Ticket`, `odrl:Assertion` en `odrl:Privacy` worden niet gebruikt | MAG NIET | [[[#im-beleidssoorten]]] |

<div class="issue" title="Inbreng werksessie 6 oktober 2026">

- SHOULD: asset types (hiërarchieën)
- MAY en MUST: leeg
- odrl:profile-verklaring (voorbereid)
- MOET/ZOU-overzicht, SHACL-toetsing (voorbereid)
- evaluatieregels (deny-by-default, alles-of-niets) (voorbereid)
- Toetsregels (SHACL) bij elke normatieve uitspraak (voorbereid)

</div>
