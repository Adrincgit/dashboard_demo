# Plan de Accion - Demo de Dashboards Enterprise

## Objetivo

Transformar la base actual del portafolio en una **demo premium de dashboards enterprise** construida con Astro + React, enfocada exclusivamente en visualizacion de datos, narrativa analitica y UX de producto.

La meta no es rescatar el portafolio anterior: la meta es reutilizar solo lo que sume valor real a la nueva suite.

## Estado Actual Detectado

- El repo todavia conserva estructura y componentes del portafolio anterior.
- `src/pages/index.astro` sigue cargando `IndexSeccion1`.
- `src/pages/contacto.astro` sigue dependiendo de la seccion de contacto anterior.
- `src/pages/demo.astro` apunta a `src/components/demo/DemoInteractivo.jsx`, pero actualmente esa carpeta no existe.
- `src/layouts/LayoutBasic.astro` y parte de la navegacion/footer siguen respondiendo al producto anterior.
- Hay bastante material visual y de animaciones que podria reciclarse parcialmente, pero no todo conviene conservar.

## Orden Recomendado de Trabajo

### Fase 0 - Respaldo y control

Objetivo: evitar perder piezas utiles mientras hacemos la migracion.

Pasos:
- Crear un checkpoint claro en git antes de hacer limpieza grande.
- Mantener la limpieza por bloques, no borrar todo `src/components` de una vez.
- Revisar imports rotos inmediatamente despues de cada poda.
- No invertir tiempo arreglando componentes viejos si ya estan fuera del nuevo alcance.

Entregable:
- Base segura para refactor sin arrastrar deuda innecesaria.

### Fase 1 - Limpieza estructural

Objetivo: remover la identidad anterior y dejar una base limpia para la suite.

Pasos:
- Eliminar secciones del portafolio que ya no tienen sentido en la demo.
- Retirar componentes de contacto, navegacion y footer ligados al sitio anterior.
- Confirmar que `index.astro`, `demo.astro` y layouts no dependan de componentes viejos.
- Resolver primero la inconsistencia de `src/pages/demo.astro` con el componente faltante `DemoInteractivo.jsx`.
- Dejar una estructura inicial pensada para dashboards, aunque temporalmente tenga placeholders funcionales.

Entregable:
- Repo sin dependencias fuertes al portafolio anterior.

### Fase 2 - Redefinicion de arquitectura

Objetivo: establecer la estructura real del producto nuevo.

Pasos:
- Definir si `index.astro` sera la entrada principal de la suite o si `demo.astro` tomara ese rol.
- Elegir un layout principal nuevo para dashboards, idealmente partiendo de `LayoutDemo.astro` o creando uno nuevo mas limpio.
- Separar claramente:
  - shell de aplicacion
  - dashboard pages
  - widgets reutilizables
  - datasets mock
  - utilidades de filtros
- Crear una estructura sugerida como esta:

```text
src/
  components/
    dashboard/
      shell/
      widgets/
      charts/
      tables/
      insights/
  data/
    dashboard/
      executiveOverview.ts
      salesAnalytics.ts
      marketingAnalytics.ts
  pages/
    index.astro
    dashboards/
      executive-overview.astro
      sales-analytics.astro
      marketing-analytics.astro
  layouts/
    DashboardLayout.astro
```

Entregable:
- Arquitectura clara para crecer sin improvisacion.

### Fase 3 - Sistema visual base

Objetivo: construir la identidad premium compartida de toda la suite.

Pasos:
- Definir palette, superficies, bordes, sombras, radios y estados interactivos.
- Definir tipografia principal y escalas de texto para producto analitico.
- Crear tokens visuales globales para cards, topbar, sidebar, tabs y widgets.
- Unificar spacing y grid para desktop, tablet y mobile.
- Decidir desde el principio la direccion visual:
  - dark premium
  - o hibrido dark/light refinado

Entregable:
- Base visual coherente para todos los dashboards.

### Fase 4 - Shell del producto

Objetivo: construir el contenedor principal que haga sentir la demo como producto real.

Pasos:
- Crear sidebar enfocada solo en dashboards.
- Crear topbar global con filtros reales de demo:
  - date range
  - region
  - segment
  - channel o industry
- Crear comportamiento responsive del shell.
- Definir estados activos, hover, foco, breadcrumbs o contexto de vista si aportan valor.
- Conectar el shell a datasets mock para que los filtros afecten multiples widgets.

Entregable:
- Estructura principal de navegacion y contexto global lista.

### Fase 5 - Fundacion de datos mock

Objetivo: lograr dashboards creibles, no solo visualmente bonitos.

Pasos:
- Diseñar datasets por dominio con relaciones realistas entre metricas.
- Estandarizar shape de KPIs, series temporales, tablas, rankings e insights.
- Crear una capa simple de filtros compartidos.
- Asegurar consistencia entre pantallas:
  - revenue
  - conversion
  - churn
  - margin
  - SLA
- Evitar mocks aislados sin narrativa ni coherencia.

Entregable:
- Base de datos simulada confiable para toda la suite.

### Fase 6 - Dashboard inicial MVP

Objetivo: construir la primera pantalla fuerte de la demo.

Dashboard recomendado para iniciar:
- `Executive Overview`

Pasos:
- Construir header del dashboard con contexto ejecutivo.
- Crear fila principal de KPIs.
- Crear chart hero de tendencia global.
- Agregar distribucion por unidad, region o linea de negocio.
- Agregar panel de insights destacados y riesgos.
- Agregar tabla corta o ranking de elementos accionables.
- Validar que esta primera pantalla por si sola ya se vea de nivel portafolio.

Entregable:
- Primera vista que define el estandar del producto.

### Fase 7 - Expansion modular

Objetivo: construir el resto de dashboards sin perder coherencia.

Orden sugerido:
- Sales Analytics
- Marketing Analytics
- Financial Insights
- Customer Insights
- Operations Metrics
- E-commerce Intelligence
- Content Performance
- AI Predictions

Pasos:
- Crear cada dashboard a partir de una pregunta de negocio concreta.
- Variar composicion de cada vista sin romper la identidad base.
- Reutilizar widgets y patrones antes de crear componentes nuevos.
- Mantener un acento visual por modulo, no una interfaz completamente distinta por pantalla.

Entregable:
- Suite conectada de dashboards con personalidad propia y coherencia global.

### Fase 8 - Pulido premium

Objetivo: subir la demo de buena a memorable.

Pasos:
- Refinar microinteracciones con `framer-motion`.
- Mejorar hover, loading states, empty states y tooltips.
- Afinar tablas, scroll areas y jerarquia visual.
- Revisar accesibilidad, contraste y focus states.
- Optimizar responsive en laptop, tablet y mobile.
- Eliminar cualquier olor a template generico.

Entregable:
- Demo con acabado premium y sensacion enterprise real.

### Fase 9 - QA y cierre

Objetivo: dejar una base limpia, mantenible y lista para mostrarse.

Pasos:
- Revisar imports muertos y archivos huerfanos.
- Correr `npm run build` y corregir errores.
- Verificar consistencia visual entre dashboards.
- Revisar naming, organizacion de carpetas y reuse real de componentes.
- Confirmar que la navegacion no prometa modulos que no existen.

Entregable:
- Demo estable, coherente y lista para portfolio.

## Limpieza Sugerida de `src/components`

### Candidatos claros a eliminar o reemplazar

Estos componentes parecen responder al portafolio anterior y probablemente no deben sobrevivir en la version final:

- `src/components/index/`
- `src/components/contacto/`
- `src/components/react_components/FormContacto/`
- `src/components/react_components/NavBar.jsx`
- `src/components/react_components/RouterLinks.jsx`
- `src/components/react_components/TopMenu.jsx`
- `src/components/react_components/TopMenu2.jsx`
- `src/components/react_components/navbar.module.css`
- `src/components/react_components/TopMenu.module.css`
- `src/components/global/FootNetHive.jsx`
- `src/components/global/FootUWIFI.astro`
- `src/components/global/FootUWIFI.jsx`
- `src/components/global/css/footnethive.module.css`
- `src/components/GridScan.jsx`
- `src/components/GridScan.css`

Notas:
- `src/components/GridScan.jsx` parece duplicado respecto a la version namespaced en `src/components/global/animations/GridScan/`.
- Antes de borrar `index/` por completo, revisa si quieres rescatar alguna idea puntual de composicion, no el contenido.

### Conservar temporalmente para evaluar reutilizacion

Estas piezas podrian servir como base o inspiracion para la demo, asi que mejor no borrarlas de entrada:

- `src/components/global/animations/CountUp.jsx`
- `src/components/global/animations/GridScan/`
- `src/components/global/animations/ScrollReveal/`
- `src/components/global/animations/Shaders/Aurora/`
- `src/components/global/animations/VariableProximity/`
- `src/components/Page_404/`

Notas:
- `CountUp` podria servir para KPIs.
- `GridScan` o `Aurora` podrian reutilizarse como fondos sutiles o capas de ambientacion.
- `ScrollReveal` y `VariableProximity` podrian servir para entradas o detalles premium, si no se sienten exagerados.
- `Page_404` puede quedarse hasta el final sin estorbar.

### Candidatos a revisar con calma antes de borrar

Estas carpetas pueden tener valor parcial, pero no conviene decidir en automatico:

- `src/components/global/animations/BlurText/`
- `src/components/global/animations/GradientText/`
- `src/components/global/animations/ShinyText/`
- `src/components/global/animations/ScrollFloat/`
- `src/components/global/animations/ScrollStack/`
- `src/components/global/animations/Contenedores/`
- `src/components/global/animations/LaserFlow/`
- `src/components/global/animations/Particles/`
- `src/components/global/animations/Shaders/Particles/`

Recomendacion:
- Si se ven demasiado “hero section”, promocionales o experimentales, mejor eliminarlos.
- Si alguno ayuda a crear ambientacion enterprise sobria, puede migrarse mas adelante.

### Candidatos fuertes a descartar salvo excepcion

Muy probablemente no aportan a una demo de dashboards enterprise:

- `src/components/global/animations/ThreeFiber/`
- `src/components/global/animations/riveComponent.jsx`

Motivo:
- 3D y Rive suelen empujar la experiencia hacia portafolio experimental o landing creativa, no hacia producto analitico sobrio.

## Prioridad Real de Construccion

Si quieres avanzar con orden, esta es la secuencia mas sana:

1. Limpiar dependencias del portafolio anterior.
2. Definir layout principal de dashboards.
3. Crear shell con sidebar y topbar.
4. Crear datasets mock base.
5. Construir `Executive Overview`.
6. Convertir ese dashboard en patron reutilizable.
7. Expandir al resto de vistas.
8. Pulir motion, responsive y detalles premium.

## Señales de Que Vamos Bien

- La entrada principal ya se siente como software enterprise.
- La navegacion solo muestra dashboards reales.
- Los widgets comparten lenguaje visual.
- Los filtros afectan la interfaz de forma conectada.
- La demo impresiona por criterio, no por relleno.
- El codigo deja de oler a portafolio reciclado.

## Señales de Riesgo

- Empezar a construir dashboards antes de definir shell y sistema visual.
- Conservar demasiados componentes viejos “por si acaso”.
- Meter animaciones llamativas que rompan la credibilidad enterprise.
- Crear demasiadas vistas sin terminar una primera pantalla excelente.
- Mezclar estilos viejos y nuevos durante muchas iteraciones.

## Proximo Hito Recomendado

Despues de la limpieza inicial, el siguiente paso ideal es construir:

- un `DashboardLayout.astro`
- una sidebar real
- una topbar con filtros mock
- un primer `Executive Overview` con 5 a 7 widgets bien resueltos

Ese hito deberia convertirse en el nuevo centro del proyecto.
