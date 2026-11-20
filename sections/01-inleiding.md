# Inleiding

**Baseline.** [[ODRL]] 2.2 en [[ODRL-VIS]].

## Doel

ODRL (Open Digital Rights Language) biedt een gestandaardiseerde, machine-leesbare taal voor het eenduidig beschrijven van rechten, beperkingen en verplichtingen met betrekking tot digitale content, gegevens en services.

ODRL-AP-NL definieert een applicatieprofiel op ODRL waarmee gegevensaanbieders en -afnemers toegangsbeleid voor gegevensverwerkingen bij het uitvoeren van overheidstaken eenduidig kunnen omschrijven en beschikbaar maken.

<div class="note" title="Placeholder">
Relatie met 'gewone' ODRL profielen expliciet maken. We zeggen nu applicatieprofiel omdat we expliciet niet een overheidsdomein definieren. (Maar suggereren wel hoe je dat zou moeten willen doen)
</div>

<div class="issue" title="Inbreng werksessie 6 oktober 2026">
- Aandachtspunt uit de sessie: het document gaat al snel diep de techniek in. Voor "anderen" moet het doel, het nut en het toepassingsgebied van het profiel goed duidelijk gemaakt kunnen worden.
</div>

## Doelgroep

Nederlandse overheden (Rijk, provincies, gemeenten en waterschappen) en instellingen uit de (semi-)publieke sector.

## Scope ("minimaal")

toegangsbeleid voor gegevensverwerkingen bij het uitvoeren van overheidstaken
- richtlijnen en vocabulaires voor het uitdrukken van typische 'overheids' use cases:
  - medewerker in organisatie en afdeling
  - doelbinding
  - juridisch brede doelgroepen (alle burgers met atrributen X en Y)
- relatie met andere modellen
  - integratie met DCAT-AP-NL (vraag Niels Hofmann tzt om verwijzing van DCAT-AP-NL naar ODRL-AP-NL)
- aanbevelingen en vereisten voor specifiek modelleren van domeincontexten

Buiten scope: 
 - specifiek modelleren van domeincontexten zelf
 - ODRL-beleid voor DQV-vereisten (beleid op datakwaliteit; geen toegangsbeleid voor gegevensverwerking)


<div class="issue" title="Dataspace Protocol">
@Rens: Hoe zou eventueel DSP gebruik hier in het profiel terugkomen?
</div>

## Delta-principe

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt hoe het profiel zich beperkt tot wat bovenop de baseline komt.
</div>

## Niveaus van toegangsbeleid {#niveaus}

*Niet normatief*

Toegangsbeleid bestaat op meerdere niveaus. Dit profiel onderscheidt twee assen: het object waartoe toegang wordt verleend, en de stap in de totstandkoming van het beleid.

### Het object van het beleid

| Niveau | Object | Vraag die het beleid beantwoordt | Voorbeeld |
|---|---|---|---|
| Stelsel | een afsprakenstelsel of voorziening | onder welke voorwaarden treedt een organisatie toe | het afsprakenstelsel van het Federatief Datastelsel; de aansluitvoorwaarden uit het Logisch Ontwerp BRP |
| Dataset | een dataset uit een catalogus [[DCAT-AP-NL]] | onder welke voorwaarden krijgt een afnemer de dataset, en welke beperkingen gelden voor het gebruik | de systematische verstrekking uit de BRP |
| Informatiemodel | objecttypen, attributen en relaties binnen de dataset | wat mag een afnemer binnen de dataset | de gegevens in de bijlagen van een autorisatiebesluit |
| Applicatie | een API, met operaties en velden | welke gebruiker krijgt in welke context welke operatie en welke velden | het beleid dat een Policy Decision Point uitvoert, zie [[[#im-technisch-beleid]]] |

Het informatiemodelniveau beschrijft de gegevens los van de techniek. Het applicatieniveau beschrijft de technische toegang. Dat niveau kan zich herhalen: in een keten heeft elke schakel eigen applicatiebeleid.

### De stap in de totstandkoming

Op elk niveau kan beleid drie stappen doorlopen: een aanbod (`odrl:Offer`), een verzoek (`odrl:Request`) en een overeenkomst (`odrl:Agreement`), zie [[[#im-beleidsrelaties]]]. Een aanbod stelt de voorwaarden voor iedere afnemer. Een overeenkomst legt vast wat voor één afnemer geldt.

| Niveau | Aanbod | Overeenkomst |
|---|---|---|
| Stelsel | de toetredingsvoorwaarden | de toetreding van één organisatie |
| Dataset | de voorwaarden waaronder de dataset wordt verstrekt | de verstrekking aan één afnemer, met haar beperkingen |
| Informatiemodel | de gegevens die verstrekt kunnen worden | de gegevens die één afnemer krijgt |
| Applicatie | de operaties en velden die een API biedt | de toegang van één applicatie of gebruiker |

<div class="issue" title="Eén as of twee">
Te bespreken: of aanbod en overeenkomst een eigen as zijn, zoals hier, of treden in dezelfde hiërarchie (aanbod op de dataset boven overeenkomst op de dataset). Beleid op stelselniveau is in de praktijk vrijwel altijd een aanbod.
</div>

<div class="issue" title="Relatie tussen de niveaus">
Nog niet vastgelegd is hoe beleid op een lager niveau verwijst naar het beleid op het niveau erboven waarbinnen het geldt, en hoe de objecten van de niveaus aan elkaar hangen. Kandidaten: `prov:wasDerivedFrom` tussen de policies; `odrl:partOf` tussen de doelobjecten.
</div>

<div class="issue" title="Relatie met MIM">
@Rob: de niveaus informatiemodel en applicatie relateren aan de niveaus 2, 3 en 4 van [[MIM]].
</div>

<div class="issue" title="Aantekeningen uit het overleg">

1 - relatie domeinspecifieke ODRL profielen
2 -
3 -
4 - wel in scope; niet perse normatief - odrl evaluator of AuthZEN dynamiek

- Stelselniveau (RvIG aansluitvoorwaarden; Federatief Datastelsels)
- Omschrijvende policy op een publieke dataset (DCAT-AP-NL niveau)
- Voor een applicatie op echt specifieke velden/kolommen in tabellen/resultaten

</div>

## Leeswijzer

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komt de opbouw van dit document.
</div>
