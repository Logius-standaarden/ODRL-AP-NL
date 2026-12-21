# Waardelijsten en registers

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komen de waardelijsten en registers waarnaar het profiel verwijst, en wie ze beheert.
</div>

**Baseline.** [[ODRL-VOCAB]]: de Common Vocabulary.

<div class="issue" title="[47] Inbreng werksessie 6 oktober 2026">

- TOOI
- NL-SBB, ook grondslagen
- CBS / IMSO (?)
- Verwijzen naar / aandragen domeindefinities (cbs: wijk)
- Eigenaarschap van waardelijsten: zie de voorkeursladder in [[[#linked-data]]]
- TOOI voor waardelijsten (voorbereid)
- UPL als doelregister (voorbereid)
- Juriconnect/BWB voor grondslagen (voorbereid)
- TOOI, UPL/doelenregister, DPV, afnemersindicatie, Juriconnect (voorbereid)
- Identiteit: OIN, TOOI, DigiD/eHerkenning? (bij 4.3 Partijen, voorbereid)

</div>

## TOOI {#reg-tooi}

Beheerder: KOOP. Basis-IRI `https://identifier.overheid.nl/tooi/`.

**Organisatieregisters** (`tooi/id/`), één per soort organisatie:

| Soort organisatie | Register | Voorbeeld |
|---|---|---|
| gemeente | `gemeente/` | `gemeente/gm0363` (gemeente Amsterdam) |
| provincie | `provincie/` | `provincie/pv27` (provincie Noord-Holland) |
| waterschap | `waterschap/` | `waterschap/ws0151` (waterschap Groot Salland) |
| ministerie | `ministerie/` | `ministerie/mnre1034` (ministerie van Binnenlandse Zaken en Koninkrijksrelaties) |
| zelfstandig bestuursorgaan | `zbo/` | `zbo/zb000300` |
| samenwerkingsorgaan (gemeenschappelijke regeling) | `so/` | `so/so0596` (Zuidelijke Rekenkamer Noord-Brabant en Limburg) |
| Caribisch openbaar lichaam | `col/` | `col/col01` (openbaar lichaam Bonaire) |
| overige overheidsorganisatie | `oorg/` | `oorg/oorg10117` (Logius) |

Elke identifier verwijst naar de registratie van de organisatie, met haar klasse uit de TOOI-ontologie (`tooiont:Gemeente`, `tooiont:Ministerie`, `tooiont:Zbo`, alle onder `tooiont:Overheidsorganisatie`). Gebruik in het profiel: [[[#im-partijen]]].

## Erkende leftOperands {#reg-leftoperands}

Het profiel definieert één eigen leftOperand, `apnl:verwerkingsverzoek`. Voor het overige verklaart het bestaande eigenschappen als `odrl:LeftOperand`, met per operand de bron, het datatype en het gebruik in het profiel.

| leftOperand | Bron | Datatype | Gebruik |
|---|---|---|---|
| `foaf:age` | FOAF | `xsd:integer`, jaren | leeftijd van een partij, [[[#im-partijen]]] |
| `apnl:verwerkingsverzoek` | dit profiel | `apnl:Verwerkingsverzoek` | het verzoek dat tegen technisch beleid wordt getoetst, [[[#im-technisch-beleid]]] |

<div class="issue" title="[48] Lijst aanvullen">
Aan te vullen vanuit [[[#im-constraints]]]: doel, kanaal, rol, organisatie van de partij.
</div>
