import { PracticalTip } from '../types/phrase';

export const PRACTICAL_TIPS: PracticalTip[] = [
  // ============================================================================
  // RESTAURACE & KAVÁRNA (6 tipů)
  // ============================================================================
  {
    id: 'tip-rest-01',
    category: 'restaurace',
    tag: 'zvyky',
    title: 'Coperto a spropitné',
    summary:
      'Poplatek „coperto“ za prostření a pečivo (obvykle 1,50–4 € za osobu) je v Itálii naprostý standard uvedený v lístku a nejde o podvod. Na rozdíl od Česka se proto v Itálii nevyžaduje klasických 10 % spropitného – pokud jsi byl velmi spokojený, stačí zaokrouhlit nebo nechat 1–2 € v hotovosti na stole.',
    highlight: 'Coperto je v pořádku – 10 % spropitné jako v ČR dávat nemusíš.',
  },
  {
    id: 'tip-rest-02',
    category: 'restaurace',
    tag: 'usetris',
    title: 'Káva u baru vs. u stolu (Al banco vs. Al tavolo)',
    summary:
      'Espresso vypité na stojáka u baru („al banco“) stojí po celé Itálii kolem 1,20–1,50 €. To samé espresso u stolu s obsluhou („al tavolo“) může v turistických místech stát klidně 3–5 €. V mnoha barech a na dálničních Autogrillech se nejdřív platí u pokladny (la cassa) a teprve s účtenkou (scontrino) jdeš k baristovi.',
    highlight: 'U baru za 1,30 €, u stolu i za 4 € – nejdřív zaplať u kasy, pak s účtenkou pro kávu.',
  },
  {
    id: 'tip-rest-03',
    category: 'restaurace',
    tag: 'zvyky',
    title: 'Siesta a otevírací doby restaurací',
    summary:
      'Klasické restaurace mají otevřeno na oběd zhruba od 12:00 do 14:30 a pak kuchyni zavírají až do večeře (kolem 19:00–19:30). Mezi tím teplé jídlo v běžné restauraci neseženeš – v odpolední nouzi hledej „Trattoria“, „Tavola calda“, „Pizzeria al taglio“ (pizza na váhu) nebo pekárny (forno / panificio).',
    highlight: 'Mezi 14:30 a 19:00 bývají kuchyně zavřené – záchranou je Pizzeria al taglio nebo pekárna.',
  },
  {
    id: 'tip-rest-04',
    category: 'restaurace',
    tag: 'zvyky',
    title: 'Struktura jídelního lístku (Primi, Secondi, Contorni)',
    summary:
      'Italské menu je rozdělené na „Primi piatti“ (těstoviny, rizota, polévky) a „Secondi piatti“ (maso nebo ryba). Pozor – maso a ryby se podávají téměř vždy samotné bez přílohy! Přílohu (brambory, salát, grilovanou zeleninu) je nutné objednat zvlášť v sekci „Contorni“. Nemusíš si ale dávat všechny chody.',
    highlight: 'Secondi = maso/ryba bez přílohy. Přílohu objednej zvlášť ze sekce Contorni.',
  },
  {
    id: 'tip-rest-05',
    category: 'restaurace',
    tag: 'zvyky',
    title: 'Cappuccino po obědě & kohoutková voda',
    summary:
      'Italové pijí mléčné kávy (cappuccino, latte macchiato) výhradně dopoledne ke snídani, po jídle si dávají čisté espresso – odpoledne ti cappuccino samozřejmě udělají, jen občas vzbudíš pobavený úsměv. Voda z kohoutku se v restauracích běžně nerozlévá, objednává se balená (naturale = neperlivá, frizzante = perlivá).',
    highlight: 'Dopoledne cappuccino, po obědě espresso. Voda se objednává balená (naturale / frizzante).',
  },
  {
    id: 'tip-rest-06',
    category: 'restaurace',
    tag: 'pozor',
    title: 'Účtenka (Scontrino) a kontroly u dveří',
    summary:
      'Vždy si po zaplacení vezmi účtenku (scontrino fiscale) a nevyhazuj ji hned u pokladny ani u dveří. Italská finanční policie (Guardia di Finanza) občas kontroluje zákazníky vycházející z kaváren, restaurací i obchodů a pokutovat může i kupujícího, který účtenku nemá.',
    highlight: 'Účtenku (scontrino) si vždy vezmi a schovej ji aspoň na pár desítek metrů od podniku.',
  },

  // ============================================================================
  // HORY, LYŽOVÁNÍ & UBYTOVÁNÍ (5 tipů)
  // ============================================================================
  {
    id: 'tip-hory-01',
    category: 'hory',
    tag: 'pozor',
    title: 'Povinné pojištění odpovědnosti na sjezdovce (RC)',
    summary:
      'Od roku 2022 musí mít každý lyžař v Itálii ze zákona sjednané pojištění odpovědnosti za škodu třetím osobám (tzv. „RC – Responsabilità Civile“). Bez platného pojištění hrozí pokuta 100–150 € a okamžité zabavení skipasu. Potvrzení od české pojišťovny (klidně v angličtině v mobilu) měj vždy u sebe.',
    highlight: 'Na italské sjezdovky je pojištění odpovědnosti povinné ze zákona – měj doklad v mobilu.',
  },
  {
    id: 'tip-hory-02',
    category: 'hory',
    tag: 'pozor',
    title: 'Alkohol a helma na sjezdovce',
    summary:
      'Na rozdíl od dřívější praxe platí na italských sjezdovkách přísný limit alkoholu 0,5 ‰ (stejně jako za volantem) a nulová tolerance pro nezletilé. Horská policie (Carabinieri / Polizia) na lyžích běžně kontroluje a dává dýchnout, pokuty jsou v řádu stovek eur. Helma je povinná pro všechny do 18 let.',
    highlight: 'Bombardino s mírou: na sjezdovce platí limit 0,5 ‰ a policie na lyžích kontroluje.',
  },
  {
    id: 'tip-hory-03',
    category: 'hory',
    tag: 'pozor',
    title: 'Poslední lanovka v propojených areálech (např. Sella Ronda)',
    summary:
      'Italské areály v Dolomitech propojují desítky kilometrů přes vysokohorská sedla a poslední lanovky končí už kolem 16:00–16:30. Pokud uvízneš v sousedním údolí po zavíračce, skibusy už nemusí jet a taxi přes průsmyk tě snadno vyjde na 100–200 €.',
    highlight: 'Hlídej čas poslední lanovky (často už 16:00) – zmeškání znamená velmi drahé taxi.',
  },
  {
    id: 'tip-hory-04',
    category: 'hory',
    tag: 'zvyky',
    title: 'Registrace dokladů a pobytová taxa (Tassa di soggiorno)',
    summary:
      'Všichni ubytovatelé v Itálii mají zákonnou povinnost do 24 hodin nahlásit policii údaje ze všech občanských průkazů či pasů hostů, takže se nelekni jejich focení nebo skenování. Místní pobytová taxa (cca 1,50–4 € za osobu a noc) většinou není v ceně Bookingu a platí se na místě, často v hotovosti.',
    highlight: 'Focení občanky na check-inu je povinnost ze zákona; na pobytovou taxu měj raději hotovost.',
  },
  {
    id: 'tip-hory-05',
    category: 'hory',
    tag: 'usetris',
    title: 'Horské chaty (Rifugio) – skvělé jídlo za normální ceny',
    summary:
      'Oproti Česku nebo Rakousku bývá jídlo i káva na italských horských chatách (rifugio) překvapivě kvalitní a za férové ceny – espresso seženeš za 1,50–2 € a poctivé těstoviny či polentu za 12–16 €. Na menších vysokohorských chatách ale občas vypadává signál terminálů, proto se hodí mít u sebe i pár bankovek.',
    highlight: 'V rifugiu dostaneš skvělou kuchyni i levné espresso, ale měj u sebe i hotovost pro případ výpadku terminálu.',
  },

  // ============================================================================
  // CESTA AUTEM PO ITÁLII (6 tipů)
  // ============================================================================
  {
    id: 'tip-auto-01',
    category: 'auto',
    tag: 'pozor',
    title: 'ZTL – Zóna s omezeným vjezdem (kamery v centrech)',
    summary:
      'Historická centra téměř všech italských měst chrání zóny „ZTL – Zona a Traffico Limitato“ s automatickými kamerami. Pokud do nich vjedeš bez povolení, přijde ti za každý průjezd pokuta 80–120 € až do Česka. Máš-li v zóně hotel, stačí mu hned po příjezdu nahlásit SPZ (la targa) a on tě z pokuty vyváže.',
    highlight: 'Značka ZTL = nevjížděj! Pokud tam máš hotel, nech si okamžitě zaregistrovat SPZ.',
  },
  {
    id: 'tip-auto-02',
    category: 'auto',
    tag: 'pozor',
    title: 'Mýtné brány a žlutý pruh Telepass',
    summary:
      'Itálie nemá dálniční známku – při vjezdu na dálnici (zelené cedule) si z automatu vezmeš lístek a při výjezdu zaplatíš podle ujetých kilometrů. Nikdy nevjížděj do žlutých pruhů „Telepass“ (jen pro elektronické krabičky)! Pro platbu kartou vybírej modrý pruh „Carte“, pro hotovost bílý pruh se symbolem bankovek.',
    highlight: 'Žlutý Telepass = NIKDY! Modrý pruh = karta, Bílý pruh = hotovost i karta. Na bráně nikdy necouvej!',
  },
  {
    id: 'tip-auto-03',
    category: 'auto',
    tag: 'usetris',
    title: 'Tankování: Self vs. Servito',
    summary:
      'Na italských benzínkách jsou stojany rozdělené na „Self“ (samoobsluha) a „Servito“ (natankuje ti obsluha). Rozdíl v ceně bývá obrovský – u stojanu Servito běžně přeplatíš 0,20 až 0,35 € na jediném litru! V noci a o polední pauze u Self nejdřív zaplatíš v automatu, zvolíš číslo stojanu a až potom tankuješ.',
    highlight: 'Vždy hledej stojan „Self“ – u „Servito“ přeplatíš na plné nádrži klidně 300–500 Kč.',
  },
  {
    id: 'tip-auto-04',
    category: 'auto',
    tag: 'pozor',
    title: 'Barvy parkovacích čar a úklid ulic',
    summary:
      'Itálie má jasný barevný kód parkovacích míst. Kromě barvy čar vždy zkontroluj i malé dodatkové tabulky s čištěním ulic („pulizia strade“) – pokud v den úklidu neodjedeš, auto nekompromisně odtáhnou. U bílých zón s časovým limitem nezapomeň dát za okno parkovací kotouč (disco orario).',
    highlight: 'Bílá = zdarma (často s kotoučem), Modrá = placené, Žlutá = rezidenti / ZTP (nikdy nestát!).',
  },
  {
    id: 'tip-auto-05',
    category: 'auto',
    tag: 'pozor',
    title: 'Zimní výbava a reflexní vesty pro celou posádku',
    summary:
      'Od 15. listopadu do 15. dubna platí v severní Itálii a horských oblastech povinnost mít zimní pneumatiky (nebo sněhové řetězy v kufru). Velký rozdíl oproti Česku: při poruše nebo nehodě mimo obec musí mít reflexní vestu oblečenou každý, kdo z auta vystoupí – nestačí jen jedna vesta pro řidiče.',
    highlight: 'V zimě řetězy nebo zimní pneu (15. 11. – 15. 4.) a reflexní vestu pro každého pasažéra.',
  },
  {
    id: 'tip-auto-06',
    category: 'auto',
    tag: 'zvyky',
    title: 'Dálniční Autogrill – platba napřed',
    summary:
      'Italské dálniční odpočívadlo „Autogrill“ je zážitek s výbornou kávou a čerstvými sendviči (panini). Systém je ale opačný než v ČR: nejdřív jdeš k pokladně, objednáš si a zaplatíš, dostaneš účtenku a teprve s ní jdeš k pultu, kde ti baristé kávu nebo jídlo připraví. Vyplatí se ranní menu (káva + croissant + džus).',
    highlight: 'Na Autogrillu nejdřív zaplať u pokladny, pak s účtenkou k baru pro kávu či panini.',
  },
];
