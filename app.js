// Fecha de novios: 10 de diciembre de 2026, 11:22 PM (hora local)
const RELATIONSHIP_START = new Date(2026, 11, 10, 23, 22, 0);
const counterEl = document.getElementById("togetherCounter");

function updateRelationshipCounter() {
  const diffMs = Math.max(0, Date.now() - RELATIONSHIP_START.getTime());
  const totalHours = Math.floor(diffMs / 3600000);
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;
  counterEl.textContent = `${days}d ${hours}h juntos`;
}
updateRelationshipCounter();
setInterval(updateRelationshipCounter, 60000);

const ensureLove = (arr) =>
  arr.map((txt) => {
    const clean = txt.trim();
    return /te amo/i.test(clean) ? clean : `${clean.replace(/[.!?…]+$/, "")}. Te amo.`;
  });

const skyNotes = [
  "Hay silencios contigo que me ordenan más la cabeza que mil conversaciones.",
  "Me gusta la versión de mí que aparece cuando intentas hacerme reír sin querer.",
  "Si el día pesa, guarda esta página como un recordatorio de que no estás sola.",
  "No prometo un guion perfecto, sí estar presente cuando toque sumar.",
  "Gracias por ser mi coincidencia favorita, Alexita."
];

const PHRASES = {
  feliz: ensureLove([
    "Aunque estemos lejos, me encanta leerte así de feliz.",
    "Tu felicidad se siente hasta en tus mensajes y me alegra el día.",
    "No hay nada más lindo que saber que estás teniendo un gran momento.",
    "Te mereces todo lo bueno que te está pasando hoy.",
    "Qué suerte tengo de compartir tu alegría aunque haya kilómetros en medio.",
    "Me haces tan feliz con solo escribirme así de contenta.",
    "Ojalá pudiera estar allá para abrazarte y celebrar contigo.",
    "Amo la energía tan bonita que transmites cuando estás bien.",
    "Disfruta este momento al máximo, mi amor, te lo ganaste.",
    "Me encanta guardar este recuerdo de ti así de contenta.",
    "Eres pura luz, incluso desde tan lejos.",
    "Tu buena energía me llega hasta aquí.",
    "Gracias por hacerme parte de tus días felices a pesar de la distancia.",
    "Qué orgulloso estoy de ti y de todo lo que logras allá.",
    "Me muero por verte para festejar esto en persona.",
    "Me encanta saber que estás disfrutando tu día.",
    "Tu alegría hace que la distancia se sienta más corta.",
    "Hoy te siento todavía más cerca de lo normal.",
    "Amo leerte hablar con tanta emoción.",
    "Cuéntame cada detalle por mensaje, no te guardes nada.",
    "Qué bonito es saberte tan tranquila y contenta.",
    "Todo te sale increíble cuando estás así de feliz.",
    "Nada me importa más que saber que estás bien y disfrutando.",
    "Eres mi persona favorita para compartir buenas noticias.",
    "Hoy brindamos a la distancia por ti, te lo mereces.",
    "Me enamoro más de ti cada vez que me cuentas algo que te hace feliz.",
    "Qué regalo es poder leer tus mensajes llena de alegría.",
    "Saber que estás contenta es mi parte favorita del día.",
    "Me alegra tanto que la vida te esté devolviendo todo lo lindo que das.",
    "Nunca pierdas esa chispa tan tuya.",
    "Celebro tus victorias desde aquí como si fueran mías.",
    "Sigue brillando así, se nota hasta acá.",
    "Me haces sentir cerca cada vez que me cuentas cómo va tu día.",
    "Qué buen día solo porque tú estás feliz.",
    "Amo ver cómo disfrutas las pequeñas cosas de allá.",
    "Tienes una forma única de iluminar mi día con un solo mensaje.",
    "Quiero vivir contigo mil días así cuando por fin estemos juntos.",
    "Me encanta sentirte tan entusiasmada.",
    "Me encanta abrir el chat y leerte así de contenta.",
    "Gracias por alegrarme el día a kilómetros de distancia.",
    "Saber que estás feliz me da una paz enorme.",
    "No te imaginas cuánto me alegra leerte así.",
    "Amo cómo te ilusionas con las cosas bonitas.",
    "Eres lo mejor que me pasa cada día.",
    "Que nunca te falten motivos para estar feliz como hoy.",
    "Festeja en grande allá, yo te aplaudo desde acá.",
    "Este momento contigo en el chat me lo quedo para siempre.",
    "Hoy transmites una alegría preciosa, de verdad.",
    "Qué bonito es quererte cuando estás así de feliz.",
    "Amo ser testigo de tus buenos momentos, aunque sea por mensaje.",
    "Tu energía hoy es imparable, me encanta.",
    "Ojalá esta sensación te dure muchísimo tiempo.",
    "Me encanta ser tu fan número uno desde otra ciudad.",
    "Amo cuando te pones así de contenta por tus logros.",
    "Eres increíble, nunca dudes de lo mucho que vales.",
    "Qué fortuna la mía estar contigo en esta vida.",
    "Me fascina escucharte contenta en nuestras llamadas.",
    "Si estuviera ahí ahora mismo, no te soltaba del abrazo de orgullo.",
    "Cada vez que estás así de bien, se me olvida lo lejos que estamos.",
    "Me encanta hacer equipo contigo y festejar a la distancia.",
    "Disfruta cada segundo de tu día.",
    "Haces que mis días normales se vuelvan especiales con tus mensajes.",
    "Me llena el corazón saberte tan feliz.",
    "Amo cuando me cuentas tus planes con tanta emoción.",
    "Qué lindo saber que estás teniendo un gran día allá.",
    "Eres mi razón favorita para sonreír mirando el teléfono.",
    "Me encanta tu buen humor de hoy.",
    "Todo fluye mejor cuando estás así de contenta.",
    "Me hace muy feliz saber que te sientes querida y en paz.",
    "Ojalá siempre me toque verte crecer y estar así de plena.",
    "Amo compartir tus alegrías, grandes y pequeñas.",
    "No hay mejor notificación que un mensaje tuyo diciendo que estás feliz.",
    "Qué bien te sienta estar contenta.",
    "Me encanta sentirte tan ligera y tranquila.",
    "Prometo hacer todo para darte muchos días así en persona.",
    "Mereces puras cosas bonitas, hoy y siempre.",
    "Me das mil razones para agradecer por tenerte en mi vida.",
    "Amo cómo me contagias tu alegría en dos segundos.",
    "Hoy solo quiero que disfrutes; ojalá pudiera consentirte allá.",
    "Qué bonito verte cosechar lo que tanto trabajaste.",
    "Amo leer tus mensajes cuando estás emocionada.",
    "Ojalá la vida siempre te sorprenda bonito.",
    "Me haces sentir el hombre más afortunado, aunque te extrañe.",
    "Amo celebrar la vida a tu lado a pesar de la distancia.",
    "Tu felicidad es mi prioridad.",
    "Me encanta ver cómo te apasionan tus cosas.",
    "Eres magia pura cuando estás contenta.",
    "Qué lindo momento estamos compartiendo hoy.",
    "Sigue disfrutando, yo aquí feliz leyendo tus mensajes.",
    "Me encanta que te sientas orgullosa de ti misma.",
    "Tu alegría es lo mejor que me pasó hoy.",
    "Gracias por compartir tu luz conmigo desde allá.",
    "Qué bonito se siente cuando los dos estamos así de contentos.",
    "Que este sea el primero de muchos días igual de buenos.",
    "Me encanta cómo disfrutas el momento.",
    "Qué placer saberte así de realizada.",
    "No me canso nunca de saberte feliz.",
    "Eres mi mejor noticia de todos los días.",
    "Ojalá algún día pronto celebremos esto frente a frente.",
    "Te amo, y amo todavía más saberte tan feliz."
  ]),
  triste: ensureLove([
    "Ojalá pudiera cruzar la distancia para abrazarte ahora mismo.",
    "Aunque no esté físicamente allá, estoy aquí contigo el tiempo que necesites.",
    "No tienes que fingir que estás bien conmigo.",
    "No estás sola en esto, aunque nos separen kilómetros.",
    "Es completamente válido que te sientas así.",
    "Si necesitas llorar, hazlo tranquila; yo te acompaño desde aquí.",
    "No voy a irme a ningún lado, cuenta conmigo.",
    "Lamento muchísimo no poder abrazarte fuerte en este momento.",
    "Tómate tu tiempo, no hay prisa por estar bien.",
    "¿Quieres que te marque un ratito o prefieres seguir hablando por mensaje?",
    "Te amo muchísimo, incluso en tus días más grises.",
    "No tienes que ser fuerte todo el tiempo.",
    "Me duele saberte así desde lejos y no poder quitarte ese peso.",
    "Eres muy valiosa para mí, nunca lo olvides.",
    "Esto también va a pasar, aunque hoy duela mucho.",
    "Aquí estoy para leerte y escucharte sin juzgarte.",
    "No eres una carga por contarme cómo te sientes.",
    "Te mando el abrazo más largo y apretado que pueda llegar hasta allá.",
    "Somos un equipo, incluso a distancia.",
    "Puedes desahogarte todo lo que necesites en este chat.",
    "Me importan mucho tus sentimientos.",
    "Aunque hoy no tengas ganas de nada, yo te acompaño.",
    "Te amo en los días buenos y todavía más en los difíciles.",
    "No te exijas tanto hoy, date permiso de descansar.",
    "A veces solo toca sentirlo, y está bien.",
    "¿Qué puedo hacer desde aquí para hacerte sentir un poquito más acompañada?",
    "Tu tristeza no te hace menos fuerte.",
    "Estoy muy orgulloso de lo mucho que has aguantado.",
    "No tienes que escribirme mucho si no tienes energía, solo dime cómo estás.",
    "Mi teléfono está prendido y listo para ti a la hora que sea.",
    "Vamos paso a paso, día por día.",
    "Te mereces mucho cariño y paciencia hoy.",
    "Me encantaría poder mandarte un poquito de paz ahora mismo.",
    "Todo lo que estás sintiendo tiene sentido.",
    "No importa la distancia, cuentas conmigo al cien por ciento.",
    "Si hoy solo puedes hacer lo mínimo, con eso basta.",
    "Déjame consentirte un poco a la distancia hoy.",
    "Quiero que sepas que eres profundamente amada.",
    "Cuando estés lista para hablar, aquí estaré.",
    "No te culpes por estar triste.",
    "Si te ayuda, te escribo un rato hasta que te sientas más tranquila.",
    "No hay nada malo en ti por tener un mal día.",
    "Yo te quiero así, completa, con tus días buenos y malos.",
    "Aunque no pueda tomarte la mano, te tengo en mi corazón.",
    "Si necesitas silencio, también respeto tu espacio y sigo aquí.",
    "Me gustaría poder ir a verte hoy mismo.",
    "Tus emociones son muy importantes para mí.",
    "No tienes que cargar todo tú sola allá.",
    "Gracias por confiar en mí y mostrarme cómo te sientes.",
    "Mañana puede ser un día distinto, hoy solo quiero acompañarte.",
    "Estás haciendo lo mejor que puedes, y eso es suficiente.",
    "No te apures, yo te espero aquí.",
    "Eres una persona maravillosa pasando por un mal rato.",
    "Te mando un beso en la frente a la distancia.",
    "Voy a estar pendiente del celular por si necesitas cualquier cosa.",
    "No minimices lo que sientes; si te duele, importa.",
    "Quiero ser tu lugar seguro, aunque sea por chat.",
    "Si no tienes ganas de escribir, solo mándame un puntito y yo te mando amor.",
    "Te amo demasiado como para dejarte sola en esto.",
    "No necesitas dar explicaciones, solo sentirte querida.",
    "Tu corazón es muy noble y a veces eso cansa, lo entiendo.",
    "Aquí estoy para sostenerte cuando te falten fuerzas.",
    "Todo va a ir acomodándose poco a poco.",
    "No te sientas mal por descansar hoy y cancelar tus planes.",
    "Me importas tú, no si estás de buen humor.",
    "Ojalá pudiera prepararte algo caliente ahora mismo.",
    "No tienes que aparentar alegría cuando estás mal.",
    "Es normal sentirse sobrepasada a veces.",
    "Estoy contigo en cada momento de hoy.",
    "Me encantaría quitarte toda esa tristeza.",
    "Nunca dudes de lo mucho que significas para mí.",
    "Cuando nos veamos te voy a dar el abrazo que te debo hoy.",
    "Quédate tranquila, yo te cuido desde aquí.",
    "No tienes que resolverlo todo hoy en la noche.",
    "Si necesitas dormir, te dejo un mensaje lindo para cuando despiertes.",
    "Eres mi prioridad incluso desde lejos.",
    "A veces llorar limpia el alma, déjate sentir.",
    "No estás fallando, solo estás teniendo un día pesado.",
    "Me encanta poder estar en tus días reales, no solo en los bonitos.",
    "Eres más fuerte de lo que crees, pero hoy no tienes que demostrarlo.",
    "Ojalá el tiempo vuele para poder abrazarte pronto.",
    "Puedes apoyarte en mí siempre que lo necesites.",
    "Me haces falta hoy más que nunca para poder consolarte.",
    "Tómate un vaso de agua, respira y escríbeme si quieres.",
    "No voy a dejarte sola con tus pensamientos.",
    "Te mando toda la calma que pueda enviarte.",
    "Aunque estés lejos, estás muy cerca de mí.",
    "Qué bonito sería estar ahí contigo ahora mismo sin decir nada.",
    "Te quiero con todo mi corazón, hoy y siempre.",
    "Dime si prefieres que te distraiga o que solo te lea.",
    "Vas a volver a sentirte bien, y yo voy a estar aquí cuando pase.",
    "Hoy te mereces un descanso de todo.",
    "No te sientas mal por sentirte triste.",
    "Aquí estoy, a un mensaje de distancia.",
    "Ojalá pudieras sentir cuánto te quiero en este instante.",
    "Respira hondo, mi amor, yo estoy contigo.",
    "Gracias por no esconderte de mí cuando estás mal.",
    "Todo mi cariño está yendo hacia allá ahora mismo.",
    "Cuenta los días conmigo para volver a abrazarnos.",
    "Te amo, y aunque sea lejos, nunca estás sola."
  ]),
  enojada: ensureLove([
    "Entiendo por qué estás molesta y no voy a minimizar lo que sientes.",
    "Tómate el tiempo que necesites para calmarte, yo aquí te espero.",
    "No quiero pelear contigo por mensaje; cuando estés lista, lo hablamos con calma.",
    "Lamento haberte hecho sentir así, de verdad.",
    "Tu enojo tiene sentido y quiero escucharte bien.",
    "Aunque estemos lejos, quiero que resolvamos esto como equipo.",
    "Respira tranquila, no me voy a ir ni a desaparecer.",
    "Prefiero entenderte con calma antes que discutir sin escucharnos.",
    "Si necesitas espacio un rato, lo respeto; solo avísame cuando estés lista.",
    "Te quiero mucho, incluso cuando estamos molestos.",
    "A veces por texto las cosas se malinterpretan, ¿lo hablamos mejor un minuto en llamada?",
    "Tienes razón en sentirte frustrada por eso.",
    "Quiero entender tu punto de vista de verdad.",
    "Perdón si mis palabras o mi actitud te lastimaron.",
    "No voy a ponerme a la defensiva, cuéntame qué te molestó.",
    "Eres mucho más importante para mí que ganar una discusión.",
    "No quiero irme a dormir enojado contigo.",
    "Dame la oportunidad de saber qué necesitas de mí ahora.",
    "Aunque esté lejos, me importas demasiado como para ignorarte.",
    "Es justo que me digas si algo mío te cayó mal.",
    "Vamos a bajarle el tono y hablarlo con respeto.",
    "Lamento que hayas tenido que pasar por un mal rato hoy.",
    "¿Te enojaste conmigo o tuviste un día pesado? Igual aquí estoy.",
    "No quiero que la distancia haga más grande un problema pequeño.",
    "Dime con calma qué pasó, te presto toda mi atención.",
    "Entiendo que te hayas desesperado, yo también me frustraría.",
    "Perdón por no haber reaccionado mejor antes.",
    "Quiero cuidarte incluso cuando estamos en desacuerdo.",
    "Si ahora estás muy molesta para hablar, retomamos en una hora.",
    "No estoy huyendo de la conversación, solo quiero que hablemos bien.",
    "Aprecio tu honestidad aunque no sea fácil leerlo.",
    "Me importa tu tranquilidad y quiero que estemos bien.",
    "¿Hay algo que pueda hacer ahora para bajar tu estrés?",
    "No tienes que contestarme rápido, tómate tu espacio.",
    "Lo que pasó me importa porque tú me importas.",
    "Perdón por no haber estado a la altura en ese momento.",
    "Quiero que te sientas escuchada, no juzgada.",
    "La distancia complica la comunicación, pero no lo que siento por ti.",
    "Hagamos una pausa corta y luego volvemos al tema tranquilos.",
    "Gracias por decirme las cosas de frente en lugar de guardártelas.",
    "No quiero que te quedes con ese coraje sola allá.",
    "Dime si prefieres desahogarte sin que yo opine todavía.",
    "Reconozco que me equivoqué y quiero mejorar en eso.",
    "No te escribo así porque quiera pelear, te escribo porque quiero arreglarlo.",
    "Tu opinión y tus límites son muy importantes para mí.",
    "Siento mucho no poder estar ahí para hablarlo en persona.",
    "No quiero perder tiempo valioso peleando a distancia.",
    "Cuando quieras, te marco un ratito para entendernos mejor.",
    "Entiendo tu molestia, tienes todo el derecho de expresarla.",
    "Vamos a buscar una solución que funcione para los dos.",
    "No te voy a invalidar ni a decir que exageras.",
    "Quiero aprender a comunicarnos mejor, incluso de lejos.",
    "Si me pasé de la raya, te pido disculpas sinceras.",
    "No necesito tener la razón, necesito que estemos en paz.",
    "Desahógate tranquila, yo te leo con atención.",
    "Qué feo que te hayan hecho pasar un mal momento allá.",
    "Estoy de tu lado, no en tu contra.",
    "Sigo aquí para ti aunque hoy no estés de humor para mí.",
    "Prometo prestar más atención la próxima vez.",
    "No voy a tomar decisiones impulsivas por un enojo momentáneo.",
    "Hablemos de frente, sin indirectas y con cariño.",
    "Perdón si te hice sentir sola o poco comprendida.",
    "Extraño tanto poder arreglar esto con un abrazo.",
    "Quiero que confíes en que puedes decirme cuando algo te molesta.",
    "Toma un poco de agua y respira, todo tiene solución.",
    "No te quiero saber estresada ni con el corazón acelerado.",
    "Dime qué te haría sentir más tranquila ahora mismo.",
    "Estoy dispuesto a leer todo lo que quieras decirme.",
    "Me duele que estemos peleados, pero respeto tu tiempo.",
    "Quiero que esta relación sea un lugar seguro para los dos.",
    "Lamento haber sumado estrés a tu día.",
    "No importa qué tan difícil sea el tema, lo hablamos con calma.",
    "Gracias por tenerme paciencia cuando me equivoco.",
    "Prefiero mil veces una plática incómoda que un silencio frío.",
    "Aunque estés enojada, sigo amándote igual.",
    "No voy a dejarte hablando sola.",
    "¿Te parece si lo aclaramos en una llamada corta para no malinterpretar el texto?",
    "Entiendo que hoy estés sensible y frustrada.",
    "No te guardes nada, dime qué necesitas que cambie.",
    "Eres increíble incluso cuando sacas tu carácter.",
    "Perdón por no darme cuenta antes de que algo te molestaba.",
    "No quiero que esto arruine el resto de tu día.",
    "Voy a poner de mi parte para que no vuelva a pasar.",
    "Tómate tu respiro, yo sigo siendo tu novio cuando regreses.",
    "No me gusta saberte así de tensa.",
    "Aprecio que me digas exactamente cómo te sientes.",
    "Podemos pausar la discusión y retomarla más tarde.",
    "Lo último que quiero es ser un motivo de enojo para ti.",
    "Te leo de verdad, estoy poniéndote atención.",
    "Resolver esto me importa porque te elijo todos los días.",
    "No tienes que estar de acuerdo conmigo en todo.",
    "Siento mucho si sentiste que no te di tu lugar.",
    "Vamos a cuidarnos las palabras para no lastimarnos.",
    "Cuando te sientas mejor, aquí estoy para hablar.",
    "Aunque hoy estemos lejos y molestos, seguimos siendo nosotros.",
    "Perdón por la parte que me toca en todo esto.",
    "No quiero perder lo nuestro por un malentendido a distancia.",
    "Gracias por seguir intentando entendernos.",
    "Hablemos con el corazón, no con el enojo.",
    "Te amo, y quiero que encontremos calma juntos."
  ]),
  desmotivada: ensureLove([
    "Confío muchísimo en ti, incluso hoy que tú dudas de ti misma.",
    "Aunque esté lejos, sé cuánto te esfuerzas todos los días y me inspiras.",
    "No tienes que poder con todo hoy; haz solo un pasito pequeño.",
    "Eres mucho más capaz de lo que te imaginas en este momento.",
    "Estoy muy orgulloso de todo lo que has avanzado hasta aquí.",
    "Si hoy te sientes sin pilas, descansa; no es rendirse, es recargar.",
    "Te mando un abrazo enorme lleno de ánimos hasta allá.",
    "Recuerda por qué empezaste y todo lo que ya superaste.",
    "No te compares con nadie; tu ritmo está perfecto.",
    "Si quieres, te voy acompañando por mensaje mientras avanzas de a poquito.",
    "Un mal día no borra todo tu talento ni tu esfuerzo.",
    "Tienes permiso de ir despacio hoy.",
    "Eres mi persona más fuerte y sé que vas a salir de este bajón.",
    "Yo creo en ti por los dos cuando te falten fuerzas.",
    "No mires toda la montaña, mira solo el siguiente escalón.",
    "Me encanta lo dedicada que eres cuando algo te importa.",
    "Si necesitas que te ayude a organizar tus pendientes por chat, dime.",
    "No te exijas perfección hoy; con avanzar poquito basta.",
    "A veces el cansancio se disfraza de desmotivación, descansa un poco.",
    "Aunque no pueda estar allí, te estoy echando porras desde acá.",
    "Has sobrevivido a días mucho más difíciles que este.",
    "Tu esfuerzo vale la pena, incluso cuando no ves resultados todavía.",
    "Eres brillante, no dejes que un momento pesado te haga olvidarlo.",
    "Cuando logres esto, vamos a celebrarlo en grande cuando nos veamos.",
    "Tómate diez minutos, respira y vuelve a intentarlo sin presión.",
    "No tienes que estar motivada todo el tiempo; sé amable contigo.",
    "Estoy seguro de que vas a encontrar de nuevo tu ritmo.",
    "Me siento muy afortunado de estar con alguien tan luchona como tú.",
    "Hoy es solo una pausa, no el final del camino.",
    "Si te sirve, mándame tu lista de pendientes y vamos tachando juntos.",
    "Te admiro muchísimo por todo lo que construyes allá.",
    "No dejes que una semana floja te convenza de que no puedes.",
    "Tú puedes con esto, aunque hoy te cueste trabajo verlo.",
    "A veces solo necesitas dormir bien y empezar de nuevo mañana.",
    "Tu valor no depende de qué tan productiva fuiste hoy.",
    "Aquí tienes a tu fan número uno a kilómetros de distancia.",
    "Quédate con lo que sí lograste hoy, aunque sea poco.",
    "Me encantaría poder quitarte el agotamiento un ratito.",
    "Si quieres, armamos un plan chiquito juntos para que no pese tanto.",
    "Eres muchísimo más inteligente y creativa de lo que te reconoces.",
    "Las pausas también son parte de avanzar.",
    "No estás estancada, solo estás tomando impulso.",
    "Estoy contigo en cada intento, salga bien o salga más o menos.",
    "Sigue adelante a tu manera, no tienes que correr.",
    "Te mando toda mi buena vibra hasta tu ciudad.",
    "Mereces sentirte orgullosa de lo lejos que has llegado.",
    "A veces las ganas llegan después de empezar; inténtalo cinco minutos.",
    "Nunca subestimes lo mucho que has crecido este año.",
    "No tienes que demostrarle nada a nadie hoy.",
    "Te amo por quién eres, no por lo que logras en un día.",
    "Si te sientes trabada, escríbeme y pensamos soluciones juntos.",
    "Tarde o temprano todo lo que estás sembrando va a florecer.",
    "Qué bonito será cuando mires atrás y veas que sí pudiste.",
    "Hoy solo enfócate en una cosa chiquita y olvida el resto.",
    "Eres increíble, incluso cuando te sientes apagada.",
    "No te hables duro a ti misma; háblate con el cariño que mereces.",
    "El desánimo es temporal, tu fuerza es permanente.",
    "Me encanta ser parte de tu camino, aunque sea a distancia.",
    "Cuando te falte energía, apóyate un ratito en mí.",
    "Vas a lograr mucho más de lo que hoy te imaginas.",
    "Si hoy no sale, mañana es otra oportunidad.",
    "Estoy muy agradecido de poder apoyarte en tus metas.",
    "No te rindas en tus sueños por una etapa cansada.",
    "Eres capaz de aprender cualquier cosa que te propongas.",
    "Ojalá te vieras a ti misma como te veo yo.",
    "Tómate algo que te guste y date un respiro.",
    "Cada pequeño intento cuenta más de lo que crees.",
    "No tienes que tener todo resuelto hoy.",
    "Aquí estoy para recordarte todo lo que vales cada vez que se te olvide.",
    "Confía en el proceso, aunque ahorita se sienta lento.",
    "Te mando un aplauso enorme solo por haberlo intentado hoy.",
    "Eres valiente por seguir adelante incluso sin ganas.",
    "Si quieres, te cuento alguna tontería por chat para despejarte un rato.",
    "No cargues el cansancio de toda la semana en un solo día.",
    "Tienes una luz increíble, solo está descansando un poco hoy.",
    "Eres mi ejemplo de constancia, de verdad.",
    "Dime qué tarea te da más flojera y te doy ánimos mientras la haces.",
    "No hay prisa, vas justo donde necesitas estar.",
    "Los mejores días suelen venir después de los más pesados.",
    "Tienes todo lo necesario dentro de ti para salir adelante.",
    "Nunca voy a dejar de creer en ti.",
    "Respira, suelta los hombros y date un descansito.",
    "Me encanta cómo nunca dejas de intentar ser mejor.",
    "Hoy cuida tu mente y tu cuerpo primero.",
    "Ya has pasado por momentos así y siempre volviste más fuerte.",
    "Todo esfuerzo silencioso tarde o temprano se nota.",
    "No te exijas correr cuando hoy solo te toca caminar.",
    "Estoy muy orgulloso de ti simplemente por quién eres.",
    "Te mando mucha fuerza desde aquí, mi amor.",
    "Un tropiezo pequeño no define tu camino.",
    "Si necesitas desconectarte un rato del mundo, avísame y descansas.",
    "Eres digna de cumplir cada una de tus metas.",
    "Vamos a enfocarnos en una cosa chiquita a la vez.",
    "No te sientas culpable por necesitar descanso.",
    "Aquí sigo echándote porras cada día.",
    "Eres más resiliente de lo que hoy sientes.",
    "Me muero por verte cumplir todo eso por lo que trabajas.",
    "Ojalá pudiera darte un abrazo que te devuelva todas las ganas.",
    "Tú puedes, mi amor, de verdad puedes.",
    "Te amo, y voy a estar aquí celebrando cuando vuelvas a brillar."
  ]),
  preocupada: ensureLove([
    "Respira hondo, paso a paso lo vamos a resolver.",
    "Aunque no esté ahí contigo, no estás sola en esto.",
    "Cuéntame exactamente qué te preocupa, lo pensamos juntos por mensaje.",
    "No tienes que adelantar problemas que todavía no pasan.",
    "Aquí estoy a un mensaje de distancia para darte tranquilidad.",
    "Vamos a enfocarnos solo en lo que sí podemos controlar hoy.",
    "Todo va a salir mejor de lo que tu mente te dice ahorita.",
    "Tómate un segundo, inhala despacio y exhala lento.",
    "Eres muy inteligente y siempre encuentras la manera de salir adelante.",
    "Te mando un abrazo enorme que te calme un poquito el pecho.",
    "Si te cuesta dormir por pensar tanto, aquí me quedo escribiéndote un rato.",
    "Ningún problema es más grande que las ganas que tenemos de resolverlo.",
    "Estoy aquí para ti, sin importar la hora que sea allá.",
    "No cargues esa angustia tú sola, compártela conmigo.",
    "A veces la ansiedad exagera las cosas; vámonos a los hechos.",
    "Me importas mucho y quiero que recuperes tu paz.",
    "Si necesitas buscar opciones o sacar cuentas, te ayudo desde aquí.",
    "No te presiones por tener la respuesta perfecta hoy mismo.",
    "Has resuelto cosas complicadas antes y esta no va a ser la excepción.",
    "Estoy orgulloso de cómo enfrentas las cosas aunque te den miedo.",
    "Aunque haya kilómetros en medio, te tengo muy presente en mi mente.",
    "Vamos a dividir esto en pasos chiquitos para que no se vea tan grande.",
    "¿Qué es lo peor que puede pasar? Y si pasa, aquí estoy contigo.",
    "No estás a la deriva, me tienes a mí.",
    "Suelta un poco el teléfono y descansa si te sientes saturada.",
    "Tu mente merece un descanso esta noche.",
    "Me encanta poder ser tu cable a tierra aunque sea a la distancia.",
    "Confío en tu criterio para tomar la mejor decisión.",
    "Tómate las cosas un día a la vez, no cargues todo el mes hoy.",
    "Avísame cuando estés bien o cuando tengas noticias, estoy pendiente.",
    "No te sientas mal por sentir miedo, es muy humano.",
    "Puedo distraerte un rato por chat si tu cabeza no deja de dar vueltas.",
    "Todo tiene solución, aunque ahorita no la veas clara.",
    "Ojalá pudiera abrazarte fuerte hasta que se te baje el estrés.",
    "No te quedes dándole vueltas a lo mismo tú sola; escríbeme.",
    "Estamos juntos en esto, sin importar el resultado.",
    "Quiero que estés tranquila, tu salud mental vale muchísimo.",
    "Cuando pase esto, vas a ver que no era tan terrible como parecía.",
    "Si quieres, hacemos una lista rápida por mensaje para despejar tu mente.",
    "Gracias por contarme lo que te inquieta en lugar de callártelo.",
    "No hay problema que me haga quererte menos.",
    "Te mando toda la serenidad que pueda enviarte desde acá.",
    "Descansa un poco hoy; con la cabeza fría se piensa mejor mañana.",
    "Aquí sigo firme contigo, hoy y todos los días.",
    "Eres mucho más fuerte que tus preocupaciones.",
    "Toma un vaso de agua y siéntate un ratito tranquila.",
    "Me gustaría estar allí para tomarte de la mano mientras pasa.",
    "Lo que sea que venga, lo enfrentamos en equipo.",
    "No te castigues pensando en lo que ya pasó y no puedes cambiar.",
    "Vamos a concentrarnos en el hoy, el mañana lo vemos mañana.",
    "Tu bienestar es lo primero, todo lo demás se acomoda.",
    "Tienes permiso de soltar el control un ratito.",
    "Si necesitas que te acompañe por mensaje mientras esperas, cuenta conmigo.",
    "Eres increíblemente capaz de manejar esto.",
    "No estás cometiendo un error solo por tener dudas.",
    "Te leo todo lo que necesites hasta que te sientas más ligera.",
    "A veces esperar es lo más difícil, pero te acompaño en la espera.",
    "No dejes que una preocupación te robe todo el día.",
    "Confía un poco en que las cosas también pueden salir bien.",
    "Estoy aquí si te vuelve la angustia.",
    "Me importa tu paz más que cualquier otra cosa.",
    "Puedo quedarme despierto un rato más contigo si te ayuda.",
    "No te compares con los tiempos de los demás, vas bien.",
    "Recuerda que no tienes que cargar con los problemas de todo el mundo.",
    "Quiero ser tu refugio cuando el día se ponga pesado.",
    "Aunque estés lejos, nunca te suelto la mano.",
    "Dime en qué puedo apoyarte concretamente hoy.",
    "Todo va a ir tomando forma, ten paciencia contigo.",
    "Estás haciendo todo lo que está en tus manos, y eso es suficiente.",
    "Deja que te consienta un ratito con palabras bonitas para bajarte el estrés.",
    "No te apresures a tomar decisiones si estás muy nerviosa.",
    "Te mando un beso tranquilo en la frente.",
    "Si hoy te sientes desbordada, simplifica todo lo que puedas.",
    "Me gusta cuidar tu corazón, incluso a distancia.",
    "Respira, mi amor, aquí sigo contigo.",
    "Las cosas casi nunca salen tan mal como las imaginamos.",
    "Puedes contar conmigo pase lo que pase.",
    "No necesitas resolver toda tu vida en una sola tarde.",
    "Me llena de calma poder escucharte y apoyarte.",
    "Suelta los hombros, relaja la mandíbula y respira profundo.",
    "Nunca te voy a dejar sola frente a un problema.",
    "Eres muy valiente por seguir adelante incluso preocupada.",
    "Cuando te sientas nerviosa, recuerda cuánto te quiero.",
    "Mañana vamos a ver todo con más claridad.",
    "Si te ayuda soltarlo todo de golpe, escríbeme un texto largo.",
    "Todo lo que hoy te pesa, pronto será solo una anécdota.",
    "No te exijas tener todas las respuestas ahora.",
    "Voy a estar pendiente de ti todo el día.",
    "Te mereces dormir tranquila esta noche.",
    "Estoy contigo en las buenas y en los momentos de incertidumbre.",
    "No tienes que ser invencible, solo ser tú.",
    "Vamos a salir bien de esta, lo siento de verdad.",
    "Qué suerte tengo de poder acompañarte en esto aunque sea lejos.",
    "Tu corazón sabe más de lo que tu miedo te deja ver.",
    "Aquí estoy para recordarte que todo estará bien.",
    "Ojalá pudiera pasarte un poquito de mi tranquilidad ahora mismo.",
    "No te desconectes de mí cuando te preocupes, déjame ayudarte.",
    "Confía en ti y confía en nosotros.",
    "Cuando todo esto pase, vamos a respirar aliviados juntos.",
    "Te amo mucho; respira tranquila, yo estoy contigo."
  ])
};

const SLOT_EMOJIS = [
  "🍓", "🍒", "🍑", "🍊", "🍋", "🍉", "🍇", "🍍",
  "❤️", "💖", "💘", "💝", "🌹", "✨", "🦋", "🧸",
  "🍓", "🍒", "🍑", "🍊", "🍋", "🍉", "🍇", "🍍",
  "❤️", "💖", "💘", "💝", "🌹", "✨", "🦋", "🧸"
];

const FLOWERS_22 = [
  { name: "Rosa rubí", petals: 6, main: "#ff4d8d", inner: "#ffd6e7", center: "#ffd166" },
  { name: "Girasol dorado", petals: 12, main: "#ffb703", inner: "#ffd166", center: "#5c2c16" },
  { name: "Tulipán coral", petals: 5, main: "#ff6b6b", inner: "#ffb5a7", center: "#fff3b0" },
  { name: "Lavanda real", petals: 8, main: "#9b5de5", inner: "#e0aaff", center: "#ffd166" },
  { name: "Loto celeste", petals: 10, main: "#48cae4", inner: "#caf0f8", center: "#ffd166" },
  { name: "Peonía cereza", petals: 9, main: "#f72585", inner: "#ffc2d1", center: "#ffe5ec" },
  { name: "Margarita sol", petals: 10, main: "#ffffff", inner: "#ffe5ec", center: "#ffb703" },
  { name: "Dalia ámbar", petals: 12, main: "#f77f00", inner: "#fcbf49", center: "#780000" },
  { name: "Orquídea lila", petals: 6, main: "#c77dff", inner: "#f3d5ff", center: "#ff4d8d" },
  { name: "Hibisco carmesí", petals: 5, main: "#e63946", inner: "#ff8fa3", center: "#ffd166" },
  { name: "Camelia alba", petals: 8, main: "#ff85a1", inner: "#fff0f3", center: "#f5c97b" },
  { name: "Azucena aurora", petals: 6, main: "#ffcad4", inner: "#ffffff", center: "#e09f3e" },
  { name: "Jazmín estelar", petals: 5, main: "#f8f9fa", inner: "#e2ece9", center: "#ffd166" },
  { name: "Hortensia azul", petals: 8, main: "#4ea8de", inner: "#bfe3ff", center: "#fff3b0" },
  { name: "Cosmos rosa", petals: 7, main: "#ff5c8a", inner: "#ffb3c6", center: "#ffd166" },
  { name: "Amapola viva", petals: 4, main: "#ff2a55", inner: "#ff9ebb", center: "#2b193d" },
  { name: "Magnolia crema", petals: 6, main: "#fde2e4", inner: "#ffffff", center: "#d4a373" },
  { name: "Violeta noche", petals: 5, main: "#7209b7", inner: "#d8bbff", center: "#ffd166" },
  { name: "Caléndula miel", petals: 11, main: "#fb8500", inner: "#ffe169", center: "#6a2c70" },
  { name: "Crisantemo luz", petals: 12, main: "#ff99c8", inner: "#fcf6bd", center: "#ff4d8d" },
  { name: "Nardo lunar", petals: 6, main: "#edf2fb", inner: "#d7e3fc", center: "#ffd166" },
  { name: "Flor de cerezo", petals: 5, main: "#ff9ebb", inner: "#ffe5ec", center: "#b5175b" }
];

const decks = Object.fromEntries(Object.keys(PHRASES).map((k) => [k, []]));
function pickPhrase(mood) {
  if (!decks[mood].length) decks[mood] = [...PHRASES[mood]].sort(() => Math.random() - 0.5);
  return decks[mood].pop();
}

let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}
function playPop() {
  try {
    const ctxAudio = ensureAudio();
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(340 + Math.random() * 140, ctxAudio.currentTime);
    osc.frequency.exponentialRampToValueAtTime(110, ctxAudio.currentTime + 0.09);
    gain.gain.setValueAtTime(0.12, ctxAudio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctxAudio.currentTime + 0.1);
    osc.connect(gain).connect(ctxAudio.destination);
    osc.start();
    osc.stop(ctxAudio.currentTime + 0.11);
  } catch (_) {}
}

let noteIdx = 0;
const renderNote = () => {
  document.getElementById("quoteText").textContent = skyNotes[noteIdx];
  document.getElementById("noteIndex").textContent = `${noteIdx + 1} / ${skyNotes.length}`;
};
renderNote();
document.getElementById("nextBtn").onclick = () => { noteIdx = (noteIdx + 1) % skyNotes.length; renderNote(); };
document.getElementById("prevBtn").onclick = () => { noteIdx = (noteIdx - 1 + skyNotes.length) % skyNotes.length; renderNote(); };

const modal = document.getElementById("gameModal");
const stage = document.getElementById("gameStage");
const revealBox = document.getElementById("revealBox");
const revealText = document.getElementById("revealText");
const revealMeta = document.getElementById("revealMeta");
let currentMood = "feliz";
let plantRound = 0;

const META = {
  feliz: { title: "Tragamonedas de 32 casillas", hint: "Inserta tu moneda para girar por los emojis y detenerte en uno." },
  triste: { title: "Jardín de 22 flores", hint: "Echa agua hasta que crezca el tallo y florezca una flor distinta." },
  enojada: { title: "Bubble wrap con sonido", hint: "Revienta las burbujas; al encontrar la oculta, se reinician solas." },
  desmotivada: { title: "Paisaje de 5 luces", hint: "Enciende las 5 estrellas para iluminar el paisaje nocturno." },
  preocupada: { title: "Dispensadora de notas", hint: "Pon tu moneda para girar la perilla y liberar la cápsula." }
};

function showReveal(mood, label) {
  revealMeta.textContent = `${mood} · ${label}`;
  revealText.textContent = pickPhrase(mood);
  revealBox.classList.add("show");
}

function buildPerimeter32() {
  const coords = [];
  for (let c = 1; c <= 9; c++) coords.push([1, c]);
  for (let r = 2; r <= 9; r++) coords.push([r, 9]);
  for (let c = 8; c >= 1; c--) coords.push([9, c]);
  for (let r = 8; r >= 2; r--) coords.push([r, 1]);
  return coords.slice(0, 32);
}

function flowerSvg(spec, heightScale, bloomScale, pouring = false) {
  const stemTop = 185 - heightScale * 95;
  let petalsMarkup = "";
  for (let i = 0; i < spec.petals; i++) {
    const angle = (i * 360) / spec.petals;
    petalsMarkup += `<ellipse cx="0" cy="${-18 * bloomScale}" rx="${8 * bloomScale}" ry="${18 * bloomScale}" fill="${i % 2 ? spec.inner : spec.main}" transform="translate(110,${stemTop}) rotate(${angle})"/>`;
  }
  return `
    <g class="watering-can ${pouring ? "pouring" : ""}" id="can">
      <rect x="166" y="18" width="46" height="28" rx="7" fill="#90e0ef"/>
      <path d="M166 32 L136 46 L142 54 L166 42 Z" fill="#caf0f8"/>
    </g>
    <path class="water-stream ${pouring ? "active" : ""}" d="M138 52 Q122 92 112 ${stemTop + 14}" stroke="#72efdd" stroke-width="5" stroke-dasharray="8 6" fill="none" stroke-linecap="round"/>
    <path d="M110 202 Q${100 + plantRound * 4} ${(202 + stemTop) / 2} 110 ${stemTop}" stroke="#52b788" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="92" cy="${(202 + stemTop) / 2 + 12}" rx="18" ry="8" fill="#40916c"/>
    <ellipse cx="128" cy="${(202 + stemTop) / 2}" rx="18" ry="8" fill="#74c69d"/>
    ${petalsMarkup}
    <circle cx="110" cy="${stemTop}" r="${8 * bloomScale}" fill="${spec.center}"/>
    <polygon points="72,196 148,196 138,218 82,218" fill="#d96b88"/>
  `;
}

function mountGame(mood) {
  currentMood = mood;
  revealBox.classList.remove("show");
  document.getElementById("modalTag").textContent = `Frasco · ${mood}`;
  document.getElementById("modalTitle").textContent = META[mood].title;
  document.getElementById("modalHint").textContent = META[mood].hint;
  stage.innerHTML = "";

  if (mood === "feliz") {
    const wrap = document.createElement("div");
    wrap.className = "slot-wrap";
    const board = document.createElement("div");
    board.className = "board-32";

    const cells = buildPerimeter32().map(([r, c], i) => {
      const el = document.createElement("div");
      el.className = "cell-32";
      el.style.gridRow = r;
      el.style.gridColumn = c;
      el.textContent = SLOT_EMOJIS[i % SLOT_EMOJIS.length];
      board.appendChild(el);
      return el;
    });

    const center = document.createElement("div");
    center.className = "slot-center";
    const status = document.createElement("div");
    status.className = "muted";
    status.textContent = "Inserta tu moneda";
    const coinBtn = document.createElement("button");
    coinBtn.type = "button";
    coinBtn.className = "coin-btn";
    coinBtn.textContent = "🪙 Poner moneda";

    coinBtn.onclick = () => {
      coinBtn.disabled = true;
      revealBox.classList.remove("show");
      let idx = Math.floor(Math.random() * cells.length);
      const target = Math.floor(Math.random() * cells.length);
      const total = cells.length * 2 + ((target - idx + cells.length) % cells.length);
      let step = 0;
      const tick = () => {
        cells.forEach((c) => c.classList.remove("active"));
        cells[idx % cells.length].classList.add("active");
        status.textContent = `Girando ${SLOT_EMOJIS[idx % SLOT_EMOJIS.length]}`;
        idx++;
        step++;
        if (step <= total) setTimeout(tick, 42 + step * 3.2);
        else {
          coinBtn.disabled = false;
          showReveal("feliz", SLOT_EMOJIS[target]);
        }
      };
      tick();
    };

    center.append(status, coinBtn);
    board.appendChild(center);
    wrap.appendChild(board);
    stage.appendChild(wrap);
  }

  if (mood === "triste") {
    let water = 0;
    let bloomed = false;
    const spec = FLOWERS_22[plantRound % FLOWERS_22.length];
    const heightLevel = Math.min(1, 0.35 + (plantRound % 4) * 0.21);
    const wrap = document.createElement("div");
    wrap.className = "plant-scene";
    wrap.innerHTML = `
      <svg class="plant-svg" id="plantSvg" viewBox="0 0 220 220">${flowerSvg(spec, heightLevel, 0.25, false)}</svg>
      <div class="meter"><i id="waterBar"></i></div>
      <div class="muted" id="flowerName">Brote listo · ${spec.name}</div>
      <button class="btn-primary" id="waterBtn" type="button">💧 Echar agua</button>
    `;
    stage.appendChild(wrap);
    const waterBtn = wrap.querySelector("#waterBtn");
    const svgEl = wrap.querySelector("#plantSvg");
    waterBtn.onclick = () => {
      if (bloomed) return;
      water = Math.min(100, water + 34);
      const bloom = Math.max(0.25, water / 100);
      svgEl.innerHTML = flowerSvg(spec, heightLevel, bloom, true);
      wrap.querySelector("#waterBar").style.width = `${water}%`;
      setTimeout(() => {
        svgEl.innerHTML = flowerSvg(spec, heightLevel, bloom, false);
      }, 650);
      if (water >= 100) {
        bloomed = true;
        waterBtn.disabled = true;
        waterBtn.textContent = "🌸 Ya floreció";
        plantRound++;
        wrap.querySelector("#flowerName").textContent = `Floreció: ${spec.name}`;
        showReveal("triste", spec.name);
      }
    };
  }

  if (mood === "enojada") {
    const buildBubbles = () => {
      stage.innerHTML = "";
      const grid = document.createElement("div");
      grid.className = "bubble-grid";
      const hiddenIdx = Math.floor(Math.random() * 24);
      for (let i = 0; i < 24; i++) {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "bubble";
        b.onclick = () => {
          if (b.classList.contains("popped")) return;
          b.classList.add("popped");
          playPop();
          if (i === hiddenIdx) {
            showReveal("enojada", "Nota encontrada · Reiniciando burbujas");
            setTimeout(buildBubbles, 900);
          }
        };
        grid.appendChild(b);
      }
      stage.appendChild(grid);
    };
    buildBubbles();
  }

  if (mood === "desmotivada") {
    const box = document.createElement("div");
    box.className = "landscape-box";
    box.innerHTML = `
      <svg class="landscape-svg" id="landSvg" viewBox="0 0 600 260" preserveAspectRatio="none">
        <rect width="600" height="260" fill="#17113b"/>
        <circle cx="510" cy="58" r="28" fill="#ffe699"/>
        <polygon points="0,190 150,95 310,190" fill="#2d1e52"/>
        <polygon points="220,190 405,82 600,190" fill="#3c2669"/>
        <rect y="185" width="600" height="75" fill="#112b4a"/>
        <ellipse cx="510" cy="222" rx="58" ry="12" fill="#ffe699" opacity="0.45"/>
      </svg>
    `;
    const spots = [[14, 34], [32, 56], [50, 26], [68, 52], [84, 30]];
    let lit = 0;
    spots.forEach(([x, y]) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "star-light";
      btn.style.left = `${x}%`;
      btn.style.top = `${y}%`;
      btn.textContent = "✦";
      btn.onclick = () => {
        if (btn.classList.contains("on")) return;
        btn.classList.add("on");
        lit++;
        const level = 0.18 + (lit / spots.length) * 0.88;
        box.querySelector("#landSvg").style.filter = `brightness(${level.toFixed(2)}) saturate(${(0.45 + lit * 0.2).toFixed(2)})`;
        if (lit === spots.length) showReveal("desmotivada", "5 / 5 luces encendidas");
      };
      box.appendChild(btn);
    });
    stage.appendChild(box);
  }

  if (mood === "preocupada") {
    const wrap = document.createElement("div");
    wrap.className = "gumball-wrap";
    wrap.innerHTML = `
      <svg class="gumball-svg" viewBox="0 0 165 215">
        <circle cx="82" cy="70" r="52" fill="rgba(255,255,255,0.16)" stroke="#ffd6e7" stroke-width="3"/>
        <circle cx="62" cy="84" r="11" fill="#ff7aa2"/>
        <circle cx="86" cy="88" r="11" fill="#ffd166"/>
        <circle cx="104" cy="78" r="11" fill="#6ee7b7"/>
        <circle cx="74" cy="64" r="11" fill="#56cfe1"/>
        <rect x="44" y="114" width="76" height="82" rx="18" fill="#ff2e74"/>
        <g class="knob-group" id="knob">
          <circle cx="82" cy="152" r="17" fill="#ffd166"/>
          <rect x="78" y="136" width="8" height="32" rx="3" fill="#fff4c2"/>
        </g>
        <rect x="64" y="176" width="36" height="18" rx="5" fill="#1a0922"/>
      </svg>
      <button class="coin-btn" id="dispenseBtn" type="button">🪙 Poner moneda</button>
    `;
    stage.appendChild(wrap);
    wrap.querySelector("#dispenseBtn").onclick = (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      const knob = wrap.querySelector("#knob");
      knob.classList.add("spin");
      setTimeout(() => {
        knob.classList.remove("spin");
        btn.disabled = false;
        showReveal("preocupada", "Cápsula liberada");
      }, 650);
    };
  }
}

document.querySelectorAll(".jar-card").forEach((btn) => {
  btn.onclick = () => {
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    mountGame(btn.dataset.mood);
  };
});
document.getElementById("closeModal").onclick = () => {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
};
document.getElementById("playAgainBtn").onclick = () => mountGame(currentMood);

let soundOn = false, timer = null;
const chord = [261.63, 329.63, 392.0, 493.88, 587.33];
document.getElementById("soundBtn").onclick = () => {
  const ctxAudio = ensureAudio();
  soundOn = !soundOn;
  document.getElementById("soundBtn").textContent = soundOn ? "♪ Melodía: On" : "♪ Melodía: Off";
  if (soundOn) {
    let step = 0;
    const play = () => {
      if (!soundOn) return;
      const osc = ctxAudio.createOscillator();
      const gain = ctxAudio.createGain();
      osc.type = "sine";
      osc.frequency.value = chord[step % chord.length];
      gain.gain.setValueAtTime(0.0001, ctxAudio.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.032, ctxAudio.currentTime + 0.4);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctxAudio.currentTime + 2.6);
      osc.connect(gain).connect(ctxAudio.destination);
      osc.start();
      osc.stop(ctxAudio.currentTime + 2.7);
      step++;
      timer = setTimeout(play, 1400);
    };
    play();
  } else {
    clearTimeout(timer);
  }
};

// Canvas visible también en móvil (corazón + flores + estrellas)
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let w = window.innerWidth, h = window.innerHeight, dpr = 1, opened = false, t0 = 0, heart = [];

function getHeartMetrics() {
  const narrow = w < 780;
  const cx = narrow ? w * 0.30 : w * 0.27;
  const cy = narrow ? Math.min(h * 0.26, 220) : h * 0.36;
  const scale = narrow ? Math.max(5.2, Math.min(w, h) * 0.0125) : Math.min(w, h) * 0.0155;
  return { narrow, cx, cy, scale };
}

function initHeart() {
  const { cx, cy, scale } = getHeartMetrics();
  const count = w < 780 ? 780 : 1300;
  heart = Array.from({ length: count }, (_, i) => {
    const t = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.08;
    const layer = Math.pow(Math.random(), 0.52);
    const hx = 16 * Math.pow(Math.sin(t), 3);
    const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    const tx = cx + hx * scale * layer;
    const ty = cy + hy * scale * layer;
    return {
      x: cx + (Math.random() - 0.5) * 180,
      y: cy + (Math.random() - 0.5) * 180,
      baseTx: tx,
      baseTy: ty,
      size: w < 780 ? 1.8 : 1.5 + Math.random() * 1.4,
      hue: Math.random() > 0.25 ? "255, 77, 141" : "255, 209, 102"
    };
  });
}

const resize = () => {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = window.innerWidth || document.documentElement.clientWidth || 390;
  h = window.innerHeight || document.documentElement.clientHeight || 844;
  canvas.width = Math.floor(w * dpr);
  canvas.height = Math.floor(h * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (opened) initHeart();
};
resize();
window.addEventListener("resize", resize);

const stars = Array.from({ length: 220 }, () => ({
  x: Math.random() * 2000, y: Math.random() * 1400,
  r: Math.random() * 1.7 + 0.4, tw: Math.random() * Math.PI * 2, sp: 0.015 + Math.random() * 0.025
}));

function drawFlower(x, y, scale, sway, angle) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(sway);
  ctx.strokeStyle = "#74c69d"; ctx.lineWidth = Math.max(1.8, 3.5 * scale);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 120 * scale); ctx.stroke();
  ctx.rotate(angle);
  for (let i = 0; i < 7; i++) {
    ctx.save(); ctx.rotate((i * Math.PI * 2) / 7);
    const grad = ctx.createRadialGradient(0, -10 * scale, 1.5, 0, -28 * scale, 36 * scale);
    grad.addColorStop(0, "#ffffff"); grad.addColorStop(0.5, "#ff7aa2"); grad.addColorStop(1, "#ff2e74");
    ctx.fillStyle = grad; ctx.beginPath();
    ctx.moveTo(0, 0); ctx.bezierCurveTo(-18 * scale, -16 * scale, -18 * scale, -46 * scale, 0, -54 * scale);
    ctx.bezierCurveTo(18 * scale, -46 * scale, 18 * scale, -16 * scale, 0, 0);
    ctx.fill(); ctx.restore();
  }
  ctx.fillStyle = "#ffd166"; ctx.beginPath(); ctx.arc(0, 0, Math.max(3.5, 9 * scale), 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

document.getElementById("openBtn").onclick = () => {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("page").classList.add("visible");
  opened = true;
  t0 = performance.now();
  initHeart();
};

function loop(now) {
  ctx.clearRect(0, 0, w, h);
  for (const s of stars) {
    s.tw += s.sp;
    const a = 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(s.tw));
    ctx.fillStyle = `rgba(255, 244, 250, ${a})`;
    ctx.beginPath(); ctx.arc(s.x % w, s.y % h, s.r, 0, Math.PI * 2); ctx.fill();
  }
  if (opened) {
    const elapsed = (now - t0) / 1000;
    const pulse = 1 + Math.sin(elapsed * 2.2) * 0.035;
    const { narrow, cx, cy } = getHeartMetrics();

    ctx.save();
    if (!narrow) ctx.globalCompositeOperation = "lighter";
    for (const p of heart) {
      const tx = cx + (p.baseTx - cx) * pulse;
      const ty = cy + (p.baseTy - cy) * pulse;
      p.x += (tx - p.x) * 0.08;
      p.y += (ty - p.y) * 0.08;
      ctx.fillStyle = `rgba(${p.hue}, 0.9)`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size * 0.72, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    const bloom = Math.min(1, elapsed / 1.6);
    const fx = narrow ? w * 0.77 : w * 0.73;
    const fy = narrow ? Math.min(h * 0.22, 190) : h * 0.32;
    const sc = narrow ? 0.45 : 0.9;
    const sway = Math.sin(elapsed * 1.2) * 0.06;
    drawFlower(fx - 34 * bloom * sc, fy + 14, 0.74 * bloom * sc, sway, 0.2);
    drawFlower(fx + 34 * bloom * sc, fy + 18, 0.7 * bloom * sc, -sway, -0.3);
    drawFlower(fx, fy - 24 * bloom * sc, 0.88 * bloom * sc, sway, 0.05);
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
