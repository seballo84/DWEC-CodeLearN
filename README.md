# CodeLearN

## Mi idea:

En este proyecto se va a diseñar una plataforma web como servicio de visualización de cursos de aprendizaje sobre programación.
La idea nace de la necesidad de consumir cursos en diferentes plataformas orientados a la programación, debido a que existen multitud de lenguajes y herramientas que se usan a día de hoy.

Los diferentes lenguajes de programación, el manejo de contenedores (Docker), el control de versiones con Git y GitHub, el despliegue en la nube, el manejo de diversos frameworks (como Angular o Laravel) y la gestión de APIs son conceptos fundamentales que hay que dominar. Todo es tan amplio que muchas veces andamos perdidos entre multitud de vídeos en internet que no atacan los fundamentos orientados a los estudiantes de DAW o DAM.
Debido al consumo de estos cursos por mi parte, quería devolverle mis conocimientos a la programación dándole un homenaje a esta y creando mi propia plataforma de cursos para demostrar lo aprendido en este camino.

Este README sirve también para expresar diferentes cuestiones que he tenido a lo largo de la investigación de cómo diseñar este sitio web. A modo de diario, iré recopilando los mejores momentos en el diseño de esta página web, ya que la toma de decisiones no ha sido fácil al realizar mi primer proyecto de esta magnitud.

## Diseño y Experiencia de usuario (UX):

El diseño de la página principal está pensado para que, nada más llegar, el visitante del sitio tenga una idea general de la temática de la página. Es una página poco sobrecargada y con diferentes formas y detalles que te llevan a la acción de ponerte en contacto, darte de alta como usuario o ver los cursos disponibles en el sitio web.

Esta tiene un navbar y un footer que se ha integrado como layout durante muchas páginas que te acompañaran al visitar el sitio.
La pagina principal cuenta con un espacio para mostrar los cursos mejor valorados por los clientes, los cuales podrán valorar los cursos solo si los han adquirido. Tras esta sección, el diseño se apoya en una combinación de fotografías y bloques de contenido donde se detalla que se ofrece en la web, y esta oriendtado a prque un potencial cliente deneria de escoger esta plataforma para formarse en CodeLearN.

Tenemos una sección de registro y otra de login ubicados en el navbar, las cuales no usan el layout anterior, ya que estas prescinden de los elementos navbar y footer, centrando toda la atención en el formulario. Estas secciones disponen de un botón "X" para cerrar lo que se está haciendo al momento y volver a la página previa en la que se estaba. Si el usuario se encontraba en la página de Cursos, volverá a Cursos; si estaba en la Página de Detalle de un curso, si cierra la ventana regresará a ese detalle; y si se encontraba en la Página de Inicio, volverá al inicio. Con esto se busca que la navegación sea fluida y que el usuario no pierda el hilo de lo que estaba consultando antes de decidir loguearse o registrarse.
Se ha creado una zona de Administración la cual contiene su propio layout; esta tendrá un panel a la izquierda desde el cual se podrán gestionar diferentes aspectos del sitio web. Como todavía está en desarrollo, no puedo detallar más aquí de momento, pero volveré a actualizarlo conforme avance.
Al momento de hacer login, dependiendo del rol que tengas, accederás a esta zona de administración o no. La idea es que los usuarios puedan acceder a su propio panel de cursos adquiridos para visualizar su contenido, mientras que los administradores podrán acceder a la gestión del sitio web para realizar operaciones Create Read Update Delete sobre los cursos, usuarios y permisos. Más adelante modificaré esta sección conforme se avance o no en el proyecto.

Cuando accedemos a un curso específico, podemos ver los detalles del mismo y el listado de lecciones que lo componen. Además, se incluye un vídeo de presentación que muestra la temática del curso. Aunque actualmente las lecciones son de muestra y los vídeos están enlazados desde YouTube, la idea es incorporar más adelante material propio y genuino para cada formación.
Todo el contenido actual se presenta a modo informativo para demostrar el potencial de la plataforma y cómo se comportaría en un entorno real con diferentes temáticas. El objetivo es que la experiencia sea lo más realista posible, simulando un producto final listo para su uso.

## Esquemas de diseño:

### Página inicial - Home
![Diseño Página Inicial](../disenyo-preliminar/pagina-inicio.svg)

### Página cursos
![Diseño Página Cursos](../disenyo-preliminar/pagina-cursos.svg)

### Formulario inicio sesión
![Diseño Formulario Inicio Sesión](../disenyo-preliminar/formulario-inicio-sesion.svg)

### Formulario registro usuario
![Diseño Formulario REgistro Usuario](../disenyo-preliminar/formulario-registro.svg)

### Página CRUD administración
![Diseño Página Administración](../disenyo-preliminar/pagina-administracion.svg)


## Diario y Decisiones:

### El nombre del proyecto 

Me vino muy rápido a la cabeza Code y Learn.  En inglés, cuando dices "Code!" estás dando una orden: "¡Programa!, como el comando code . que usas en la terminal para abrir Visual Studio Code. Y "Learn" que es "Aprende".

### Instalación Angular y TailwindCSS
El proyecto nació en el PC del instituto. Al iniciar la instalación de Angular, lo hice de forma manual para decidir más adelante qué librerías de diseño utilizar (si Tailwind, Bootstrap, ambas o ninguna). El problema fue que no conseguía una instalación funcional de Tailwind CSS; no se instalaban las dependencias necesarias y el diseño no cargaba.
Al llegar a casa, continué haciendo pruebas en mi PC, pero al ver que las rutas seguían fallando y tenía poco trabajo realizado, tomé la decisión de borrar todo el proyecto y empezar de cero. Realicé una instalación limpia de Angular integrando Tailwind desde el asistente de instalación. De esta forma, corregí de raíz los fallos de configuración y las rutas que daban problemas, asegurando una base sólida para todo lo que vendría después.

### Creación del navbar
Quería un navbar al cual se le aplicaran clases de Tailwind. Mi idea era situar el logo a la izquierda (que en un principio fueron simplemente las letras de CodeLearN) y a la derecha situar los botones de interacción, con el texto de registro y de login para facilitar el acceso al usuario desde cualquier punto de la cabecera.

### Creación del logo y Branding Corporativo
Una vez definido el nombre, el siguiente reto fue la identidad visual. No quería una imagen estática que se pixelara al redimensionar, así que opté por un logotipo en formato SVG integrado directamente en el código. Esto me permitió controlar matemáticamente la distribución de las letras y aplicar las clases de diseño de forma nativa.
Para la paleta de colores, utilicé la herramienta Coolors.co buscando un contraste que transmitiera profesionalidad y tecnología. Elegí tres tonos principales: Carbón (#36454F) para el cuerpo del texto, aportando la elegancia de una consola de comandos; Cobalto (#0047AB) para representar la fuerza y la estructura del código; y Esmeralda (#50C878) como el color del aprendizaje y el crecimiento. Esta combinación ayuda a jerarquizar visualmente el nombre de la plataforma.

### La lógica de navegación
Uno de los puntos donde más tiempo invertí fue en la experiencia de usuario al entrar y salir de las zonas de acceso. Al principio, el Login y el Registro eran componentes que simplemente cargaban, pero detecté un problema: si un usuario saltaba de Login a Registro y pulsaba la "X" para cerrar, el sistema lo devolvía al paso anterior del bucle, atrapándolo en la zona de autenticación.
Para solucionar esto, implementé un NavigationService. La lógica consiste en que el sistema escucha las rutas y guarda siempre la última página visitada que no sea de login o registro. Así, al pulsar la "X", el usuario siempre sale del entorno de autenticación y regresa exactamente a donde estaba, ya fuera la Home o el catálogo de cursos.

### Evolución hacia diferentes Layouts
A medida que la web crecía, me enfrenté al dilema de la interfaz: cómo hacer que el Registro fuera una página limpia mientras que el resto de la web mantuviera el Navbar y el Footer. En lugar de usar lógicas de visibilidad complejas para ocultar elementos, opté por una arquitectura de Layouts en el sistema de rutas de Angular.
Creé un MainLayout que contiene el marco general de la web y un AuthLayout para las páginas de acceso. De esta forma, es la propia ruta la que decide qué marco usar. Esto proporciona un acabado mucho más profesional, evita parpadeos visuales al navegar y facilita enormemente el mantenimiento del código a largo plazo.

### Modularización de la Home y creación del Footer
Decidí construir la página Home de forma que se le pudieran añadir o quitar componentes y así poder adaptarse en un futuro. Al modularizarla, también se me permite reutilizar secciones en otras secciones.
En este punto también diseñé el Footer. No quería que fuera un simple pie de página, así que le añadí secciones de contenido generalista, enlaces de contacto y una zona de preguntas frecuentes (FAQ). El objetivo era que cualquier parte de la web, incluso el final de la misma, transmitiera la sensación de ser una plataforma real.

### Rutas dinámicas
Al llegar al catálogo de cursos, me planteé cómo gestionar la información de cada uno de ellos. Crear una página manual para cada curso no era una opción escalable. Por ello, configuré el sistema de rutas para que aceptara parámetros dinámicos mediante el uso de dos puntos seguido del id.
A través de esta técnica, conseguí que una sola página de detalle de curso fuera capaz de mostrar el contenido de cualquier formación de forma automática. Al entrar en un curso, el componente captura ese identificador de la URL y filtra la información necesaria de los datos. Esto me permitió pasar de una web estática a una aplicación dinámica capaz de gestionar cualquier número de cursos usando el mismo código de front-end.

### Definición de interfaces y contratos de datos
El siguiente paso fue definir cómo viajaría la información en la plataforma. Por eso se crearon interfaces específicas como course-interface.ts y lesson-interface.ts.
Definir qué campos son obligatorios (como el id, el título o el precio) y cuáles son opcionales me permitió asegurar que el resto de componentes no fallaran al intentar leer información inexistente. Es el primer paso para garantizar que, cuando conectemos una base de datos real, el intercambio de información sea seguro y predecible.

### Relación Curso-Lección
Me enfrenté a la duda de si meter todas las lecciones dentro de cada objeto curso o separarlas. Después de debatir y leer, decidí que lo mejor era tratar las lecciones como si fueran de una tabla independiente en la base de datos, ya que como siempre esto es lo mas escalable a futuro.
Creé un archivo de datos independiente para las lecciones donde cada una tiene un identificador que apunta al id de su curso correspondiente. En el componente de detalle, implementé una lógica de filtrado que busca y muestra solo las lecciones que coinciden con el curso que el usuario está visitando. Esta decisión mejora drásticamente el rendimiento de la web, ya que no cargamos toda la información de golpe, sino solo la que el usuario necesita ver en cada momento.

### Integración multimedia y seguridad con DomSanitizer
Para que la experiencia de uso fuera real, decidí integrar vídeos de presentación de YouTube en cada curso. Sin embargo, me encontré con un bloqueo de seguridad de Angular: el framework detectaba las URL dinámicas de los vídeos como una posible amenaza de seguridad (ataques XSS) y bloqueaba los reproductores.
Para solucionar esto, tuve que profundizar en el uso de DomSanitizer. Implementé una lógica en el componente de detalle que "limpia" y marca como seguras las direcciones de los vídeos antes de pasarlas al navegador. Gracias a esto, la plataforma puede mostrar videos dinámicos de forma segura, permitiendo que el usuario vea una vista previa del contenido antes de decidirse por una formación.

### Reestructuración hacia una arquitectura profesional
A medida que el proyecto se acercaba a la fase de administración, la estructura de carpetas inicial empezó a quedarse pequeña. Tras investigar estándares de la industria, tomé la decisión de realizar una refactorización profunda para organizar el código en tres grandes pilares: Core, Shared y Features.
En Core ubiqué los servicios y la lógica global; en Shared, los componentes que se repiten en toda la web (como las tarjetas o el buscador); y en Features, dividí la aplicación en "mundos" (Public, Auth y la futura Admin). Esta estructura, aunque más compleja de organizar al principio, permite que el proyecto sea escalable y que el día de mañana el panel de administrador pueda crecer sin afectar a la zona pública de alumnos.


### Creación del Dashboard de Administración
Con la zona pública estabilizada, el siguiente gran hito fue la creación del panel de control o Dashboard. Aquí el reto fue diseñar una interfaz totalmente distinta, centrada en la eficiencia del administrador. Implementé un Sidebar lateral y un Header independiente, creando un entorno de trabajo limpio para la gestión de contenidos.
En esta sección, la arquitectura de rutas volvió a ser clave. Utilicé rutas hijas para que, al navegar por las diferentes opciones del panel (como la gestión de cursos o usuarios), el Sidebar se mantuviera estático. Esto proporciona una experiencia de aplicación de escritorio, donde la navegación es instantánea y el administrador nunca pierde el contexto de dónde se encuentra.
### Transición de Mocks a Servidor JSON Server
Este fue uno de los saltos técnicos más importantes del proyecto. Hasta ese momento, la web leía archivos de texto fijos (Mocks). Para que la plataforma fuera realmente funcional, necesitaba que los cambios (crear o borrar cursos) se guardaran de verdad. Implementé JSON Server para simular una API profesional y empecé a usar el HttpClient de Angular.
Este cambio convirtió la web en una aplicación dinámica. Los datos ya no están "atados" al código, sino que viven en un archivo externo (db.json) que actúa como base de datos. Aprendí a gestionar peticiones HTTP (GET, POST, DELETE) y a trabajar con Observables, entendiendo que ahora el código debe "esperar" a que el servidor responda antes de pintar la información en pantalla.

### El reto del modo Zoneless y la detección de cambios
Al conectar el servidor, me encontré con un problema inesperado: los cursos no aparecían en pantalla hasta que hacía clic en alguna parte de la web. Descubrí que el proyecto estaba funcionando en modo Zoneless (sin la librería Zone.js), una de las características más modernas de Angular 18/19 que mejora el rendimiento pero exige más control por parte del desarrollador.
Para solucionar esto, tuve que aprender a usar ChangeDetectorRef. Implementé llamadas manuales a detectChanges() dentro de las suscripciones a los datos del servidor. Con esto, le doy una orden directa a Angular: "Los datos ya han llegado desde la API, actualiza el HTML ahora mismo". Fue una lección avanzada sobre cómo funciona internamente el motor de renderizado de Angular.

### Lógica de la Papelera de Reciclaje
Para la función de eliminar cursos, no quería un borrado definitivo inmediato, algo que sería peligroso en un entorno real. Diseñé un sistema de "Movimiento de Datos" entre tablas del servidor. Cuando el administrador borra un curso, este desaparece de la tabla de cursos activos y se inyecta automáticamente en una tabla de papelera.
Implementé funciones de restauración y vaciado definitivo. Esto implicó coordinar varias peticiones al servidor: primero borrar de un sitio y luego escribir en otro. Es una lógica que emula el comportamiento de sistemas profesionales y garantiza que la información siempre pueda ser recuperada en caso de error, añadiendo una capa de seguridad crítica a la gestión del sitio.

### El tipado de IDs numéricos (number) frente a cadenas (string)
Un detalle técnico que me obligó a refactorizar parte del código fue el comportamiento de la base de datos al crear nuevos cursos. Mientras que mis datos iniciales usaban identificadores numéricos, el servidor empezó a generar IDs en formato de texto (string). Esto provocó errores de compilación porque mi interfaz inicial solo aceptaba números.
La solución fue evolucionar la interfaz Course para que el campo id fuera de tipo "number | string". Tuve que revisar todas las funciones de filtrado y búsqueda para asegurar que la comparación entre identificadores funcionara correctamente sin importar su formato. Fue un ejercicio de adaptabilidad que me enseñó la importancia de crear interfaces flexibles cuando trabajamos con servicios externos que no controlamos totalmente.

### Lógica de acceso y redirección por roles
Uno de los últimos retos en el desarrollo del Front-end fue implementar un sistema de acceso que no solo validara al usuario, sino que lo enviara al lugar correcto según su perfil. Programé una lógica de redirección inteligente: si el sistema detecta que el usuario tiene el rol de administrador, lo envía directamente al Dashboard de gestión; si es un alumno, lo redirige al catálogo de cursos.
Este paso fue crítico para la usabilidad. No quería que el administrador tuviera que buscar el panel de control manualmente, ni que un usuario normal pudiera ver enlaces a la zona de gestión. Es el primer nivel de seguridad de la aplicación, asegurando que cada tipo de usuario aterrice en la interfaz diseñada específicamente para sus necesidades nada más iniciar sesión.

### El desafío del despliegue en un servidor real (VPS)
En lugar de optar por soluciones automáticas y sencillas como Firebase, Supabase, decidí enfrentarme a un despliegue profesional en un VPS de Arsys. Esto me obligó a salir del entorno seguro de Angular y aprender a configurar la administración del VPS con sistema Linux. Tuve que gestionar permisos de carpetas, configurar el Firewall de Ubuntu y las directivas de Apache.
Uno de los momentos de mayor aprendizaje fue solucionar un error "403 Forbidden". Descubrí que el servidor no encontraba la aplicación porque el DocumentRoot apuntaba a una carpeta incorrecta. Corregir estas configuraciones a mano me dio una visión global de cómo se sirve una aplicación web en el mundo real, entendiendo que el trabajo del desarrollador no termina cuando el código funciona en su propio ordenador.

### Formateo de datos y el uso de Pipes
Para que la plataforma tuviera un acabado comercial, presté mucha atención a cómo se mostraba la información económica. En lugar de escribir el símbolo del euro manualmente en cada sitio, implementé el CurrencyPipe de Angular en todos los componentes que muestran precios.
Este detalle, aunque parece pequeño, es fundamental para la mantenibilidad. Usar pipes de transformación me permite asegurar que todos los precios de la web sigan el mismo de forma automática. Esto, facilita la internacionalización del proyecto, ya que el formato de moneda se gestiona desde un único punto centralizado.


## Opinión personal
Realizar un proyecto así me ha aportado una visión general de lo que es una aplicación web real y me ha hecho entender, por fin, qué significa que algo sea "escalable". Desde el principio, mi mayor inquietud fue hacer las cosas de la manera más profesional posible, incluso con los pocos conocimientos que tenía sobre Angular al empezar.
Me ha dado mucha satisfacción ver cómo mi cabeza ha sido capaz de estructurar todo el sistema para poder plasmarlo en código. En este proceso, he tenido muchas consultas y "debates" con inteligencias artificiales como Gemini y AI Studio; me han servido para contrastar ideas y resolver dudas cuando me sentía atascado, intentando siempre que la solución que aplicáramos fuera lo más parecida posible a cómo se trabaja en el mundo real.
## Conclusiones
Este proyecto es una demostración de lo que se puede llegar a crear y de cuánto puede crecer una idea en el futuro. Me gusta mucho el resultado y, sobre todo, todo lo que me ha obligado a aprender por el camino. Tengo claro que la mejor forma de mejorar es enfrentarse a proyectos en entornos reales; cuantos más haga, mejor me saldrán los siguientes.

## Posible trabajo futuro
Mi idea es seguir evolucionando la plataforma para que deje de ser un prototipo y se convierta en una herramienta real. Estos son los puntos que tengo en mente para ampliar:
-	Permitir al usuario ordenar el catálogo por nombre, precio (menor a mayor), fecha de publicación o categorías específicas.
-	Crear una interfaz en el panel de administración para poder añadir, editar y reordenar las lecciones dentro de cada curso de forma visual.
-	Migrar todo el backend de JSON Server a una API robusta en Laravel para gestionar usuarios, cursos y permisos de forma segura.
-	Diseñar un panel de control donde el usuario pueda ver sus cursos comprados, sus facturas y editar su perfil.
-	Implementar una barra de progreso para que el alumno sepa qué lecciones ha completado y cuánto le falta para terminar un curso.
-	Integrar un entorno de pruebas (sandbox) de PayPal o Stripe para simular la compra real de las formaciones.
-	Permitir que los alumnos dejen reseñas y puntuaciones con estrellas en los cursos que han completado para ayudar a otros usuarios.
-	Configurar un servidor de correo para enviar mensajes de bienvenida, confirmaciones de compra y recuperación de contraseñas.
-	Añadir una función para que los usuarios puedan guardar los cursos que les interesan para comprarlos más tarde.
-	Implementar un sistema de autenticación real con tokens (JWT) y proteger las rutas para que nadie pueda entrar al panel de administración sin permisos.

