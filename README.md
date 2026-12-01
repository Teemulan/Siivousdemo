
# SiistiVuoro

SiistiVuoro on selaimessa toimiva minidemo,
joka helpottaa siivousyrityksen päivittäistä
työnjohtoa ja työvuorojen hallintaa.

## Ratkaistava ongelma

Työntekijän äkillinen poissaolo voi aiheuttaa
haasteita siivousyrityksen päivittäisessä toiminnassa.

Työnjohtajan täytyy löytää nopeasti korvaava
työntekijä ilman päällekkäisiä työvuoroja.

SiistiVuoro tarjoaa tähän yksinkertaisen
ja selkeän työkalun.

## Ominaisuudet

- Päivän työvuorojen tarkastelu
- Uusien työvuorojen lisääminen
- Päällekkäisten työvuorojen estäminen
- Virheellisten työaikojen estäminen
- Työntekijöiden poissaolojen hallinta
- Vapaiden sijaisten ehdottaminen
- Sijaisen vahvistaminen
- Työntekijöiden tilanteen tarkastelu
- Tietojen tallentaminen selaimeen
- Demotietojen palauttaminen

## Normaali työnkulku

1. Työnjohtaja tarkastelee päivän työvuoroja.
2. Syöttää uuden siivouskohteen.
3. Valitsee työntekijän ja työajan.
4. Lisää työvuoron.
5. Sovellus tarkistaa työntekijän saatavuuden.
6. Työvuoro ilmestyy päivän suunnitelmaan.

## Poikkeustilanteen käsittely

1. Työntekijä ilmoitetaan poissaolevaksi.
2. Hänen työvuoronsa muuttuvat avoimiksi.
3. Sovellus etsii saatavilla olevat sijaiset.
4. Työnjohtaja valitsee korvaavan työntekijän.
5. Työvuoro muuttuu miehitetyksi.

Jos vapaita sijaisia ei ole, sovellus ilmoittaa
tilanteesta ja jättää työvuoron avoimeksi.

## Käytetyt teknologiat

- HTML5
- CSS3
- JavaScript
- LocalStorage
- Visual Studio Code
- Git ja GitHub

## Teknologiavalintojen perustelut

Toteutuksessa käytettiin HTML:ää, CSS:ää ja
JavaScriptiä ilman ulkoisia kirjastoja tai
sovelluskehyksiä.

Tavoitteena oli rakentaa kevyt, helposti
ymmärrettävä ja selaimessa toimiva minidemo.

LocalStorage valittiin tietojen tallentamiseen,
koska se mahdollistaa tietojen säilymisen ilman
erillistä tietokantaa tai taustapalvelinta.

Sijaisten valinnassa hyödynnetään työntekijöiden
poissaolotietoja ja olemassa olevia työvuoroja.
Näin vältetään päällekkäiset työvuorot ja
poissaolevien työntekijöiden valitseminen.

Git mahdollistaa muutosten versionhallinnan,
ja GitHub toimii lähdekoodin jakelukanavana.

GitHub Pages valittiin julkaisualustaksi,
jotta sovellusta voi kokeilla suoraan selaimessa
ilman asennuksia tai kirjautumista.


## Projektin rakenne

- index.html - Käyttöliittymän rakenne
- style.css - Käyttöliittymän ulkoasu
- script.js - Sovelluksen toimintalogiikka
- README.md - Projektin dokumentaatio


## Käyttöohjeet

Sovellus on julkaistu GitHub Pagesissa, ja sitä
voi käyttää suoraan selaimessa ilman asennuksia
tai kirjautumista.

Avaa SiistiVuoro-demo tästä: https://teemulan.github.io/Siivousdemo/

## Testaus

Sovellusta testattiin manuaalisesti selaimessa
sekä normaalien työnkulkujen että
poikkeustilanteiden osalta.

| Testattava toiminnallisuus | Tulos |
| --- | --- |
| Uuden työvuoron lisääminen | Hyväksytty |
| Päällekkäisen työvuoron estäminen | Hyväksytty |
| Virheellisen työajan estäminen | Hyväksytty |
| Työntekijän poissaolon merkitseminen | Hyväksytty |
| Avoimien työvuorojen päivittyminen | Hyväksytty |
| Vapaiden sijaisten ehdottaminen | Hyväksytty |
| Sijaisen vahvistaminen | Hyväksytty |
| Tilanne, jossa vapaita sijaisia ei ole | Hyväksytty |
| Poissaolon poistaminen | Hyväksytty |
| Tietojen säilyminen selaimen päivityksessä | Hyväksytty |
| Demotietojen palauttaminen | Hyväksytty |

Testauksen tavoitteena oli varmistaa, että
sovelluksen keskeiset työnkulut toimivat
ja virheelliset työvuorot estetään.

Testaus toteutettiin manuaalisesti.
Projekti ei sisällä automatisoituja testejä.


## Toteutuksen rajaukset ja keskeneräiset asiat

Minidemon toteutuksessa keskityttiin päivittäiseen
työvuorojen hallintaan ja äkillisten poissaolojen
käsittelyyn.

Toteutuksen keskeiset rajaukset:

- Sovellus käsittelee yhden päivän työvuoroja.
- Poissaolo koskee koko päivää.
- Työvuoroja ei voi muokata tai poistaa yksitellen.
- Sovellus ei sisällä käyttäjähallintaa.
- Tiedot tallennetaan paikallisesti selaimeen.
- Tietoja ei synkronoida eri käyttäjien välillä.
- Siirtymäaikoja ja osaamisvaatimuksia ei huomioida.
- Työaikalainsäädännön rajoituksia ei tarkisteta.
- Poissaolon poistaminen ei automaattisesti palauta
  työvuoroja alkuperäiselle työntekijälle.

Rajaukset ovat tietoisia valintoja, joiden avulla
toteutus on pidetty minidemon laajuuteen sopivana.

Sovellus on tarkoitettu ratkaisun havainnollistamiseen,
ei sellaisenaan tuotantokäyttöön.


## Jatkokehitysideoita

- Viikko- ja kuukausikalenteri
- Työvuorojen muokkaaminen ja poistaminen
- Työntekijöiden osaamisprofiilit
- Siirtymäaikojen huomioiminen
- Automaattiset sijaisehdotukset
- Ilmoitukset työntekijöille
- Tietokanta ja käyttäjähallinta

## Tietosuoja

Sovellus on itsenäinen demoympäristö.

Kaikki esimerkkitiedot ovat kuvitteellisia.
Sovellus ei käsittele oikeita henkilötietoja
tai luottamuksellista aineistoa.

Sovelluksella ei ole yhteyksiä oikeisiin
yritysjärjestelmiin.

## Ajankäyttö

Projektin toteutukseen käytetty aika: 3h

## Tekijä

Teemu Anttila
