# Terminologie

<div class="note" title="Placeholder">
Tekst van de werkgroep. Hier komen de begrippen van het profiel en hun koppeling aan ODRL-termen.
</div>

De sleutelwoorden MOET, MOET NIET, VEREIST, MAG NIET, ZOU MOETEN, ZOU NIET
MOETEN, AANBEVOLEN en OPTIONEEL in dit document worden geïnterpreteerd zoals
beschreven in [[rfc2119]].

**Brugtabel**

| Nederlandse term | ODRL-term | herkomst | sectie |
|---|---|---|---|
| partij | `odrl:Party` | ODRL 2.2 | [[[#im-partijen]]] |
| doelgroep | `odrl:PartyCollection` | ODRL 2.2 | [[[#im-partijen]]] |
| … | … | … | … |

<div class="issue" title="[8] Policy, set en regel">
Uit de werkgroep van 24 november 2026. De termen policy, beleid, beleidsset en regel lopen door elkaar. In een organisatie wordt 'policy' als 'beleid' gelezen, terwijl een `odrl:Set` alleen een groepering van regels is. Dezelfde regel kan onder een set per bron (een wet, een convenant) en onder een set per dataset hangen.

Op te nemen: de Nederlandse termen voor `odrl:Policy`, `odrl:Set` en `odrl:Rule` in de brugtabel, en een schema dat laat zien hoe wet- en regelgeving, sets en regels samenhangen. Voorstel voor de termen: een set is een regelset en geen beleidsset.
</div>
