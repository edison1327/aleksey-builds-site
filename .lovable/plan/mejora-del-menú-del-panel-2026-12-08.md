# Mejora del menú del panel

## Cambios
- Añadir un buscador visible debajo del encabezado del menú, en escritorio y móvil.
- Filtrar las secciones mientras se escribe, incluyendo búsquedas sin tildes, y permitir limpiar el texto con un botón.
- Mantener las categorías visibles solo cuando tengan resultados y mostrar un mensaje claro si no hay coincidencias.
- Abrir la sección elegida, conservar los avisos numéricos y cerrar el menú móvil después de seleccionar.
- Mejorar la presentación del menú: buscador fijo, encabezado más compacto, categorías mejor diferenciadas, opciones más cómodas de pulsar y un estado activo más claro.
- Conservar el menú contraíble, el buscador avanzado con Ctrl/Cmd+K y todos los permisos actuales.

## Detalles técnicos
- Los cambios se concentrarán en `src/pages/Admin.tsx`, reutilizando los componentes visuales y los colores semánticos existentes.
- Se comprobará con la sesión de administrador en escritorio y móvil: búsqueda, ausencia de resultados, limpieza, apertura de una sección y contracción del menú.
