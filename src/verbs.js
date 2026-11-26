'use strict';
// Verb Gym data. Regular forms are generated; irregular ones are listed.
// Persons: yo, tú, él/ella/usted, nosotros, ellos/ellas/ustedes (vosotros is left out — it's only used in Spain).
(() => {
  const PERSONS = ['yo', 'tú', 'él / ella / usted', 'nosotros', 'ellos / ustedes'];
  const TENSES = {
    present: 'present', preterite: 'past (preterite)', imperfect: 'used to (imperfect)', future: 'future', conditional: 'would (conditional)',
  };
  const END = {
    present: { ar: ['o', 'as', 'a', 'amos', 'an'], er: ['o', 'es', 'e', 'emos', 'en'], ir: ['o', 'es', 'e', 'imos', 'en'] },
    preterite: { ar: ['é', 'aste', 'ó', 'amos', 'aron'], er: ['í', 'iste', 'ió', 'imos', 'ieron'], ir: ['í', 'iste', 'ió', 'imos', 'ieron'] },
    imperfect: { ar: ['aba', 'abas', 'aba', 'ábamos', 'aban'], er: ['ía', 'ías', 'ía', 'íamos', 'ían'], ir: ['ía', 'ías', 'ía', 'íamos', 'ían'] },
  };
  const FUT = ['é', 'ás', 'á', 'emos', 'án'];
  const COND = ['ía', 'ías', 'ía', 'íamos', 'ían'];
  const w = (s) => s.split(' ');

  // [infinitive, English, irregular overrides]
  const LIST = [
    ['hablar', 'to speak'], ['trabajar', 'to work'], ['estudiar', 'to study'], ['caminar', 'to walk'], ['comprar', 'to buy'],
    ['cocinar', 'to cook'], ['bailar', 'to dance'], ['escuchar', 'to listen'], ['necesitar', 'to need'], ['tomar', 'to take / drink'],
    ['comer', 'to eat'], ['beber', 'to drink'], ['aprender', 'to learn'], ['correr', 'to run'], ['vender', 'to sell'],
    ['vivir', 'to live'], ['escribir', 'to write'], ['abrir', 'to open'], ['recibir', 'to receive'], ['compartir', 'to share'],
    ['ser', 'to be (what)', { present: w('soy eres es somos son'), preterite: w('fui fuiste fue fuimos fueron'), imperfect: w('era eras era éramos eran') }],
    ['estar', 'to be (how/where)', { present: w('estoy estás está estamos están'), preterite: w('estuve estuviste estuvo estuvimos estuvieron') }],
    ['ir', 'to go', { present: w('voy vas va vamos van'), preterite: w('fui fuiste fue fuimos fueron'), imperfect: w('iba ibas iba íbamos iban') }],
    ['tener', 'to have', { present: w('tengo tienes tiene tenemos tienen'), preterite: w('tuve tuviste tuvo tuvimos tuvieron'), stem: 'tendr' }],
    ['hacer', 'to do / make', { present: w('hago haces hace hacemos hacen'), preterite: w('hice hiciste hizo hicimos hicieron'), stem: 'har' }],
    ['poder', 'to be able to', { present: w('puedo puedes puede podemos pueden'), preterite: w('pude pudiste pudo pudimos pudieron'), stem: 'podr' }],
    ['querer', 'to want', { present: w('quiero quieres quiere queremos quieren'), preterite: w('quise quisiste quiso quisimos quisieron'), stem: 'querr' }],
    ['decir', 'to say', { present: w('digo dices dice decimos dicen'), preterite: w('dije dijiste dijo dijimos dijeron'), stem: 'dir' }],
    ['venir', 'to come', { present: w('vengo vienes viene venimos vienen'), preterite: w('vine viniste vino vinimos vinieron'), stem: 'vendr' }],
    ['saber', 'to know (facts)', { present: w('sé sabes sabe sabemos saben'), preterite: w('supe supiste supo supimos supieron'), stem: 'sabr' }],
    ['poner', 'to put', { present: w('pongo pones pone ponemos ponen'), preterite: w('puse pusiste puso pusimos pusieron'), stem: 'pondr' }],
    ['salir', 'to leave / go out', { present: w('salgo sales sale salimos salen'), stem: 'saldr' }],
    ['dormir', 'to sleep', { present: w('duermo duermes duerme dormimos duermen'), preterite: w('dormí dormiste durmió dormimos durmieron') }],
    ['pedir', 'to ask for', { present: w('pido pides pide pedimos piden'), preterite: w('pedí pediste pidió pedimos pidieron') }],
    ['jugar', 'to play (games)', { present: w('juego juegas juega jugamos juegan'), preterite: w('jugué jugaste jugó jugamos jugaron') }],
    ['leer', 'to read', { preterite: w('leí leíste leyó leímos leyeron') }],
    ['ver', 'to see', { present: w('veo ves ve vemos ven'), preterite: w('vi viste vio vimos vieron'), imperfect: w('veía veías veía veíamos veían') }],
    ['dar', 'to give', { present: w('doy das da damos dan'), preterite: w('di diste dio dimos dieron') }],
    ['llegar', 'to arrive', { preterite: w('llegué llegaste llegó llegamos llegaron') }],
    ['empezar', 'to begin', { present: w('empiezo empiezas empieza empezamos empiezan'), preterite: w('empecé empezaste empezó empezamos empezaron') }],
    ['pensar', 'to think', { present: w('pienso piensas piensa pensamos piensan') }],
    ['volver', 'to return', { present: w('vuelvo vuelves vuelve volvemos vuelven') }],
  ];

  function conjugate(inf, irr = {}) {
    const type = inf.slice(-2); const root = inf.slice(0, -2);
    const out = {};
    for (const t of ['present', 'preterite', 'imperfect']) out[t] = irr[t] || END[t][type].map((e) => root + e);
    const stem = irr.stem || inf;
    out.future = FUT.map((e) => stem + e);
    out.conditional = COND.map((e) => stem + e);
    return out;
  }

  window.VAMOS_VERBS = {
    PERSONS, TENSES,
    verbs: LIST.map(([inf, en, irr]) => ({ inf, en, irregular: !!irr, forms: conjugate(inf, irr) })),
  };
})();
