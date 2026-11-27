# Policy

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komen de Nederlandse toevoegingen op odrl:Policy.
</div>

**Baseline.** [[ODRL]] 2.2: de klasse Policy. Voor links tussen policies en voor versies en tijd, zie [[[#visualisatie]]].

<div class="issue" title="Inbreng werksessie 6 oktober 2026 / MW 20-11-2026">

- Grondslag
- Wettelijke grondslag
    - diverse bronnen:
        - wetten.overheid.nl
        - regels.overheid.nl -> https://www.ictu.nl/wendbare-wetsuitvoering/
        - https://regelrecht.rijks.app/
        - EU-wetgeving?
        - ...
- Herkomst: naar pagina/artikel waar mogelijk (voorbereid)
- Identifier (voorbereid)
- Policy: uid, herkomst, vervangt-keten/versies (voorbereid)
- Versionering: eigen versie, deprecated Temporal Profile, of voorschot op ODRL3 (voorbereid)

</div>

<div class="issue" title="Verwijzen naar wetgeving">
Voorstel uit het overleg van 25 november 2026.

- Het profiel verwijst naar wetgeving als `eli:LegalResource` uit [[ELI]], zoals [[CPSV-AP]] en [[DCAT-AP-NL]] dat doen.
- ELI is in Nederland nog niet geïmplementeerd. De realisatie wordt verwacht vanaf het tweede kwartaal van 2027. Tot die tijd bestaan er geen ELI-identifiers om naar te verwijzen.
- Tussenoplossing: een link naar de bepaling op wetten.overheid.nl volgens Juriconnect, opgenomen als gewone link zonder semantische betekenis. Het profiel documenteert uitdrukkelijk dat dit een tussenoplossing is.

Nog uit te werken: de eigenschap waarmee een policy of regel naar de `eli:LegalResource` verwijst, en de eigenschap voor de tussenoplossing.
</div>

## Beleidssoorten {#im-beleidssoorten}

Een policy MOET een van deze beleidssoorten hebben: `odrl:Set`, `odrl:Offer`, `odrl:Request` of `odrl:Agreement`.

De beleidssoorten `odrl:Ticket`, `odrl:Assertion` en `odrl:Privacy` uit [[ODRL-VOCAB]] MOGEN NIET worden gebruikt.

<div class="issue" title="Niet-gebruikte beleidssoorten">
Voorstel uit het overleg van 20 november 2026, zonder bezwaar. Voor zover bekend gebruikt ook [[DSP]] deze beleidssoorten niet.

- Een `odrl:Ticket` past bij een toegangsbewijs aan toonder, zoals het bewijs waarmee een vervoerder een zending ophaalt. De werkgroep heropent de keuze als er een voorbeeld uit de overheidspraktijk is.

</div>
