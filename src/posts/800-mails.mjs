// Article (not equity research): just title, standfirst and sections; the first section has no heading.
// ES is Rocío's text (2026-12-23) with the university anonymised; EN is the agent's translation.
import figures from './800-mails-figures.mjs';

export default {
  slug: '800-mails',
  kind: 'article',
  figures,
  // Where each drawing goes: [section, after paragraph], both from 0. Same in both languages.
  place: { pile: [0, 2], route: [1, 6], week: [2, 6], turns: [3, 2] },
  data: { publishedDate: '2026-12-23', updates: [] },
  en: {
    seo: {"title": "Nobody needed to read those 800 emails", "description": "How we automated thesis submissions and defence scheduling at a university, and what could not be automated.", "ogAlt": "Nobody needed to read those 800 emails. An article by Rocío Jacob."},
    kicker: "Article",
    title: "Nobody needed to read ",
    titleAccent: "those 800 emails",
    dek: "It looked like a speed problem. It was a question nobody had asked.",
    home: "Rocío Jacob",
    writing: "Writing",
    back: "Back to the portfolio",
    charts: {
      pile: {"title": "One envelope per email", "sub": "800 emails on the same day, and two people to read them.", "left": "800 emails", "right": "2 people"},
      route: {"title": "Two routes to the same list", "sub": "The first was repeated for every email. The second starts from what was already stored.", "before": "Before: by hand, email by email", "after": "Now: once, at the end of the day", "beforeSteps": ["Open the email", "Find the thesis in the system", "Write it in the spreadsheet", "Work out who they wrote it with", "Work out who the mentor is"], "afterSteps": ["Take the data already gathered", "Group repeated theses", "Update the spreadsheet", "The team confirms the groups"]},
      week: {"title": "How two calendars meet", "sub": "Illustrative example: one week with four slots a day.", "days": ["M", "T", "W", "T", "F"], "panels": ["1. The first replies", "2. The second replies", "3. Both agree"], "notes": ["Marks the ten slots that work.", "Sees the first one’s slots as dashed lines and marks their own.", "Four options are left to choose the date from."]},
      turns: {"title": "Who does what", "sub": "The system moves the data. The team decides.", "team": "Team", "system": "System", "steps": ["Builds the thesis list and suggests the groups", "Confirms the groups, chooses the examiners and uploads the thesis", "Writes to both examiners and compares their slots", "Chooses the date from those that match", "Books the defence and notifies the students"]}
    },
    sections: [
      { body: [
        "Think of the most repetitive task in your job. Have you ever asked whether it needed doing at all?",
        "At a university, the day thesis submissions close, eight hundred emails arrive. All at once, because everyone submits at the last minute.",
        "On the other side there were two people. They opened an email, logged into the system, checked that the thesis was there and wrote it down in a spreadsheet. Then they tried to work out who that student had written it with. Then who the mentor was. And they opened the next one.",
        "That was only the start. Once the list was ready, the hard part began: getting the examiners to agree on a day and a time. It was done by email, in threads that grew until someone gave in or nobody replied. Sometimes there was no agreement. Sometimes two defences ended up overlapping.",
        "It was a process full of errors, and none of them came from a lack of effort. It depended on two people copying hundreds of records correctly during the most pressured days of the year."
      ] },
      { h: "The data was already there", body: [
        "The obvious solution was to read the emails faster: a program that opened them, pulled out the names and filled in the spreadsheet. It would have worked, and it would have meant solving the wrong problem very well.",
        "I realised this while looking at something else. The university already gathered the data from its systems in one place. The thesis data was in there: who had submitted, what and when. What they were rebuilding email by email was already written down.",
        "The email was never the information. It was only the notice that the information existed.",
        "But data being stored doesn't mean it's ready to use. Before building anything, I sat down with the team and we checked, case by case, whether what the data said matched what they knew.",
        "That's where the first problem showed up. Two classmates submitted the same thesis, but one wrote the title with a hyphen and the other with an extra space. To a person it was obviously the same work. To a computer they were two.",
        "We made the grouping as accurate as possible. And since as accurate as possible isn't perfect, they are still the ones who confirm each group.",
        "Only then did we build the first part. At the end of each day, the spreadsheet updated itself, with the submitted theses and the groups already formed."
      ] },
      { h: "The hard part was agreeing", body: [
        "Gathering the data was the easy half. The other half was a people problem: two examiners with full calendars who had to pick the same time without seeing each other.",
        "In an email thread, everyone proposes blind. One offers Tuesday, the other replies that Thursday works, and it starts over.",
        "We changed the question. Instead of \"does Tuesday work for you?\", each examiner gets their theses, the work to read and the possible time slots, and marks the ones that work. We write to both at the same time.",
        "The detail I like most is small. When the first one replies, the second sees those dates as a suggestion: these already work for your colleague. Nobody has to pick them, but nobody is proposing blind any more.",
        "When both agree, the system checks that there is room at that time and that no examiner has to be at two defences at once. Overlapping defences no longer depend on someone noticing.",
        "And if they don't agree? Each one receives the other's slots and enters theirs again. That seemed enough, until one examiner kept answering with the same day, precisely the one their colleague could never make. The system asked again and they gave the same answer again.",
        "A person unblocked it, by telling them that day wasn't going to work. A rule came out of it: each examiner has to mark at least ten slots. What looked like an edge case was a badly asked question."
      ] },
      { h: "What we didn't automate", body: [
        "It would be neater to say the process now runs on its own. It doesn't.",
        "A person still chooses the examiners, someone who knows each one's interests. We didn't touch that. And there was something I couldn't solve: I never managed to get the thesis file out of the system. Someone on the team still has to find it and upload it by hand.",
        "So we designed around those limits. The team enters the examiners and marks \"ready to send\". They confirm the groups are right and upload the thesis. At the end, they choose the date from the options the examiners already agreed on. With that, the defence goes into the calendar and the students get the notice.",
        "They are few moments, and almost all of them involve a decision. Before, their job was moving data from one place to another. Now it is saying yes, or saying something is wrong."
      ] },
      { h: "After the first submission round", body: [
        "The process has now been through one real submission round. They didn't have to go through the emails, and they got back a huge amount of time. They were happy. What stayed with me most is that they didn't know this could be done.",
        "Not everything went as planned. Along the way, someone started asking the examiners for their availability on their own, as it had always been done. When the form reached one of them, they answered something very reasonable: they had already told a person.",
        "For them, the task was done. For the system, that examiner had never replied. We ended up entering their slots ourselves, by hand.",
        "There was nothing to fix in the system. A new process doesn't replace the old one the day it starts working. They live side by side for a while, and someone has to take care of whatever falls in between.",
        "The ones who complained were the examiners. Some had to come in on several different days, because when the date was chosen nobody saw that the examiner already had defences on another day.",
        "They were right. We had solved getting two people to agree on a time, but not making that time convenient for someone with several defences. That's next: the system should suggest grouping each examiner's defences into as few days as possible.",
        "I take it as a good sign. The complaints used to be about errors. Now they are about convenience."
      ] },
      { h: "The question before the solution", body: [
        "When someone shows me a manual process, my first instinct is still to think about how to make it faster. Now I try to ask something else: why does this step exist?",
        "Often the answer is that someone, long ago, needed a piece of data and didn't know it was already somewhere else. The step stayed, and a whole job grew around it.",
        "Eight hundred emails look like a speed problem. They were a question nobody had asked."
      ] }
    ]
  },
  es: {
    seo: {"title": "Nadie necesitaba leer esos 800 mails", "description": "Cómo automatizamos la entrega de tesis y la coordinación de defensas en una universidad, y lo que no se pudo automatizar.", "ogAlt": "Nadie necesitaba leer esos 800 mails. Artículo de Rocío Jacob."},
    kicker: "Artículo",
    title: "Nadie necesitaba leer ",
    titleAccent: "esos 800 mails",
    dek: "Parecía un problema de velocidad. Era una pregunta que nadie había hecho.",
    home: "Rocío Jacob",
    writing: "Escritos",
    back: "Volver al portfolio",
    charts: {
      pile: {"title": "Un sobre por cada mail", "sub": "800 mails el mismo día, y dos personas para leerlos.", "left": "800 mails", "right": "2 personas"},
      route: {"title": "Dos caminos hacia la misma lista", "sub": "El primero se repetía con cada mail. El segundo parte de lo que ya estaba guardado.", "before": "Antes: a mano, mail por mail", "after": "Ahora: una vez, al final del día", "beforeSteps": ["Abrir el mail", "Buscar la tesis en el sistema", "Anotarla en el Excel", "Descubrir con quién la hizo", "Descubrir quién es el mentor"], "afterSteps": ["Tomar los datos ya reunidos", "Agrupar las tesis repetidas", "Actualizar el Excel", "El equipo confirma los grupos"]},
      week: {"title": "Cómo se encuentran dos agendas", "sub": "Ejemplo ilustrativo: una semana con cuatro horarios por día.", "days": ["L", "M", "M", "J", "V"], "panels": ["1. Responde el primero", "2. Responde el segundo", "3. Los dos coinciden"], "notes": ["Marca los diez horarios que le sirven.", "Ve con línea punteada los del primero y marca los suyos.", "Quedan cuatro opciones para elegir la fecha."]},
      turns: {"title": "Quién hace qué", "sub": "El sistema mueve los datos. El equipo decide.", "team": "Equipo", "system": "Sistema", "steps": ["Arma la lista de tesis y propone los grupos", "Confirma los grupos, elige los jurados y sube la tesis", "Escribe a los dos jurados y cruza sus horarios", "Elige la fecha entre las que coinciden", "Agenda la defensa y avisa a los alumnos"]}
    },
    sections: [
      { body: [
        "Pensá en la tarea más repetitiva de tu trabajo. ¿Alguna vez te preguntaste si hacía falta?",
        "En una universidad, el día que cierra la entrega de tesis llegan ochocientos mails. Todos juntos, porque todos entregan a último momento.",
        "Del otro lado había dos personas. Abrían un mail, entraban al sistema, confirmaban que la tesis estuviera y la anotaban en un Excel. Después trataban de descubrir con quién la había hecho ese alumno. Después, quién era el mentor. Y abrían el siguiente.",
        "Eso era solo el principio. Con la lista armada empezaba lo difícil: conseguir que los jurados coincidieran en un día y una hora. Se hacía por mail, en cadenas que crecían hasta que alguien cedía o nadie contestaba. A veces no había acuerdo. A veces dos defensas terminaban encimadas.",
        "Era un proceso lleno de errores, y ninguno era por falta de esfuerzo. Dependía de que dos personas copiaran bien cientos de datos en los días de más presión del año."
      ] },
      { h: "El dato ya estaba", body: [
        "La solución obvia era leer los mails más rápido: un programa que los abriera, sacara los nombres y llenara el Excel. Habría funcionado, y habría sido resolver muy bien el problema equivocado.",
        "Me di cuenta revisando otra cosa. La universidad ya reunía los datos de sus sistemas en un mismo lugar. Entre esos datos estaban los de las tesis: quién había entregado, qué y cuándo. Lo que ellas reconstruían mail por mail ya estaba escrito.",
        "El mail nunca fue la información. Era apenas el aviso de que la información existía.",
        "Pero que un dato esté guardado no quiere decir que esté listo para usarse. Antes de construir nada me junté con el equipo y revisamos, caso por caso, si lo que decían los datos era lo que ellas sabían.",
        "Ahí apareció el primer problema. Dos compañeros entregaban la misma tesis, pero uno escribía el título con un guion y el otro con un espacio de más. Para una persona era obvio que era el mismo trabajo. Para una computadora eran dos.",
        "Hicimos que la agrupación fuera lo más precisa posible. Y como lo más precisa posible no es perfecta, las que confirman cada grupo siguen siendo ellas.",
        "Recién entonces armamos la primera parte. Al final de cada día, el Excel se actualizaba solo, con las tesis entregadas y los grupos ya formados."
      ] },
      { h: "Lo difícil era ponerse de acuerdo", body: [
        "Juntar los datos era la mitad fácil. La otra mitad era un problema de personas: dos jurados con agendas llenas que tenían que elegir la misma hora sin verse.",
        "En una cadena de mails, cada uno propone a ciegas. Uno ofrece el martes, el otro contesta que puede el jueves, y vuelta a empezar.",
        "Cambiamos la pregunta. En vez de \"¿te sirve el martes?\", cada jurado recibe sus tesis, los trabajos para leer y los horarios posibles, y marca los que le sirven. Les escribimos a los dos al mismo tiempo.",
        "El detalle que más me gusta es chico. Cuando el primero responde, el segundo ve esas fechas como sugerencia: estas ya le sirven a tu colega. Nadie lo obliga a elegirlas, pero ya no propone a ciegas.",
        "Cuando los dos coinciden, el sistema revisa que haya lugar en ese horario y que ningún jurado tenga que estar en dos defensas a la vez. Las tesis encimadas dejaron de depender de que alguien se diera cuenta.",
        "¿Y si no coinciden? Cada uno recibe los horarios del otro y vuelve a cargar los suyos. Parecía suficiente, hasta que un jurado contestó siempre el mismo día, justo el que su colega no podía nunca. El sistema volvía a preguntar y él volvía a responder lo mismo.",
        "Eso lo destrabó una persona, avisándole que ese día no iba a funcionar. De ahí salió una regla: cada jurado tiene que marcar por lo menos diez horarios. Lo que parecía un caso raro era una pregunta mal hecha."
      ] },
      { h: "Lo que no automatizamos", body: [
        "Sería más prolijo contar que el proceso ahora corre solo. No es así.",
        "A los jurados los sigue eligiendo una persona, que conoce los intereses de cada uno. Eso no lo tocamos. Y hubo algo que no pude resolver: nunca logré sacar del sistema el archivo de la tesis. Alguien del equipo todavía tiene que buscarlo y subirlo a mano.",
        "Entonces diseñamos alrededor de esos límites. El equipo carga los jurados y marca \"listo para enviar\". Confirma que los grupos estén bien y sube la tesis. Al final, elige la fecha entre las opciones en las que los jurados ya coincidieron. Con eso, la defensa queda en el calendario y los alumnos reciben el aviso.",
        "Son pocos momentos, y en casi todos hay una decisión. Antes, su trabajo era mover datos de un lugar a otro. Ahora es decir que sí, o decir que algo está mal."
      ] },
      { h: "Después de la primera entrega", body: [
        "El proceso ya pasó por una entrega real. Ellas no tuvieron que revisar los mails, y recuperaron muchísimo tiempo. Estaban felices. Lo que más me quedó es que no sabían que eso se podía hacer.",
        "No todo salió como lo habíamos pensado. En el medio, alguien empezó a preguntarles los horarios a los jurados por su cuenta, como se había hecho siempre. Cuando a uno de ellos le llegó el formulario, contestó algo muy razonable: ya se los había dicho a una persona.",
        "Para él, el trámite estaba hecho. Para el sistema, ese jurado nunca había respondido. Terminamos cargando sus horarios nosotras, a mano.",
        "No había nada que arreglar en el sistema. Un proceso nuevo no reemplaza al viejo el día que empieza a funcionar. Durante un tiempo conviven, y alguien tiene que hacerse cargo de lo que cae en el medio.",
        "Los que se quejaron fueron los jurados. Algunos tuvieron que venir varios días distintos, porque al elegir la fecha nadie vio que ese jurado ya tenía defensas otro día.",
        "Tenían razón. Habíamos resuelto que dos personas coincidieran en una hora, pero no que esa hora fuera cómoda para quien tenía varias defensas. Es lo próximo: que el sistema sugiera juntar las defensas de cada jurado en la menor cantidad de días.",
        "Me parece una buena señal. Antes las quejas eran por errores. Ahora son por comodidad."
      ] },
      { h: "La pregunta antes de la solución", body: [
        "Cuando alguien me muestra un proceso manual, mi primer impulso sigue siendo pensar cómo hacerlo más rápido. Ahora intento preguntar otra cosa: ¿por qué existe este paso?",
        "Muchas veces la respuesta es que alguien, hace tiempo, necesitó un dato y no sabía que ya estaba en otro lado. El paso quedó, y a su alrededor creció un trabajo entero.",
        "Ochocientos mails parecen un problema de velocidad. Eran una pregunta que nadie había hecho."
      ] }
    ]
  }
};
