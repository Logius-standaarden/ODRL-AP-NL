# Policy

**Baseline.** [[ODRL]] 2.2: de klasse Policy.

<div class="issue" title="[46a] Versies en tijd">
De ODRL Visualisation Note [[ODRL-VIS]] beschrijft een conventie voor versies van beleid en de periode waarin een versie geldt. Het is niet zeker dat de Note internationaal wordt overgenomen. Voorstel (werkgroep van 24 november 2026, nog niet in de schrijversgroep besproken): de conventie hier opnemen als Nederlandse conventie, en niet naar de Note verwijzen als baseline.
</div>

<div class="issue" title="[13] Verwijzen naar wetgeving">
Voorstel uit het overleg van 25 november 2026.

- Het profiel verwijst naar wetgeving als `eli:LegalResource` uit [[ELI]], zoals [[CPSV-AP]] en [[DCAT-AP-NL]] dat doen.
- ELI is in Nederland nog niet geïmplementeerd. De realisatie wordt verwacht vanaf het tweede kwartaal van 2027. Tot die tijd bestaan er geen ELI-identifiers om naar te verwijzen.
- Tussenoplossing: een link naar de bepaling op wetten.overheid.nl volgens Juriconnect, opgenomen als gewone link zonder semantische betekenis. Het profiel documenteert uitdrukkelijk dat dit een tussenoplossing is.

Nog uit te werken: de eigenschap waarmee een policy of regel naar de `eli:LegalResource` verwijst, en de eigenschap voor de tussenoplossing.
</div>

## Beleidssoorten {#im-beleidssoorten}

Een policy MOET een van deze beleidssoorten hebben: `odrl:Set`, `odrl:Offer`, `odrl:Request` of `odrl:Agreement`.

`odrl:Request` staat in de Common Vocabulary van [[ODRL-VOCAB]], die niet normatief is. [[ODRL]] staat toe dat een profiel beleidssoorten toevoegt. Dit profiel neemt `odrl:Request` op die manier normatief op.

De beleidssoorten `odrl:Ticket`, `odrl:Assertion` en `odrl:Privacy` uit [[ODRL-VOCAB]] MOGEN NIET worden gebruikt.
