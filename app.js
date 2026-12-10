(() => {
  "use strict";

  function obtenerFechaISO(diasExtra) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + diasExtra);
    const anio = fecha.getFullYear();
    const mes = String(fecha.getMonth() + 1).padStart(2, "0");
    const dia = String(fecha.getDate()).padStart(2, "0");
    return `${anio}-${mes}-${dia}`;
  }

  const HOY = obtenerFechaISO(0);
  const MANANA = obtenerFechaISO(1);

  const salas = [
    {
      codigo: "SAL-01",
      capacidad: "Individual con luz regulable",
      franjas: [
        { horario: "09:00 - 11:00", ocupacion: 45 },
        { horario: "11:00 - 13:00", ocupacion: 75 },
        { horario: "15:00 - 17:00", ocupacion: 35 }
      ]
    },
    {
      codigo: "SAL-02",
      capacidad: "Hasta 2 personas con pizarra",
      franjas: [
        { horario: "08:00 - 10:00", ocupacion: 50 },
        { horario: "12:00 - 14:00", ocupacion: 80 },
        { horario: "16:00 - 18:00", ocupacion: 20 }
      ]
    },
    {
      codigo: "SAL-03",
      capacidad: "Grupal para 4 personas, accesible para silla de ruedas",
      franjas: [
        { horario: "10:00 - 12:00", ocupacion: 60 },
        { horario: "14:00 - 16:00", ocupacion: 90 },
        { horario: "17:00 - 19:00", ocupacion: 15 }
      ]
    }
  ];

  const libros = [
    {
      id: "LIB-01",
      nombre: "Introducción al Derecho Civil",
      autor: "Carlos Ramírez",
      editorial: "Editorial Andina",
      disponibleDesde: HOY
    },
    {
      id: "LIB-02",
      nombre: "Estructuras de Datos y Algoritmos",
      autor: "Sofía Huerta",
      editorial: "Editorial Horizonte",
      disponibleDesde: HOY
    },
    {
      id: "LIB-03",
      nombre: "Psicología del Aprendizaje",
      autor: "Andrés Villalobos",
      editorial: "Editorial Sur",
      disponibleDesde: MANANA
    },
    {
      id: "LIB-04",
      nombre: "Estadística para Ciencias Sociales",
      autor: "Marta Delgado",
      editorial: "Editorial Andina",
      disponibleDesde: MANANA
    }
  ];

  const talleres = [
    {
      id: "TAL-01",
      nombre: "Club de Lectura",
      horario: "Martes 10:00 a 11:30",
      profesor: "Prof. Elena Morales",
      foto: "https://placehold.co/80x80",
      cupos: 6,
      inscrito: false
    },
    {
      id: "TAL-02",
      nombre: "Computación Básica",
      horario: "Jueves 09:30 a 11:00",
      profesor: "Prof. Jorge Salgado",
      foto: "https://placehold.co/80x80",
      cupos: 4,
      inscrito: false
    },
    {
      id: "TAL-03",
      nombre: "Manualidades",
      horario: "Miércoles 16:00 a 17:30",
      profesor: "Prof. Carmen Delgado",
      foto: "https://placehold.co/80x80",
      cupos: 8,
      inscrito: false
    },
    {
      id: "TAL-04",
      nombre: "Memoria y Escritura",
      horario: "Viernes 10:00 a 11:30",
      profesor: "Prof. Arturo Benítez",
      foto: "https://placehold.co/80x80",
      cupos: 5,
      inscrito: false
    }
  ];

  const actividadesInfantiles = [
    {
      id: "ACT-01",
      nombre: "Cuentacuentos \"El zorro curioso\"",
      edad: "3 a 5 años",
      dia: "Sábado",
      hora: "10:00",
      cupos: 12
    },
    {
      id: "ACT-02",
      nombre: "Taller de Plastilina",
      edad: "3 a 5 años",
      dia: "Sábado",
      hora: "11:30",
      cupos: 10
    },
    {
      id: "ACT-03",
      nombre: "Taller de Dibujo",
      edad: "6 a 8 años",
      dia: "Sábado",
      hora: "11:30",
      cupos: 10
    },
    {
      id: "ACT-04",
      nombre: "Club de Ciencia",
      edad: "9 a 12 años",
      dia: "Sábado",
      hora: "15:00",
      cupos: 8
    }
  ];

  const baseConocimientoIA = [
    {
      palabras: ["sala", "reservo", "reservar una sala", "estudio"],
      respuesta: "Para reservar una sala, entra a la pantalla Estudiantes, selecciona Salas de estudio, escoge la fecha, elige un horario libre y pulsa Reservar."
    },
    {
      palabras: ["taller", "talleres", "adulto", "mayores"],
      respuesta: "Tenemos cuatro talleres gratuitos: Club de Lectura, Computación Básica, Manualidades y Memoria y Escritura. Puedes ver sus horarios en la pantalla Adultos mayores."
    },
    {
      palabras: ["cuantos libros", "cuántos libros", "libro", "libros"],
      respuesta: "Puedes reservar hasta 3 libros por día con tu carné de BiblioMiraflores. La disponibilidad por fecha se consulta en la pantalla Estudiantes."
    },
    {
      palabras: ["horario", "abierto", "hora"],
      respuesta: "La Biblioteca Municipal de Miraflores atiende de lunes a sábado de 08:00 a 20:00."
    }
  ];

  const estado = {
    pantallaActiva: "estudiantes",
    tipoEstudiante: "libros",
    fechaSeleccionada: HOY,
    horariosElegidos: {},
    salasReservadas: {},
    librosReservados: {},
    indiceSugerencia: 0,
    sugerenciaRechazada: false,
    edadSeleccionada: "3 a 5 años",
    actividadFormularioAbierto: null,
    velocidadVoz: 1,
    botonVozActivo: null
  };

  const dom = {
    navBtns: document.querySelectorAll(".nav-btn"),
    pantallas: {
      estudiantes: document.getElementById("vista-estudiantes"),
      adultos: document.getElementById("vista-adultos"),
      familias: document.getElementById("vista-familias")
    },
    btnsTipo: document.querySelectorAll(".btn-tipo"),
    inputFecha: document.getElementById("input-fecha"),
    resumenEstudiantes: document.getElementById("resumen-estudiantes"),
    cajaSugerencia: document.getElementById("caja-ia-sugerencia"),
    textoSugerencia: document.getElementById("texto-ia-sugerencia"),
    botonesSugerencia: document.getElementById("botones-ia-sugerencia"),
    btnIaAceptar: document.getElementById("btn-ia-aceptar"),
    btnIaOtra: document.getElementById("btn-ia-otra"),
    btnIaRechazar: document.getElementById("btn-ia-rechazar"),
    confirmacionEstudiantes: document.getElementById("confirmacion-estudiantes"),
    gridEstudiantes: document.getElementById("grid-estudiantes"),
    confirmacionAdultos: document.getElementById("confirmacion-adultos"),
    gridTalleres: document.getElementById("grid-talleres"),
    btnsEdad: document.querySelectorAll(".btn-edad"),
    confirmacionFamilias: document.getElementById("confirmacion-familias"),
    listaActividades: document.getElementById("lista-actividades"),
    btnsSugerencia: document.querySelectorAll(".btn-sugerencia"),
    formAsistente: document.getElementById("form-asistente"),
    inputPregunta: document.getElementById("input-pregunta"),
    errorAsistente: document.getElementById("error-asistente"),
    respuestaAsistente: document.getElementById("respuesta-asistente"),
    btnsEscuchar: document.querySelectorAll(".btn-escuchar")
  };

  function detenerLecturaVoz() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    if (estado.botonVozActivo) {
      estado.botonVozActivo.textContent = "Escuchar";
      const contenedor = estado.botonVozActivo.parentElement;
      const selector = contenedor.querySelector(".selector-velocidad");
      if (selector) {
        selector.hidden = true;
      }
      estado.botonVozActivo = null;
    }
  }

  function iniciarLecturaVoz(boton) {
    const bloque = boton.closest(".bloque-ayuda");
    const mensajeVoz = bloque.querySelector(".mensaje-voz");
    const selector = bloque.querySelector(".selector-velocidad");
    const textoEl = document.getElementById(boton.dataset.textoId);

    if (!("speechSynthesis" in window)) {
      mensajeVoz.textContent = "Tu navegador no admite lectura en voz alta.";
      mensajeVoz.hidden = false;
      return;
    }

    if (estado.botonVozActivo === boton) {
      detenerLecturaVoz();
      return;
    }

    detenerLecturaVoz();
    mensajeVoz.hidden = true;

    const locucion = new SpeechSynthesisUtterance(textoEl.textContent.trim());
    locucion.lang = "es-ES";
    locucion.rate = estado.velocidadVoz;

    estado.botonVozActivo = boton;
    boton.textContent = "Detener";
    selector.hidden = false;

    locucion.onend = () => {
      if (estado.botonVozActivo === boton) {
        detenerLecturaVoz();
      }
    };

    locucion.onerror = () => {
      if (estado.botonVozActivo === boton) {
        detenerLecturaVoz();
      }
    };

    window.speechSynthesis.speak(locucion);
  }

  function cambiarPantalla(pantalla) {
    detenerLecturaVoz();
    estado.pantallaActiva = pantalla;

    Object.entries(dom.pantallas).forEach(([clave, seccion]) => {
      seccion.hidden = clave !== pantalla;
    });

    dom.navBtns.forEach((btn) => {
      const activa = btn.dataset.pantalla === pantalla;
      btn.classList.toggle("activo", activa);
      if (activa) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    if (pantalla === "estudiantes") {
      renderizarEstudiantes();
    } else if (pantalla === "adultos") {
      renderizarTalleres();
    } else if (pantalla === "familias") {
      renderizarActividades();
    }
  }

  function obtenerOpcionesSugeridas() {
    const fecha = estado.fechaSeleccionada;
    const opciones = [];

    salas.forEach((sala) => {
      sala.franjas.forEach((franja) => {
        const clave = `${fecha}|${sala.codigo}|${franja.horario}`;
        if (!estado.salasReservadas[clave]) {
          opciones.push({
            codigo: sala.codigo,
            horario: franja.horario,
            ocupacion: franja.ocupacion
          });
        }
      });
    });

    opciones.sort((a, b) => a.ocupacion - b.ocupacion);
    return opciones;
  }

  function renderizarSugerenciaIA() {
    if (estado.sugerenciaRechazada) {
      dom.textoSugerencia.textContent = "Sugerencia oculta. Puedes elegir tu sala u horario por tu cuenta en el listado de abajo.";
      dom.botonesSugerencia.hidden = true;
      return;
    }

    const opciones = obtenerOpcionesSugeridas();

    if (opciones.length === 0) {
      dom.textoSugerencia.textContent = "No quedan franjas libres para sugerir en esta fecha.";
      dom.botonesSugerencia.hidden = true;
      return;
    }

    if (estado.indiceSugerencia >= opciones.length) {
      estado.indiceSugerencia = 0;
    }

    const actual = opciones[estado.indiceSugerencia];
    const [inicio, fin] = actual.horario.split(" - ");
    dom.textoSugerencia.textContent = `Te sugiero la ${actual.codigo} de ${inicio} a ${fin} porque es la franja con menos reservas: ${actual.ocupacion}%.`;
    dom.botonesSugerencia.hidden = false;
  }

  function renderizarEstudiantes() {
    dom.btnsTipo.forEach((btn) => {
      const activo = btn.dataset.tipo === estado.tipoEstudiante;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-pressed", String(activo));
    });

    renderizarSugerenciaIA();

    if (estado.tipoEstudiante === "libros") {
      renderizarLibros();
    } else {
      renderizarSalas();
    }
  }

  function renderizarLibros() {
    const fecha = estado.fechaSeleccionada;
    const disponibles = libros.filter((libro) => fecha >= libro.disponibleDesde);
    dom.resumenEstudiantes.textContent = `${disponibles.length} ${disponibles.length === 1 ? "libro disponible" : "libros disponibles"}`;
    dom.gridEstudiantes.textContent = "";

    if (disponibles.length === 0) {
      const vacio = document.createElement("p");
      vacio.className = "estado-vacio";
      vacio.textContent = "No hay libros disponibles para la fecha seleccionada.";
      dom.gridEstudiantes.appendChild(vacio);
      return;
    }

    disponibles.forEach((libro) => {
      const clave = `${fecha}|${libro.id}`;
      const reservado = Boolean(estado.librosReservados[clave]);

      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";

      const encabezado = document.createElement("div");
      encabezado.className = "tarjeta__encabezado";
      const titulo = document.createElement("h2");
      titulo.textContent = libro.nombre;
      encabezado.appendChild(titulo);

      const cuerpo = document.createElement("div");
      cuerpo.className = "tarjeta__cuerpo";

      const pAutor = document.createElement("p");
      pAutor.textContent = `Autor: ${libro.autor}`;
      const pEditorial = document.createElement("p");
      pEditorial.textContent = `Editorial: ${libro.editorial}`;
      cuerpo.append(pAutor, pEditorial);

      const pie = document.createElement("div");
      pie.className = "tarjeta__pie";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-primario";
      btn.textContent = reservado ? "Reservado" : "Reservar libro";
      btn.disabled = reservado;
      btn.addEventListener("click", () => {
        estado.librosReservados[clave] = true;
        dom.confirmacionEstudiantes.textContent = `Libro "${libro.nombre}" reservado para el ${fecha}.`;
        dom.confirmacionEstudiantes.hidden = false;
        renderizarLibros();
      });

      pie.appendChild(btn);
      tarjeta.append(encabezado, cuerpo, pie);
      dom.gridEstudiantes.appendChild(tarjeta);
    });
  }

  function renderizarSalas() {
    const fecha = estado.fechaSeleccionada;
    const salasConLibres = salas.filter((sala) =>
      sala.franjas.some((f) => !estado.salasReservadas[`${fecha}|${sala.codigo}|${f.horario}`])
    );

    dom.resumenEstudiantes.textContent = `${salasConLibres.length} ${salasConLibres.length === 1 ? "sala disponible" : "salas disponibles"}`;
    dom.gridEstudiantes.textContent = "";

    if (salasConLibres.length === 0) {
      const vacio = document.createElement("p");
      vacio.className = "estado-vacio";
      vacio.textContent = "No hay salas de estudio disponibles para la fecha seleccionada.";
      dom.gridEstudiantes.appendChild(vacio);
      return;
    }

    salas.forEach((sala) => {
      const franjasLibres = sala.franjas.filter(
        (f) => !estado.salasReservadas[`${fecha}|${sala.codigo}|${f.horario}`]
      );

      if (!franjasLibres.some((f) => f.horario === estado.horariosElegidos[sala.codigo])) {
        estado.horariosElegidos[sala.codigo] = franjasLibres[0] ? franjasLibres[0].horario : "";
      }

      const horarioElegido = estado.horariosElegidos[sala.codigo];

      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";

      const encabezado = document.createElement("div");
      encabezado.className = "tarjeta__encabezado";
      const titulo = document.createElement("h2");
      titulo.textContent = sala.codigo;
      encabezado.appendChild(titulo);

      const cuerpo = document.createElement("div");
      cuerpo.className = "tarjeta__cuerpo";

      const pCapacidad = document.createElement("p");
      pCapacidad.textContent = `Capacidad: ${sala.capacidad}`;

      const pHorarios = document.createElement("p");
      pHorarios.textContent = "Horarios libres:";

      const contenedorHorarios = document.createElement("div");
      contenedorHorarios.className = "horarios-grid";

      if (franjasLibres.length === 0) {
        const pSin = document.createElement("p");
        pSin.textContent = "Todos los horarios están reservados para esta fecha.";
        contenedorHorarios.appendChild(pSin);
      } else {
        franjasLibres.forEach((franja) => {
          const btnHora = document.createElement("button");
          btnHora.type = "button";
          btnHora.className = "btn-horario";
          if (franja.horario === horarioElegido) {
            btnHora.classList.add("seleccionado");
          }
          btnHora.textContent = franja.horario;
          btnHora.setAttribute("aria-pressed", String(franja.horario === horarioElegido));
          btnHora.addEventListener("click", () => {
            estado.horariosElegidos[sala.codigo] = franja.horario;
            renderizarSalas();
          });
          contenedorHorarios.appendChild(btnHora);
        });
      }

      cuerpo.append(pCapacidad, pHorarios, contenedorHorarios);

      const pie = document.createElement("div");
      pie.className = "tarjeta__pie";

      const btnReservar = document.createElement("button");
      btnReservar.type = "button";
      btnReservar.className = "btn-primario";

      if (franjasLibres.length === 0) {
        btnReservar.textContent = "Reservado";
        btnReservar.disabled = true;
      } else {
        btnReservar.textContent = "Reservar";
        btnReservar.addEventListener("click", () => {
          const clave = `${fecha}|${sala.codigo}|${horarioElegido}`;
          estado.salasReservadas[clave] = true;
          dom.confirmacionEstudiantes.textContent = `Sala ${sala.codigo} reservada para el ${fecha} en el horario ${horarioElegido}.`;
          dom.confirmacionEstudiantes.hidden = false;
          renderizarEstudiantes();
        });
      }

      pie.appendChild(btnReservar);
      tarjeta.append(encabezado, cuerpo, pie);
      dom.gridEstudiantes.appendChild(tarjeta);
    });
  }

  function renderizarTalleres() {
    dom.gridTalleres.textContent = "";

    talleres.forEach((taller) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta-taller";

      const superior = document.createElement("div");
      superior.className = "taller-profesor";

      const nombreProf = document.createElement("span");
      nombreProf.className = "taller-profesor__nombre";
      nombreProf.textContent = taller.profesor;

      const fotoProf = document.createElement("img");
      fotoProf.className = "taller-profesor__foto";
      fotoProf.src = taller.foto;
      fotoProf.alt = `Foto de ${taller.profesor}`;
      fotoProf.width = 80;
      fotoProf.height = 80;

      superior.append(nombreProf, fotoProf);

      const centro = document.createElement("div");
      centro.className = "taller-centro";

      const pHorario = document.createElement("p");
      pHorario.textContent = `Horario: ${taller.horario}`;

      const pCupos = document.createElement("p");
      pCupos.textContent = `Cupos disponibles: ${taller.cupos}`;

      centro.append(pHorario, pCupos);

      const pie = document.createElement("div");
      pie.className = "taller-pie";

      const titulo = document.createElement("h2");
      titulo.className = "taller-titulo";
      titulo.textContent = taller.nombre;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn-taller";

      if (taller.inscrito) {
        btn.classList.add("inscrito");
        btn.textContent = "Inscrito (Anular)";
      } else if (taller.cupos === 0) {
        btn.textContent = "Sin cupos";
        btn.disabled = true;
      } else {
        btn.textContent = "Inscribirme";
      }

      btn.addEventListener("click", () => {
        if (taller.inscrito) {
          taller.inscrito = false;
          taller.cupos += 1;
          dom.confirmacionAdultos.textContent = `Se anuló su inscripción en ${taller.nombre}.`;
          dom.confirmacionAdultos.hidden = false;
        } else if (taller.cupos > 0) {
          taller.inscrito = true;
          taller.cupos -= 1;
          dom.confirmacionAdultos.textContent = `Inscripción confirmada en ${taller.nombre} (${taller.horario}) con ${taller.profesor}.`;
          dom.confirmacionAdultos.hidden = false;
        }
        renderizarTalleres();
      });

      pie.append(titulo, btn);
      tarjeta.append(superior, centro, pie);
      dom.gridTalleres.appendChild(tarjeta);
    });
  }

  function renderizarActividades() {
    dom.btnsEdad.forEach((btn) => {
      const activo = btn.dataset.edad === estado.edadSeleccionada;
      btn.classList.toggle("activo", activo);
      btn.setAttribute("aria-pressed", String(activo));
    });

    const filtradas = actividadesInfantiles.filter(
      (act) => act.edad === estado.edadSeleccionada
    );

    dom.listaActividades.textContent = "";

    if (filtradas.length === 0) {
      const vacio = document.createElement("p");
      vacio.className = "estado-vacio";
      vacio.textContent = "No hay actividades disponibles para este rango de edad.";
      dom.listaActividades.appendChild(vacio);
      return;
    }

    filtradas.forEach((actividad) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "tarjeta";

      const encabezado = document.createElement("div");
      encabezado.className = "tarjeta__encabezado";
      const titulo = document.createElement("h2");
      titulo.textContent = actividad.nombre;
      encabezado.appendChild(titulo);

      const cuerpo = document.createElement("div");
      cuerpo.className = "tarjeta__cuerpo";

      const pDia = document.createElement("p");
      pDia.textContent = `Día: ${actividad.dia}`;
      const pHora = document.createElement("p");
      pHora.textContent = `Hora: ${actividad.hora}`;
      const pCupos = document.createElement("p");
      pCupos.textContent = `Cupos disponibles: ${actividad.cupos}`;

      cuerpo.append(pDia, pHora, pCupos);

      const pie = document.createElement("div");
      pie.className = "tarjeta__pie";

      const btnAbrir = document.createElement("button");
      btnAbrir.type = "button";
      btnAbrir.className = "btn-primario btn-familias-accion";
      btnAbrir.textContent = actividad.cupos === 0 ? "Sin cupos" : "Inscribir a mi hijo/a";
      btnAbrir.disabled = actividad.cupos === 0;
      btnAbrir.addEventListener("click", () => {
        estado.actividadFormularioAbierto =
          estado.actividadFormularioAbierto === actividad.id ? null : actividad.id;
        renderizarActividades();
      });

      pie.appendChild(btnAbrir);

      if (estado.actividadFormularioAbierto === actividad.id && actividad.cupos > 0) {
        const form = document.createElement("form");
        form.className = "form-inscripcion-nino";
        form.noValidate = true;

        const inputId = `nombre-nino-${actividad.id}`;
        const label = document.createElement("label");
        label.setAttribute("for", inputId);
        label.textContent = "Nombre del niño o niña";

        const input = document.createElement("input");
        input.type = "text";
        input.id = inputId;

        const errorEl = document.createElement("div");
        errorEl.className = "mensaje-error";
        errorEl.setAttribute("role", "status");
        errorEl.hidden = true;

        const btnConfirmar = document.createElement("button");
        btnConfirmar.type = "submit";
        btnConfirmar.className = "btn-primario btn-familias-accion";
        btnConfirmar.textContent = "Confirmar";

        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const nombre = input.value.trim();
          if (!nombre) {
            errorEl.textContent = "Escribe el nombre del niño o niña para continuar.";
            errorEl.hidden = false;
            input.focus();
            return;
          }

          actividad.cupos -= 1;
          estado.actividadFormularioAbierto = null;
          dom.confirmacionFamilias.textContent = `Inscripción confirmada: ${nombre} quedó registrado en ${actividad.nombre} (${actividad.dia} ${actividad.hora}).`;
          dom.confirmacionFamilias.hidden = false;
          renderizarActividades();
        });

        form.append(label, input, errorEl, btnConfirmar);
        pie.appendChild(form);
      }

      tarjeta.append(encabezado, cuerpo, pie);
      dom.listaActividades.appendChild(tarjeta);
    });
  }

  function responderAsistente(preguntaTexto) {
    const consulta = preguntaTexto.trim();
    if (!consulta) {
      dom.errorAsistente.textContent = "Escribe una pregunta antes de pulsar Preguntar.";
      dom.errorAsistente.hidden = false;
      dom.inputPregunta.focus();
      return;
    }

    dom.errorAsistente.hidden = true;
    const consultaLower = consulta.toLowerCase();
    const coincidencia = baseConocimientoIA.find((item) =>
      item.palabras.some((palabra) => consultaLower.includes(palabra))
    );

    dom.respuestaAsistente.textContent = "";
    dom.respuestaAsistente.hidden = false;

    const pPregunta = document.createElement("p");
    pPregunta.textContent = `Tu pregunta: ${consulta}`;

    const etiqueta = document.createElement("span");
    etiqueta.className = "etiqueta-certeza";

    const pRespuesta = document.createElement("p");

    if (coincidencia) {
      etiqueta.textContent = "Estoy segura";
      pRespuesta.textContent = coincidencia.respuesta;
    } else {
      etiqueta.textContent = "Sin coincidencia";
      pRespuesta.textContent =
        "No estoy segura de esto. Pregunta en el mostrador de la biblioteca. Puedo ayudarte con dudas sobre cómo reservar una sala, qué talleres hay, cuántos libros puedes reservar y horarios de atención.";
    }

    const bloqueFeedback = document.createElement("div");
    bloqueFeedback.className = "feedback-asistente";

    const pUtil = document.createElement("p");
    pUtil.textContent = "¿Te sirvió?";

    const botonesUtil = document.createElement("div");
    botonesUtil.className = "feedback-botones";

    const btnSi = document.createElement("button");
    btnSi.type = "button";
    btnSi.className = "btn-secundario";
    btnSi.textContent = "Sí";

    const btnNo = document.createElement("button");
    btnNo.type = "button";
    btnNo.className = "btn-secundario";
    btnNo.textContent = "No";

    const resultadoFeedback = document.createElement("p");
    resultadoFeedback.hidden = true;

    btnSi.addEventListener("click", () => {
      resultadoFeedback.textContent = "Gracias por tu respuesta.";
      resultadoFeedback.hidden = false;
    });

    btnNo.addEventListener("click", () => {
      resultadoFeedback.textContent = "Puedes volver a elegir una de las preguntas sugeridas de arriba para intentar otra consulta.";
      resultadoFeedback.hidden = false;
      dom.btnsSugerencia[0].focus();
    });

    botonesUtil.append(btnSi, btnNo);
    bloqueFeedback.append(pUtil, botonesUtil, resultadoFeedback);

    dom.respuestaAsistente.append(pPregunta, etiqueta, pRespuesta, bloqueFeedback);
  }

  function inicializarEventos() {
    dom.navBtns.forEach((btn) => {
      btn.addEventListener("click", () => cambiarPantalla(btn.dataset.pantalla));
    });

    dom.btnsTipo.forEach((btn) => {
      btn.addEventListener("click", () => {
        estado.tipoEstudiante = btn.dataset.tipo;
        dom.confirmacionEstudiantes.hidden = true;
        renderizarEstudiantes();
      });
    });

    dom.inputFecha.addEventListener("change", (e) => {
      if (!e.target.value) {
        return;
      }
      estado.fechaSeleccionada = e.target.value;
      estado.indiceSugerencia = 0;
      estado.sugerenciaRechazada = false;
      dom.confirmacionEstudiantes.hidden = true;
      renderizarEstudiantes();
    });

    dom.btnIaAceptar.addEventListener("click", () => {
      const opciones = obtenerOpcionesSugeridas();
      if (opciones.length === 0) {
        return;
      }
      const elegida = opciones[estado.indiceSugerencia] || opciones[0];
      const clave = `${estado.fechaSeleccionada}|${elegida.codigo}|${elegida.horario}`;
      estado.salasReservadas[clave] = true;
      dom.confirmacionEstudiantes.textContent = `Reserva confirmada por sugerencia del asistente: ${elegida.codigo} el ${estado.fechaSeleccionada} de ${elegida.horario}.`;
      dom.confirmacionEstudiantes.hidden = false;
      estado.indiceSugerencia = 0;
      renderizarEstudiantes();
    });

    dom.btnIaOtra.addEventListener("click", () => {
      const opciones = obtenerOpcionesSugeridas();
      if (opciones.length === 0) {
        return;
      }
      estado.indiceSugerencia = (estado.indiceSugerencia + 1) % opciones.length;
      renderizarSugerenciaIA();
    });

    dom.btnIaRechazar.addEventListener("click", () => {
      estado.sugerenciaRechazada = true;
      renderizarSugerenciaIA();
    });

    dom.btnsEdad.forEach((btn) => {
      btn.addEventListener("click", () => {
        estado.edadSeleccionada = btn.dataset.edad;
        estado.actividadFormularioAbierto = null;
        renderizarActividades();
      });
    });

    dom.btnsSugerencia.forEach((btn) => {
      btn.addEventListener("click", () => {
        dom.inputPregunta.value = btn.dataset.pregunta;
        responderAsistente(btn.dataset.pregunta);
      });
    });

    dom.formAsistente.addEventListener("submit", (e) => {
      e.preventDefault();
      responderAsistente(dom.inputPregunta.value);
    });

    dom.btnsEscuchar.forEach((btn) => {
      btn.addEventListener("click", () => iniciarLecturaVoz(btn));
    });

    document.querySelectorAll(".btn-velocidad").forEach((btn) => {
      btn.addEventListener("click", () => {
        estado.velocidadVoz = Number(btn.dataset.velocidad);
        const grupo = btn.parentElement;
        grupo.querySelectorAll(".btn-velocidad").forEach((b) => {
          const activa = b === btn;
          b.classList.toggle("activo", activa);
          b.setAttribute("aria-pressed", String(activa));
        });
        if (estado.botonVozActivo) {
          const actual = estado.botonVozActivo;
          detenerLecturaVoz();
          iniciarLecturaVoz(actual);
        }
      });
    });
  }

  function iniciar() {
    dom.inputFecha.value = HOY;
    dom.inputFecha.min = HOY;
    inicializarEventos();
    cambiarPantalla("estudiantes");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciar);
  } else {
    iniciar();
  }
})();