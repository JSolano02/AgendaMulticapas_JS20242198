# Agenda Multicapas

Proyecto web para registrar y consultar contactos usando el servicio:

`http://www.raydelto.org/agenda.php`

## Como abrirlo

1. Abrir `AgendaMulticapas.sln` en Visual Studio 2022.
2. Ejecutar el proyecto con el boton de iniciar.
3. La pagina abre en `http://localhost:5084`.

## Estructura

- `wwwroot/index.html`: pantalla principal.
- `wwwroot/css/styles.css`: estilos de la pagina.
- `wwwroot/js/models`: estructura del contacto.
- `wwwroot/js/services`: conexion con el servicio web.
- `wwwroot/js/controllers`: manejo del formulario y listado.
- `wwwroot/js/utils`: validaciones.

## Funciones

- Lista los contactos guardados usando GET.
- Guarda contactos nuevos usando POST.
- Valida nombre, apellido y telefono.
- Permite buscar contactos en la lista.
