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

<div class="issue" title="Verwijzen naar wet- en regelgeving">
(voorstel MW 3 dec 2026)
Een beleid of regel verwijst naar de wet- of regelgeving waarop het berust met een knoop van type `eli:LegalResource`, of `eli:LegalResourceSubdivision` voor een artikel of lid. Verwijs zo precies als de grondslag is: naar het artikel als dat de bevoegdheid geeft, anders naar de regeling.

De knoop heeft ten minste een titel (`eli:title`) en, voor Nederlandse regelgeving, de BWB-identificatie (`eli:id_local`). Een onderdeel verwijst met `eli:is_part_of` naar de regeling.

**De IRI van de knoop**. Gebruik de ELI-IRI als de uitgever die voor de regeling heeft vastgesteld. Voor EU-recht is dat nu al zo (`http://data.europa.eu/eli/…`). Voor Nederlandse regelgeving bestaat nog geen ELI-IRI. Tot die er is, gebruikt het beleid een eigen IRI voor de knoop en verwijst het met rdfs:seeAlso naar de vindplaats op wetten.overheid.nl, in de vorm van een Juriconnect-verwijzing. Gebruik de URL van wetten.overheid.nl niet als IRI van de knoop: die URL wijst een webpagina aan, niet de regeling.

**Overgang**. Zodra voor een regeling een ELI-IRI beschikbaar is, vervangt die de eigen IRI. Titel, BWB-identificatie en de verwijzing naar de vindplaats mogen blijven staan. Een afnemer herkent dezelfde regeling aan de BWB-identificatie, ongeacht welke IRI gebruikt is.

**Geldigheid in de tijd**. De verwijzing wijst de regeling aan, niet een versie. Welke versie gold, volgt uit de geldigheid van het beleid. Wie een vaste versie bedoelt, neemt de datum op in de Juriconnect-verwijzing.

**voorbeeld tijdens de overgang**
```
b:grondslag-wgs-art8 a eli:LegalResourceSubdivision ;
    eli:title "Wet gemeentelijke schuldhulpverlening, artikel 8"@nl ;
    eli:id_local "BWBR0031331" ;
    eli:is_part_of b:grondslag-wgs ;
    rdfs:seeAlso <https://wetten.overheid.nl/jci1.3:c:BWBR0031331&artikel=8> .

b:beleid dpv:hasLegalBasis b:grondslag-wgs-art8 .
```
</div>

## Beleidssoorten {#im-beleidssoorten}

Een policy MOET een van deze beleidssoorten hebben: `odrl:Set`, `odrl:Offer`, `odrl:Request` of `odrl:Agreement`.

`odrl:Request` staat in de Common Vocabulary van [[ODRL-VOCAB]], die niet normatief is. [[ODRL]] staat toe dat een profiel beleidssoorten toevoegt. Dit profiel neemt `odrl:Request` op die manier normatief op.

De beleidssoorten `odrl:Ticket`, `odrl:Assertion` en `odrl:Privacy` uit [[ODRL-VOCAB]] MOGEN NIET worden gebruikt.

<div class="issue" title="Niet-gebruikte beleidssoorten">
Voorstel uit het overleg van 20 november 2026, zonder bezwaar. Voor zover bekend gebruikt ook [[DSP]] deze beleidssoorten niet.

- Een `odrl:Ticket` past bij een toegangsbewijs aan toonder, zoals het bewijs waarmee een vervoerder een zending ophaalt. De werkgroep heropent de keuze als er een voorbeeld uit de overheidspraktijk is.

</div>
