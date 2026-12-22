# Conformiteit

**Baseline.** De eisen die [[ODRL]] 2.2 al stelt; de profielverklaring volgens [[ODRL-PROFILE-BP]].

**Overzicht normatieve uitspraken:**

| nr | uitspraak | niveau (MOET / AANBEVOLEN / MAG) | sectie |
| --- | --- | --- | --- |
| 1 | Een hiërarchie van assets is vastgelegd met `odrl:partOf` | MOET | [[[#im-assets-hierarchie]]] |
| 2 | Een overheidsorganisatie als partij wordt geïdentificeerd met haar TOOI-identifier | AANBEVOLEN | [[[#im-partijen]]] |
| 3 | Een doelgroep wordt gemodelleerd als PartyCollection, niet als Party | AANBEVOLEN | [[[#im-partijen]]] |
| 4 | Een PartyCollection voor een maatschappelijke doelgroep draagt met `dct:type` het begrip uit een beheerd register (TOOI) | MOET | [[[#im-partijen]]] |
| 5 | Een PartyCollection is met `skos:exactMatch` of `skos:closeMatch` gekoppeld aan verwante begrippen, zoals de DPV-categorie | MAG | [[[#im-partijen]]] |
| 6 | Een Request verwijst met `prov:wasDerivedFrom` naar ten minste één Offer waarop het is gebaseerd | MOET | [[[#im-request]]] |
| 7 | Een Agreement verwijst met `prov:wasDerivedFrom` naar de Offer die zij aanvaardt en naar de Request die zij beantwoordt | MOET | [[[#im-agreement]]] |
| 8 | Een constraint met `apnl:conformsToPolicy` heeft `apnl:verwerkingsverzoek` als leftOperand en een verwijzing naar technisch beleid als rightOperand | MOET | [[[#im-conformstopolicy]]] |
| 9 | Een technische constraint is getypeerd als `dpv:TechnicalMeasure`. Een regel of voorwaarde die het technische beleid afdwingt, verwijst er met `dpv:hasTechnicalMeasure` naar | AANBEVOLEN | [[[#im-maatregelen]]] |
| 10 | Een regel of voorwaarde die organisatorisch wordt ingevuld is getypeerd als `dpv:OrganisationalMeasure` | MAG | [[[#im-maatregelen]]] |
| 11 | Eigenschappen uit `properties` van een verwerkingsverzoek zijn RDF-eigenschappen van de resource zelf | MOET | [[[#im-verwerkingsverzoek-klasse]]] |
| 12 | Een verwerkingsverzoek in JSON is met een JSON-LD-context naar de Linked Data-weergave te vertalen | MOET | [[[#im-verwerkingsverzoek-klasse]]] |
| 13 | Een opgegeven beleidssoort is `odrl:Set`, `odrl:Offer`, `odrl:Request` of `odrl:Agreement` | MOET | [[[#im-beleidssoorten]]] |
| 14 | De beleidssoorten `odrl:Ticket`, `odrl:Assertion` en `odrl:Privacy` worden niet gebruikt | MAG NIET | [[[#im-beleidssoorten]]] |
| 15 | Assets zijn beschreven in een domeinprofiel waarnaar de policy met `odrl:profile` verwijst | AANBEVOLEN | [[[#im-assets-domeinprofiel]]] |
| 16 | Een verzoek of overeenkomst hergebruikt een ongewijzigde regel uit het aanbod onder dezelfde IRI | MOET | [[[#im-request]]], [[[#im-agreement]]] |
| 17 | Een domeinprofiel publiceert SHACL-shapes waarmee een policy tegen het domeinprofiel kan worden gecontroleerd | AANBEVOLEN | [[[#im-profiel]]] |
