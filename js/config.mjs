import { loadRespecWithConfiguration } from "https://logius-standaarden.github.io/publicatie/respec/organisation-config.mjs";

loadRespecWithConfiguration({
  specStatus: "WV",
  specType: "ST",
  pubDomain: "api",
  shortName: "odrl-ap-nl",
  publishDate: "2026-10-27",
  publishVersion: "0.2.0",
  spellcheck: false,
  prevVersion: [],
  github: "https://github.com/Logius-standaarden/ODRL-AP-NL",
  authors:
    [
      {
        name: "Michiel Trimpe",
        company: "ICTU",
        companyURL: "https://www.ictu.nl"
      },
      {
        name: "Mark Westbroek",
        company: "Common Ground - VNG",
        companyURL: "https://www.commonground.nl"
      },
      {
        name: "Rens Kievit",
        mailto: "rens.kievit@rijksoverheid.nl",
        company: "Ministerie van Binnenlandse Zaken en Koninkrijksrelaties",
        companyURL: "https://www.rijksorganisatieodi.nl"
      }
    ],
  editors:
    [
      {
        name: "Werkgroep Federatieve Toegangsverlening",
        company: "ICTU",
        companyURL: "https://www.ictu.nl"
      }
    ],
  localBiblio: {
    "ODRL": {
      href: "https://www.w3.org/TR/odrl-model/",
      title: "ODRL Information Model 2.2",
      publisher: "W3C",
      date: "15 February 2018"
    },
    "TOOI": {
      href: "https://standaarden.overheid.nl/tooi",
      title: "Thesaurus en Ontologie Overheidsinformatie (TOOI)",
      publisher: "KOOP"
    },
    "DPV": {
      href: "https://w3id.org/dpv",
      title: "Data Privacy Vocabulary (DPV)",
      publisher: "W3C Data Privacy Vocabularies and Controls CG"
    },
    "DCAT-AP-NL": {
      href: "https://docs.geostandaarden.nl/dcat/dcat-ap-nl30/",
      title: "DCAT-AP-NL",
      publisher: "Geonovum"
    },
    "DCAT-3": {
      href: "https://www.w3.org/TR/vocab-dcat-3/",
      title: "Data Catalog Vocabulary (DCAT) - Version 3",
      publisher: "W3C"
    },
    "ODRL-FORMAL": {
      href: "https://w3c.github.io/odrl/formal-semantics/",
      title: "ODRL Formal Semantics (CG Draft)",
      publisher: "W3C ODRL Community Group"
    },
    "ODRL-PROFILE-BP": {
      href: "https://w3c.github.io/odrl/profile-bp/",
      title: "ODRL V2.2 Profile Best Practices",
      publisher: "W3C ODRL Community Group"
    },
    "ODRL-BP": {
      href: "https://w3c.github.io/odrl/bp/",
      title: "ODRL V2.2 Implementation Best Practices",
      publisher: "W3C ODRL Community Group"
    },
    "PROF": {
      href: "https://www.w3.org/TR/dx-prof/",
      title: "The Profiles Vocabulary",
      publisher: "W3C"
    },
    "DSP": {
      href: "https://eclipse-dataspace-protocol-base.github.io/DataspaceProtocol/",
      title: "Dataspace Protocol",
      publisher: "IDSA / Eclipse Dataspace Working Group"
    },
    "NL-SBB": {
      href: "https://docs.geostandaarden.nl/nl-sbb/nl-sbb/",
      title: "NL-SBB: Standaard voor het beschrijven van begrippen",
      publisher: "Geonovum"
    },
    "ODRL-VOCAB": {
      href: "https://www.w3.org/TR/odrl-vocab/",
      title: "ODRL Vocabulary & Expression 2.2",
      publisher: "W3C"
    },
    "ODRL-VIS": {
      href: "https://vng-realisatie.github.io/ftv/odrlvis/note/",
      title: "ODRL Visualisation Note",
      publisher: "Werkgroep FTV"
    },
    "AUTHZEN": {
      href: "https://openid.net/specs/authorization-api-1_0.html",
      title: "Authorization API 1.0",
      publisher: "OpenID Foundation"
    },
    "AUTHZEN-NLGOV": {
      href: "https://vng-realisatie.github.io/ftv/methodiek/authzen-nlgov",
      title: "NLGov-profiel op OpenID AuthZEN",
      publisher: "Werkgroep FTV"
    },
    "ELI": {
      href: "https://eur-lex.europa.eu/eli-register/about.html",
      title: "European Legislation Identifier (ELI)",
      publisher: "Publicatiebureau van de Europese Unie"
    },
    "PROV-O": {
      href: "https://www.w3.org/TR/prov-o/",
      title: "PROV-O: The PROV Ontology",
      publisher: "W3C"
    },
    "DQV": {
      href: "https://www.w3.org/TR/vocab-dqv/",
      title: "Data on the Web Best Practices: Data Quality Vocabulary",
      publisher: "W3C"
    },
    "CPSV-AP": {
      href: "https://semiceu.github.io/CPSV-AP/",
      title: "Core Public Service Vocabulary Application Profile (CPSV-AP)",
      publisher: "SEMIC"
    },
    "CCCEV": {
      href: "https://semiceu.github.io/CCCEV/",
      title: "Core Criterion and Core Evidence Vocabulary (CCCEV)",
      publisher: "SEMIC"
    },
    "VC-DATA-MODEL": {
      href: "https://www.w3.org/TR/vc-data-model-2.0/",
      title: "Verifiable Credentials Data Model v2.0",
      publisher: "W3C"
    },
    "UPL": {
      href: "https://standaarden.overheid.nl/upl",
      title: "Uniforme Productnamenlijst (UPL)",
      publisher: "KOOP"
    },
    "MIM": {
      href: "https://docs.geostandaarden.nl/mim/mim/",
      title: "MIM - Metamodel Informatie Modellering",
      publisher: "Geonovum"
    },
    "NORA": {
      href: "https://www.noraonline.nl/",
      title: "NORA - Nederlandse Overheid Referentie Architectuur",
      publisher: "ICTU"
    }
  },
});
