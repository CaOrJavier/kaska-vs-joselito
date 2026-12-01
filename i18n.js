'use strict';
/* Idiomas del juego: español (base), català y English.
   Las claves son los textos en español; si una clave no existe se muestra tal cual.
   Para añadir un idioma: agrégalo a LANGS y añade una columna a cada fila de ROWS. */
window.I18N = (() => {
  const LANGS = [
    { code: 'es', label: 'ES', name: 'Español', locale: 'es-ES' },
    { code: 'ca', label: 'CA', name: 'Català', locale: 'ca-ES' },
    { code: 'en', label: 'EN', name: 'English', locale: 'en-GB' },
  ];
  const KEY = 'kvj_lang';

  function detect() {
    let saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) { saved = null; }
    if (saved && LANGS.some((l) => l.code === saved)) return saved;
    const prefs = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'es']);
    for (const p of prefs) {
      const c = String(p).slice(0, 2).toLowerCase();
      if (LANGS.some((l) => l.code === c)) return c;
    }
    return 'en';
  }

  const lang = detect();
  const idx = LANGS.findIndex((l) => l.code === lang); // 0 = español (la clave misma)

  // [español, català, English]
  const ROWS = [
    /* ---- página y menú ---- */
    ['Kaska vs Joselito · Juegos de Halloween', 'Kaska vs Joselito · Jocs de Halloween', 'Kaska vs Joselito · Halloween Games'],
    ['Kaska contra Joselito: derrota a Joselito nivel a nivel lanzándole huesos, o aplástalo en las calabazas. Mejoras, disfraces, misiones y récords.',
      'Kaska contra Joselito: derrota en Joselito nivell a nivell llançant-li ossos, o esclafa\'l a les carabasses. Millores, disfresses, missions i rècords.',
      'Kaska vs Joselito: beat Joselito level by level by throwing bones, or smash him in the pumpkins. Upgrades, costumes, missions and high scores.'],
    ['Kaska vs Joselito 🎃 Juegos de Halloween', 'Kaska vs Joselito 🎃 Jocs de Halloween', 'Kaska vs Joselito 🎃 Halloween Games'],
    ['Lanza huesos, esquiva arañas y derrota a Joselito. ¿Hasta qué nivel llegas?', 'Llança ossos, esquiva aranyes i derrota en Joselito. Fins a quin nivell arribes?', 'Throw bones, dodge spiders and beat Joselito. How far can you get?'],
    ['Saltar ⏭', 'Saltar ⏭', 'Skip ⏭'],
    ['Pausa', 'Pausa', 'Pause'],
    ['Lanzar hueso', 'Llançar os', 'Throw bone'],
    ['Súper ladrido', 'Super lladruc', 'Super bark'],
    ['Monedas', 'Monedes', 'Coins'],
    ['Música', 'Música', 'Music'],
    ['Sonido', 'So', 'Sound'],
    ['Idioma', 'Idioma', 'Language'],
    ['¡GUAU!', 'GUAU!', 'WOOF!'],
    ['contra', 'contra', 'vs'],
    ['🎃 Especial Halloween 🎃', '🎃 Especial Halloween 🎃', '🎃 Halloween Special 🎃'],
    ['Kaska disfrazado de Jack Skellington', 'Kaska disfressat de Jack Skellington', 'Kaska dressed as Jack Skellington'],
    ['Joselito disfrazado de araña', 'Joselito disfressat d\'aranya', 'Joselito dressed as a spider'],
    ['el bueno', 'el bo', 'the good one'],
    ['el malo', 'el dolent', 'the bad one'],
    ['🦴 Kaska contraataca', '🦴 Kaska contraataca', '🦴 Kaska Strikes Back'],
    ['Lanza huesos y derrota a Joselito', 'Llança ossos i derrota en Joselito', 'Throw bones and beat Joselito'],
    ['🔨 Aplasta a Joselito', '🔨 Esclafa en Joselito', '🔨 Smash Joselito'],
    ['Tócalo rápido · ¡no toques a Kaska!', 'Toca\'l ràpid · no toquis en Kaska!', 'Tap him fast · don\'t tap Kaska!'],
    ['🛒 Tienda', '🛒 Botiga', '🛒 Shop'],
    ['🎯 Misiones', '🎯 Missions', '🎯 Missions'],
    ['🏆 Ranking', '🏆 Rànquing', '🏆 Ranking'],
    ['❓ Cómo jugar', '❓ Com jugar', '❓ How to play'],
    ['🎬 Ver la historia', '🎬 Veure la història', '🎬 Watch the story'],

    /* ---- cómo jugar ---- */
    ['Cómo jugar', 'Com jugar', 'How to play'],
    ['🦴 Contraataca', '🦴 Contraataca', '🦴 Strike Back'],
    ['🔨 Aplasta', '🔨 Esclafa', '🔨 Smash'],
    ['Joselito ha robado los caramelos de Halloween. <b>¡Derrótalo!</b> Cada nivel vuelve más fuerte y con ataques nuevos.',
      'En Joselito ha robat els caramels de Halloween. <b>Derrota\'l!</b> Cada nivell torna més fort i amb atacs nous.',
      'Joselito has stolen the Halloween candy. <b>Defeat him!</b> Each level he comes back stronger, with new attacks.'],
    ['Arrastra el dedo', 'Arrossega el dit', 'Drag your finger'],
    ['Mueve a Kaska', 'Mou en Kaska', 'Moves Kaska'],
    ['Botón del hueso (abajo a la izquierda)', 'Botó de l\'os (a baix a l\'esquerra)', 'Bone button (bottom left)'],
    ['Lanza un hueso hacia arriba. Si lo mantienes, dispara seguido. También vale tocar la pantalla.',
      'Llança un os cap amunt. Si el mantens premut, dispara seguit. També val tocar la pantalla.',
      'Throws a bone upwards. Hold it to keep firing. Tapping the screen works too.'],
    ['Desliza rápido', 'Llisca ràpid', 'Swipe fast'],
    ['Dash: esquivas todo durante un momento', 'Dash: esquives tot durant un moment', 'Dash: dodge everything for a moment'],
    ['Botón GUAU', 'Botó GUAU', 'WOOF button'],
    ['Súper ladrido: borra los ataques y aturde a Joselito', 'Super lladruc: esborra els atacs i atordeix en Joselito', 'Super bark: clears all attacks and stuns Joselito'],
    ['Caramelo', 'Caramel', 'Candy'],
    ['+1 hueso y +10 puntos', '+1 os i +10 punts', '+1 bone and +10 points'],
    ['Caramelo dorado', 'Caramel daurat', 'Golden candy'],
    ['+3 huesos y +50 puntos', '+3 ossos i +50 punts', '+3 bones and +50 points'],
    ['Araña', 'Aranya', 'Spider'],
    ['Te quita una vida. ¡Dispárale!', 'Et treu una vida. Dispara-li!', 'Costs you a life. Shoot it!'],
    ['Telaraña', 'Teranyina', 'Web'],
    ['Te deja pegado y vas lento', 'Et deixa enganxat i vas lent', 'Sticks you in place and slows you down'],
    ['Caramelo bomba', 'Caramel bomba', 'Bomb candy'],
    ['¡No lo cojas! Mejor dispárale', 'No l\'agafis! Millor dispara-li', 'Don\'t grab it! Shoot it instead'],
    ['Calabaza', 'Carabassa', 'Pumpkin'],
    ['Escudo y puntos x2', 'Escut i punts x2', 'Shield and double points'],
    ['Hueso con corazón', 'Os amb cor', 'Heart bone'],
    ['+1 vida', '+1 vida', '+1 life'],
    ['🍬 Cada vez que le das a Joselito se le caen caramelos: así consigues más huesos.',
      '🍬 Cada vegada que toques en Joselito li cauen caramels: així aconsegueixes més ossos.',
      '🍬 Every time you hit Joselito he drops candy: that\'s how you get more bones.'],
    ['💰 Ganas monedas en cada partida y con las misiones. Gástalas en la <b>Tienda</b>.',
      '💰 Guanyes monedes a cada partida i amb les missions. Gasta-les a la <b>Botiga</b>.',
      '💰 You earn coins in every game and with missions. Spend them in the <b>Shop</b>.'],
    ['En ordenador: ratón para moverte, clic para lanzar, Shift para el dash y B para el ladrido.',
      'A l\'ordinador: ratolí per moure\'t, clic per llançar, Shift per al dash i B per al lladruc.',
      'On a computer: mouse to move, click to throw, Shift to dash and B to bark.'],
    ['Joselito se esconde en las calabazas de Halloween. <b>Tócalo rápido</b> para aplastarlo antes de que se vuelva a meter.',
      'En Joselito s\'amaga a les carabasses de Halloween. <b>Toca\'l ràpid</b> per esclafar-lo abans que es torni a amagar.',
      'Joselito hides in the Halloween pumpkins. <b>Tap him fast</b> to smash him before he ducks back in.'],
    ['Joselito', 'Joselito', 'Joselito'],
    ['+10 puntos', '+10 punts', '+10 points'],
    ['Joselito furioso', 'Joselito furiós', 'Angry Joselito'],
    ['+30 puntos, ¡pero es rapidísimo!', '+30 punts, però és ràpid com un llamp!', '+30 points, but he\'s super fast!'],
    ['¡NO lo toques! −30 puntos', 'NO el toquis! −30 punts', 'DON\'T tap him! −30 points'],
    ['+3 segundos de tiempo', '+3 segons de temps', '+3 seconds of time'],
    ['🔥 Cada 5 Joselitos seguidos sube el <b>COMBO</b> (hasta x5). Si se te escapa uno, vuelve a x1.',
      '🔥 Cada 5 Joselitos seguits puja el <b>COMBO</b> (fins a x5). Si se t\'escapa un, torna a x1.',
      '🔥 Every 5 Joselitos in a row raises the <b>COMBO</b> (up to x5). If one gets away, back to x1.'],
    ['Volver', 'Tornar', 'Back'],

    /* ---- tienda, misiones, ranking, pausa ---- */
    ['⚡ Mejoras', '⚡ Millores', '⚡ Upgrades'],
    ['🎭 Disfraces', '🎭 Disfresses', '🎭 Costumes'],
    ['Cúmplelas jugando y ganarás monedas. Cuando completas una, sale otra nueva.', 'Compleix-les jugant i guanyaràs monedes. Quan en completes una, en surt una de nova.', 'Complete them while playing to earn coins. When you finish one, a new one appears.'],
    ['Seguir', 'Continuar', 'Resume'],
    ['Salir al menú', 'Sortir al menú', 'Back to menu'],

    /* ---- final de la historia y fin de partida ---- */
    ['¡HAS SALVADO HALLOWEEN!', 'HAS SALVAT HALLOWEEN!', 'YOU SAVED HALLOWEEN!'],
    ['Has derrotado a Joselito, el Rey de las Arañas, y Kaska ha recuperado sus caramelos.', 'Has derrotat en Joselito, el Rei de les Aranyes, i en Kaska ha recuperat els seus caramels.', 'You defeated Joselito, King of the Spiders, and Kaska got his candy back.'],
    ['+500 💰 por terminar la historia', '+500 💰 per acabar la història', '+500 💰 for finishing the story'],
    ['⚔️ Seguir jugando', '⚔️ Seguir jugant', '⚔️ Keep playing'],
    ['Modo infinito: Joselito vuelve una y otra vez. ¡A por el récord!', 'Mode infinit: en Joselito torna una vegada i una altra. A per el rècord!', 'Endless mode: Joselito keeps coming back. Go for the record!'],
    ['🏁 Terminar partida', '🏁 Acabar la partida', '🏁 End game'],
    ['¡Joselito te ha pillado!', 'En Joselito t\'ha agafat!', 'Joselito got you!'],
    ['🏆 ¡NUEVO RÉCORD! 🏆', '🏆 NOU RÈCORD! 🏆', '🏆 NEW RECORD! 🏆'],
    ['👑 ¡HISTORIA COMPLETADA! 👑', '👑 HISTÒRIA COMPLETADA! 👑', '👑 STORY COMPLETE! 👑'],
    ['¡Entras en el ranking! Tu nombre:', 'Entres al rànquing! El teu nom:', 'You\'re on the ranking! Your name:'],
    ['Escribe tu nombre', 'Escriu el teu nom', 'Type your name'],
    ['Otra vez', 'Un altre cop', 'Play again'],
    ['Compartir', 'Compartir', 'Share'],
    ['Menú', 'Menú', 'Menu'],
    ['Anónimo', 'Anònim', 'Anonymous'],

    /* ---- palabras de combate ---- */
    ['¡GENIAL!', 'GENIAL!', 'GREAT!'],
    ['¡BRUTAL!', 'BRUTAL!', 'BRUTAL!'],
    ['¡TREMENDO!', 'TREMEND!', 'AWESOME!'],
    ['¡IMPARABLE!', 'IMPARABLE!', 'UNSTOPPABLE!'],
    ['¡COMBO x{m}!', 'COMBO x{m}!', 'COMBO x{m}!'],
    ['NIVEL {n}', 'NIVELL {n}', 'LEVEL {n}'],
    ['JOSELITO · NIVEL {n}', 'JOSELITO · NIVELL {n}', 'JOSELITO · LEVEL {n}'],
    ['JOSELITO FURIOSO · NIVEL {n}', 'JOSELITO FURIÓS · NIVELL {n}', 'ANGRY JOSELITO · LEVEL {n}'],
    ['REY JOSELITO · JEFE FINAL', 'REI JOSELITO · CAP FINAL', 'KING JOSELITO · FINAL BOSS'],
    ['RÉCORD {n}', 'RÈCORD {n}', 'BEST {n}'],
    ['¡NUEVO RÉCORD!', 'NOU RÈCORD!', 'NEW RECORD!'],

    /* ---- frases de Joselito y Kaska ---- */
    ['¡No me vas a ganar!', 'No em guanyaràs!', 'You\'ll never beat me!'],
    ['¡Grrrr!', 'Grrrr!', 'Grrrr!'],
    ['¡Kaska, eres lentísimo!', 'Kaska, ets lentíssim!', 'Kaska, you\'re so slow!'],
    ['¡Muajajaja!', 'Muahahaha!', 'Muahahaha!'],
    ['¡Truco o trato!', 'Truc o truc!', 'Trick or treat!'],
    ['¡Te voy a llenar de arañas!', 'Et ompliré d\'aranyes!', 'I\'ll fill you with spiders!'],
    ['¡Ocho patas, cero piedad!', 'Vuit potes, zero pietat!', 'Eight legs, zero mercy!'],
    ['¡Esos huesos no me hacen nada!', 'Aquests ossos no em fan res!', 'Those bones don\'t hurt me!'],
    ['¡Ay!', 'Ai!', 'Ouch!'],
    ['¡Auch!', 'Auch!', 'Ow!'],
    ['¡Mis caramelos!', 'Els meus caramels!', 'My candy!'],
    ['¡Grr!', 'Grr!', 'Grr!'],
    ['¡Eso duele!', 'Això fa mal!', 'That hurts!'],
    ['¡JA JA JA!', 'JA JA JA!', 'HA HA HA!'],
    ['¡Toma araña!', 'Pren aranya!', 'Take that, spider!'],
    ['¡Pillado!', 'Agafat!', 'Gotcha!'],
    ['¡Muajaja!', 'Muahaha!', 'Muahaha!'],
    ['¡Volveré!', 'Tornaré!', 'I\'ll be back!'],
    ['¡Esto no ha terminado!', 'Això no s\'ha acabat!', 'This isn\'t over!'],
    ['¡Mis caramelooos!', 'Els meus caramelooos!', 'My caaandy!'],
    ['¡Ñam ñam!', 'Nyam nyam!', 'Yum yum!'],
    ['¡Toma ya!', 'Toma ja!', 'Take that!'],
    ['¡Guau!', 'Guau!', 'Woof!'],
    ['¡A por más!', 'A per més!', 'Bring it on!'],
    ['¡Qué rico!', 'Què bo!', 'So tasty!'],
    ['¡Atrapado en la telaraña!', 'Atrapat a la teranyina!', 'Trapped in the web!'],
    ['¡Las arañas ganan esta vez!', 'Les aranyes guanyen aquest cop!', 'The spiders win this time!'],
    ['¡Ahora sí que vas a ver!', 'Ara sí que ho veuràs!', 'Now you\'re in for it!'],
    ['¡Esta vez va en serio!', 'Aquest cop va de debò!', 'This time I mean it!'],
    ['¡Allá voy!', 'Allà vaig!', 'Here I come!'],
    ['¡Lluvia de arañas!', 'Pluja d\'aranyes!', 'Spider rain!'],
    ['¡Caramelos... especiales!', 'Caramels... especials!', 'Special... candy!'],
    ['¡FURIA DEL REY!', 'FÚRIA DEL REI!', 'KING\'S FURY!'],
    ['¡JOSELITO SE ENFADA!', 'JOSELITO S\'ENFADA!', 'JOSELITO GETS ANGRY!'],
    ['Ahora ataca más rápido', 'Ara ataca més ràpid', 'Now he attacks faster'],
    ['¡¡GRRRRRR!!', 'GRRRRRR!!', 'GRRRRRR!!'],
    ['¡Sin huesos! Coge caramelos', 'Sense ossos! Agafa caramels', 'No bones! Grab some candy'],
    ['¡Pulsa GUAU para el súper ladrido!', 'Prem GUAU per al super lladruc!', 'Press WOOF for the super bark!'],
    ['¡¡GUAAAU!!', 'GUAAAU!!', 'WOOOOF!!'],
    ['¡ATURDIDO!', 'ATORDIT!', 'STUNNED!'],
    ['¡Nooo! ¡Mis caramelos!', 'Noooo! Els meus caramels!', 'Noooo! My candy!'],
    ['¡JOSELITO DERROTADO!', 'JOSELITO DERROTAT!', 'JOSELITO DEFEATED!'],
    ['+{n} · ¡sin recibir daño!', '+{n} · sense rebre mal!', '+{n} · no damage taken!'],
    ['+{n} puntos', '+{n} punts', '+{n} points'],
    ['+{n} huesos', '+{n} ossos', '+{n} bones'],
    ['¡¡Dorado!!', 'Daurat!!', 'Golden!!'],
    ['¡FUERA!', 'FORA!', 'BEGONE!'],
    ['¡Pegado!', 'Enganxat!', 'Stuck!'],
    ['¡MODO CALABAZA!', 'MODE CARABASSA!', 'PUMPKIN MODE!'],
    ['Escudo · puntos x2', 'Escut · punts x2', 'Shield · double points'],
    ['¡Soy invencible!', 'Sóc invencible!', 'I\'m invincible!'],
    ['+1 VIDA', '+1 VIDA', '+1 LIFE'],
    ['¡Un hueso! ¡Ñam!', 'Un os! Nyam!', 'A bone! Yum!'],
    ['¡El dorado es para mí!', 'El daurat és per a mi!', 'The golden one is mine!'],
    ['Combo perdido', 'Combo perdut', 'Combo lost'],
    ['¡ÚLTIMOS SEGUNDOS!', 'ÚLTIMS SEGONS!', 'FINAL SECONDS!'],
    ['¡CUIDADO!', 'COMPTE!', 'WATCH OUT!'],
    ['¡K.O.!', 'K.O.!', 'K.O.!'],
    ['¡TIEMPO!', 'TEMPS!', 'TIME!'],
    ['¡Se acabó el tiempo!', 'S\'ha acabat el temps!', 'Time\'s up!'],
    ['¡Joselito sobrevive... por ahora!', 'En Joselito sobreviu... per ara!', 'Joselito survives... for now!'],
    ['¡Tiempo!', 'Temps!', 'Time!'],
    ['¡Joselito ha quedado hecho puré!', 'En Joselito ha quedat fet puré!', 'Joselito has been squashed flat!'],
    ['¡Joselito está furioso!', 'En Joselito està furiós!', 'Joselito is furious!'],
    ['¡Has llegado al nivel {n}!', 'Has arribat al nivell {n}!', 'You reached level {n}!'],
    ['¡PAF!', 'PAF!', 'POW!'],
    ['¡ZAS!', 'ZAS!', 'WHAM!'],
    ['¡BONK!', 'BONK!', 'BONK!'],
    ['¡TOMA!', 'TOMA!', 'TAKE THAT!'],
    ['¡POW!', 'POW!', 'BAM!'],
    ['¡CATAPLÁN!', 'CATAPLAM!', 'KABOOM!'],
    ['¡Ja! ¡Lento!', 'Ja! Lent!', 'Ha! Too slow!'],
    ['¡No me pillas!', 'No m\'atrapes!', 'You can\'t catch me!'],
    ['¡Fallaste!', 'Has fallat!', 'You missed!'],
    ['¡Por aquí!', 'Per aquí!', 'Over here!'],
    ['¡Ay! ¡Que soy el bueno!', 'Ai! Que sóc el bo!', 'Ouch! I\'m the good one!'],
    ['¡Auuu!', 'Auuu!', 'Owww!'],
    ['¡Eh, que soy Kaska!', 'Ei, que sóc en Kaska!', 'Hey, I\'m Kaska!'],
    ['¡A mí no!', 'A mi no!', 'Not me!'],
    ['+3 s', '+3 s', '+3 s'],

    /* ---- pistas, escenas y créditos ---- */
    ['¡Pulsa el hueso de la izquierda!', 'Prem l\'os de l\'esquerra!', 'Tap the bone on the left!'],
    ['¡Coge caramelos para tener más huesos!', 'Agafa caramels per tenir més ossos!', 'Grab candy to get more bones!'],
    ['¡Desliza rápido para esquivar!', 'Llisca ràpid per esquivar!', 'Swipe fast to dodge!'],
    ['¡Joselito vuelve más fuerte!', 'En Joselito torna més fort!', 'Joselito comes back stronger!'],
    ['Nuevo ataque: telarañas pegajosas', 'Nou atac: teranyines enganxoses', 'New attack: sticky webs'],
    ['Nuevo ataque: lluvia de arañas', 'Nou atac: pluja d\'aranyes', 'New attack: spider rain'],
    ['Nuevo ataque: caramelos bomba', 'Nou atac: caramels bomba', 'New attack: bomb candy'],
    ['Nuevo ataque: ¡la embestida!', 'Nou atac: l\'envestida!', 'New attack: the charge!'],
    ['31 de octubre. Noche de Halloween...', '31 d\'octubre. Nit de Halloween...', 'October 31st. Halloween night...'],
    ['Kaska había reunido el mejor botín de caramelos del barrio.', 'En Kaska havia reunit el millor botí de caramels del barri.', 'Kaska had collected the best candy haul in the neighbourhood.'],
    ['Pero alguien le vigilaba desde las alturas...', 'Però algú el vigilava des de dalt...', 'But someone was watching from above...'],
    ['¡Guau guau!', 'Guau guau!', 'Woof woof!'],
    ['¡MUAJAJA! ¡Ahora son MÍOS!', 'MUAHAHA! Ara són MEUS!', 'MUAHAHA! Now they\'re MINE!'],
    ['¡GRRR! ¡Devuélvemelos!', 'GRRR! Torna-me\'ls!', 'GRRR! Give them back!'],
    ['¡KASKA', 'KASKA', 'KASKA'],
    ['CONTRAATACA!', 'CONTRAATACA!', 'STRIKES BACK!'],
    ['¿LISTO?', 'A PUNT?', 'READY?'],
    ['¿Listo?', 'A punt?', 'Ready?'],
    ['¡No toques a Kaska!', 'No toquis en Kaska!', 'Don\'t tap Kaska!'],
    ['¡A APLASTAR!', 'A ESCLAFAR!', 'SMASH TIME!'],
    ['¡A LUCHAR!', 'A LLUITAR!', 'FIGHT!'],
    ['¡Nadie había llegado tan lejos! ¡Prepárate!', 'Ningú no havia arribat tan lluny! Prepara\'t!', 'Nobody has ever got this far! Get ready!'],
    ['¡JEFE FINAL!', 'CAP FINAL!', 'FINAL BOSS!'],
    ['Joselito, Rey de las Arañas', 'Joselito, Rei de les Aranyes', 'Joselito, King of the Spiders'],
    ['Joselito, derrotado, devolvió el cubo de caramelos...', 'En Joselito, derrotat, va tornar el poal de caramels...', 'Joselito, defeated, returned the candy bucket...'],
    ['Perdón, Kaska... ¿me das uno?', 'Perdó, Kaska... em dónes un?', 'Sorry, Kaska... can I have one?'],
    ['Y Kaska, que es el bueno, decidió compartir.', 'I en Kaska, que és el bo, va decidir compartir.', 'And Kaska, being the good one, decided to share.'],
    ['¡Vale! ¡Para los dos!', 'Va! Per als dos!', 'Okay! For both of us!'],
    ['FIN', 'FI', 'THE END'],
    ['¡Has salvado Halloween!', 'Has salvat Halloween!', 'You saved Halloween!'],
    ['¡MUAJAJAJA!', 'MUAHAHAHA!', 'MUAHAHAHA!'],
    ['¡KASKA HA CAÍDO!', 'EN KASKA HA CAIGUT!', 'KASKA HAS FALLEN!'],
    ['KASKA VS JOSELITO', 'KASKA VS JOSELITO', 'KASKA VS JOSELITO'],
    ['Protagonista', 'Protagonista', 'Hero'],
    ['KASKA (el bueno)', 'KASKA (el bo)', 'KASKA (the good one)'],
    ['Villano (pero no tanto)', 'Dolent (però no tant)', 'Villain (but not that bad)'],
    ['JOSELITO (el malo)', 'JOSELITO (el dolent)', 'JOSELITO (the bad one)'],
    ['Vestuario', 'Vestuari', 'Costumes'],
    ['Jack Skellington y araña peluda', 'Jack Skellington i aranya peluda', 'Jack Skellington and a fuzzy spider'],
    ['¡Feliz Halloween! 🎃', 'Feliç Halloween! 🎃', 'Happy Halloween! 🎃'],
    ['Gracias por jugar', 'Gràcies per jugar', 'Thanks for playing'],

    /* ---- rangos ---- */
    ['Cachorro miedoso', 'Cadell poruc', 'Scaredy Pup'],
    ['Lanzahuesos novato', 'Llançaossos novell', 'Rookie Bone Thrower'],
    ['Cazador de caramelos', 'Caçador de caramels', 'Candy Hunter'],
    ['Azote de arañas', 'Fuet d\'aranyes', 'Spider Scourge'],
    ['Terror de Joselito', 'Terror d\'en Joselito', 'Terror of Joselito'],
    ['Rey de Halloween', 'Rei de Halloween', 'King of Halloween'],
    ['Leyenda canina', 'Llegenda canina', 'Canine Legend'],
    ['Aprendiz de aplastador', 'Aprenent d\'esclafador', 'Smasher Apprentice'],
    ['Martillo novato', 'Martell novell', 'Rookie Hammer'],
    ['Cazador de Joselitos', 'Caçador de Joselitos', 'Joselito Hunter'],
    ['Pesadilla de Joselito', 'Malson d\'en Joselito', 'Joselito\'s Nightmare'],
    ['Aplastador profesional', 'Esclafador professional', 'Pro Smasher'],
    ['Rey de las calabazas', 'Rei de les carabasses', 'King of the Pumpkins'],
    ['Leyenda del martillazo', 'Llegenda del martellada', 'Legend of the Hammer'],
    ['Kaska contraataca', 'Kaska contraataca', 'Kaska Strikes Back'],
    ['Aplasta a Joselito', 'Esclafa en Joselito', 'Smash Joselito'],

    /* ---- resultados, ranking, tienda, misiones ---- */
    ['aplastados', 'esclafats', 'smashed'],
    ['combo máx.', 'combo màx.', 'max combo'],
    ['puntería', 'punteria', 'accuracy'],
    ['nivel', 'nivell', 'level'],
    ['caramelos', 'caramels', 'candies'],
    [' · nivel {n}', ' · nivell {n}', ' · level {n}'],
    ['(tienes {n})', '(en tens {n})', '(you have {n})'],
    ['Aún no hay puntuaciones. ¡Estrena el ranking!', 'Encara no hi ha puntuacions. Estrena el rànquing!', 'No scores yet. Be the first on the ranking!'],
    ['Partidas jugadas en este móvil: {n}', 'Partides jugades en aquest mòbil: {n}', 'Games played on this phone: {n}'],
    ['✅ ¡Misión cumplida! {text} · +{reward} 💰', '✅ Missió complerta! {text} · +{reward} 💰', '✅ Mission complete! {text} · +{reward} 💰'],
    ['{v} · ¡al máximo!', '{v} · al màxim!', '{v} · maxed out!'],
    ['MÁX', 'MÀX', 'MAX'],
    ['Puesto ✓', 'Posat ✓', 'Worn ✓'],
    ['Ponérselo', 'Posar-s\'ho', 'Wear'],
    ['¡{name} mejorado!', '{name} millorat!', '{name} upgraded!'],
    ['¡Disfraz de {name} comprado!', 'Disfressa de {name} comprada!', '{name} costume bought!'],
    ['¡Copiado! Pégalo donde quieras', 'Copiat! Enganxa-ho on vulguis', 'Copied! Paste it anywhere'],
    ['No se pudo copiar el enlace', 'No s\'ha pogut copiar l\'enllaç', 'Couldn\'t copy the link'],
    ['🎃 He hecho {score} puntos en "Aplasta a Joselito" y soy {rank}. ¿Me superas?',
      '🎃 He fet {score} punts a "Esclafa en Joselito" i sóc {rank}. Em superes?',
      '🎃 I scored {score} points in "Smash Joselito" and I\'m {rank}. Can you beat me?'],
    ['🎃 He llegado al nivel {level} con {score} puntos en "Kaska contraataca" y soy {rank}. ¿Me superas?',
      '🎃 He arribat al nivell {level} amb {score} punts a "Kaska contraataca" i sóc {rank}. Em superes?',
      '🎃 I reached level {level} with {score} points in "Kaska Strikes Back" and I\'m {rank}. Can you beat me?'],

    /* ---- mejoras ---- */
    ['Vidas extra', 'Vides extra', 'Extra lives'],
    ['Empiezas con más vidas', 'Comences amb més vides', 'Start with more lives'],
    ['{v} vidas', '{v} vides', '{v} lives'],
    ['Huesos fuertes', 'Ossos forts', 'Strong bones'],
    ['Más daño a Joselito', 'Més mal a en Joselito', 'More damage to Joselito'],
    ['daño x{v}', 'mal x{v}', 'damage x{v}'],
    ['Mochila de huesos', 'Motxilla d\'ossos', 'Bone backpack'],
    ['Puedes llevar más huesos', 'Pots portar més ossos', 'Carry more bones'],
    ['{v} huesos', '{v} ossos', '{v} bones'],
    ['Imán de caramelos', 'Imant de caramels', 'Candy magnet'],
    ['Atrae los caramelos cercanos', 'Atrau els caramels propers', 'Pulls in nearby candy'],
    ['alcance {v}', 'abast {v}', 'range {v}'],
    ['sin imán', 'sense imant', 'no magnet'],
    ['Escudo calabaza', 'Escut carabassa', 'Pumpkin shield'],
    ['El escudo dura más', 'L\'escut dura més', 'The shield lasts longer'],
    ['{v} s', '{v} s', '{v} s'],
    ['Dash', 'Dash', 'Dash'],
    ['El dash se recarga antes', 'El dash es recarrega abans', 'Dash recharges faster'],
    ['recarga {v} s', 'recàrrega {v} s', 'recharge {v} s'],
    ['La barra de GUAU se llena antes', 'La barra de GUAU s\'omple abans', 'The WOOF bar fills faster'],
    ['carga x{v}', 'càrrega x{v}', 'charge x{v}'],
    ['Más tiempo', 'Més temps', 'More time'],
    ['Más segundos en Aplasta a Joselito', 'Més segons a Esclafa en Joselito', 'More seconds in Smash Joselito'],

    /* ---- disfraces ---- */
    ['Jack Skellington', 'Jack Skellington', 'Jack Skellington'],
    ['Bruja', 'Bruixa', 'Witch'],
    ['Vampiro', 'Vampir', 'Vampire'],
    ['Cabeza de calabaza', 'Cap de carabassa', 'Pumpkin Head'],

    /* ---- misiones ---- */
    ['Coge {n} caramelos', 'Agafa {n} caramels', 'Collect {n} candies'],
    ['Coge {n} caramelos dorados', 'Agafa {n} caramels daurats', 'Collect {n} golden candies'],
    ['Derrota a Joselito', 'Derrota en Joselito', 'Defeat Joselito'],
    ['Derrota a Joselito {n} veces', 'Derrota en Joselito {n} vegades', 'Defeat Joselito {n} times'],
    ['Destruye {n} arañas con huesos', 'Destrueix {n} aranyes amb ossos', 'Destroy {n} spiders with bones'],
    ['Usa el súper ladrido {n} veces', 'Fes servir el super lladruc {n} vegades', 'Use the super bark {n} times'],
    ['Aplasta {n} Joselitos', 'Esclafa {n} Joselitos', 'Smash {n} Joselitos'],
    ['Llega al nivel {n} en una partida', 'Arriba al nivell {n} en una partida', 'Reach level {n} in a single game'],
    ['Haz un combo de {n}', 'Fes un combo de {n}', 'Get a combo of {n}'],
    ['Haz {n} puntos en Kaska contraataca', 'Fes {n} punts a Kaska contraataca', 'Score {n} points in Kaska Strikes Back'],
    ['Haz {n} puntos en Aplasta', 'Fes {n} punts a Esclafa', 'Score {n} points in Smash'],
  ];

  const DICT = new Map();
  for (const row of ROWS) DICT.set(row[0], row);

  function t(key, params) {
    const row = DICT.get(key);
    let s = row && row[idx] ? row[idx] : key;
    if (params) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));
    return s;
  }

  /* ---- traducción del HTML (textos, atributos y párrafos con <b>) ---- */
  function applyDOM() {
    document.documentElement.lang = lang;
    document.title = t(document.title);
    const setMeta = (sel, attr) => document.querySelectorAll(sel).forEach((m) => { m.setAttribute(attr, t(m.getAttribute(attr))); });
    setMeta('meta[name="description"]', 'content');
    setMeta('meta[property="og:title"]', 'content');
    setMeta('meta[property="og:description"]', 'content');
    if (idx === 0) return;
    // párrafos con negritas: la clave es el HTML interno
    document.querySelectorAll('[data-h]').forEach((el) => {
      const k = el.innerHTML.trim();
      const row = DICT.get(k);
      if (row && row[idx]) el.innerHTML = row[idx];
    });
    // el resto: nodos de texto sueltos
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const n of nodes) {
      if (n.parentElement && n.parentElement.closest('script,[data-h]')) continue;
      const raw = n.nodeValue, key = raw.trim();
      if (!key) continue;
      const row = DICT.get(key);
      if (row && row[idx]) n.nodeValue = raw.replace(key, row[idx]);
    }
    document.querySelectorAll('[alt],[aria-label],[placeholder]').forEach((el) => {
      for (const a of ['alt', 'aria-label', 'placeholder']) {
        if (el.hasAttribute(a)) { const row = DICT.get(el.getAttribute(a)); if (row && row[idx]) el.setAttribute(a, row[idx]); }
      }
    });
  }

  function setLang(code) {
    try { localStorage.setItem(KEY, code); } catch (e) { /* sin guardado */ }
    location.reload();
  }
  function nextLang() { setLang(LANGS[(idx + 1) % LANGS.length].code); }

  applyDOM();
  const btn = document.getElementById('btnLang');
  if (btn) {
    btn.textContent = LANGS[idx].label;
    btn.title = LANGS[idx].name;
    btn.addEventListener('click', nextLang);
  }

  return { t, has: (k) => DICT.has(k), lang, locale: LANGS[idx].locale, LANGS, setLang, nextLang };
})();
