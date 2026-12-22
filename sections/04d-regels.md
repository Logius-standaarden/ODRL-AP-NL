# Regels

**Baseline.** [[ODRL]] 2.2: de klassen Permission, Prohibition en Duty.

Een `odrl:Permission`, `odrl:Prohibition` of `odrl:Duty` legt met deze eigenschappen vast hoe zij als geheel wordt ingevuld. De eisen staan in [[[#im-maatregelen]]].

| Eigenschap | URI | Bereik | Kardinaliteit | Optionaliteit | Herkomst |
| --- | --- | --- | --- | --- | --- |
| technische maatregel | `dpv:hasTechnicalMeasure` | `odrl:Constraint` met type `dpv:TechnicalMeasure` | 0..n | A | NL |
| organisatorische maatregel | `rdf:type` | `dpv:OrganisationalMeasure` | 0..1 | O | NL |

<aside class="example" title="Een verbod dat technisch wordt afgedwongen en een plicht die organisatorisch wordt ingevuld">

```turtle
@prefix dpv:  <https://w3id.org/dpv#> .
@prefix ex:   <https://voorbeeld.overheid.nl/beleid/> .
@prefix odrl: <http://www.w3.org/ns/odrl/2/> .

# Het verbod wordt als geheel afgedwongen door technisch beleid.
ex:verbod-doorlevering a odrl:Prohibition ;
    odrl:action odrl:distribute ;
    odrl:target ex:persoonsgegevens ;
    dpv:hasTechnicalMeasure ex:vw-technisch .

# De plicht wordt organisatorisch ingevuld.
ex:plicht-vernietiging a odrl:Duty , dpv:OrganisationalMeasure ;
    odrl:action odrl:delete ;
    odrl:target ex:persoonsgegevens .
```

</aside>

<div class="issue" title="[24] Standaard prohibitions & obligations">
Er zou gekozen kunnen worden om in dit profiel een aantal standaard prohibitions & obligations voor de overheidscontext te definiëren. Algemene principes van bestuur, dataminimalisatie, respecteren van doelbinding en dat soort zaken. Te bespreken of dit wenselijk is of dat het te gedetailleerd is voor deze spec.
</div>

<div class="issue" title="[58] Tegenstrijdige regels">
Uit de schrijversgroep van 2 december 2026. Het profiel moet iets zeggen over wat geldt als een toestemming en een verbod op hetzelfde van toepassing zijn, binnen één policy of tussen policies. ODRL 2.2 kent hiervoor de eigenschap `odrl:conflict` op een policy, met de waarden `perm`, `prohibit` en `invalid`. Te bespreken: of het profiel een waarde voorschrijft of aanbeveelt, of dat een domeinprofiel dit vastlegt.
</div>
