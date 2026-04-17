# Copilot Instructions - Demo de Dashboards Enterprise

## Contexto del Proyecto

Este proyecto ya no debe tratarse como un portafolio personal tradicional ni como un SaaS completo. A partir de ahora, su objetivo es convertirse en una **demo premium de dashboards enterprise** para portafolio profesional.

La demo será una muestra curada de capacidades en:
- visualizacion de datos
- business intelligence
- analytics UX
- frontend architecture con Astro + React
- interfaces de producto con calidad enterprise

La data sera **simulada y hardcodeada**. No se debe asumir backend real, autenticacion, settings, reportes descargables ni modulos administrativos completos.

## Norte del Producto

La experiencia debe sentirse como una **suite conectada de dashboards**, no como un SaaS incompleto.

El objetivo es demostrar:
- dominio de composicion visual para dashboards
- criterio de producto en interfaces analiticas
- consistencia entre modulos
- capacidad para construir vistas complejas, creibles y elegantes

Cada dashboard puede tener un acento propio, pero todos deben compartir una misma identidad visual base.

## Lo Que Si Debe Existir

- dashboards especializados
- KPIs
- charts
- tablas analiticas
- rankings
- insights panels
- filtros globales
- microinteracciones refinadas
- narrativa analitica visual

## Lo Que No Debe Existir

No agregar modulos o pantallas solo para aparentar alcance.

Evitar incluir:
- Settings
- Reports
- Alerts
- Forecasting como modulo separado
- Segments como modulo aislado
- Users
- Billing
- Integrations
- Admin panels genericos

Si una idea no vive claramente dentro de un dashboard, probablemente esta fuera de alcance.

## Dashboards Objetivo

La suite puede incluir vistas como:
- Executive Overview
- Sales Analytics
- Marketing Analytics
- E-commerce Intelligence
- Content Performance
- Financial Insights
- Customer Insights
- Operations Metrics
- AI Predictions

Cada dashboard debe responder una pregunta concreta del negocio. No construir pantallas llenas de charts sin historia.

## Principios de UX y Diseño

- Debe sentirse premium, sobrio y creible para clientes enterprise.
- Debe verse superior a una demo comun o template generico.
- No repetir exactamente la misma composicion en todas las vistas.
- Mantener una identidad base consistente y usar variaciones por modulo solo como acento.
- Los filtros globales deben impactar multiples widgets de forma visible.
- Los KPIs deben mostrar contexto y comparacion contra periodo anterior.
- Tablas, listas y rankings deben estar tan cuidados como las graficas.
- Evitar espacios muertos excesivos.
- Priorizar claridad, densidad util y jerarquia visual.

## Enfoque Visual Recomendado

- base oscura o hibrida dark/light muy refinada
- sidebar elegante solo con dashboards
- topbar global con filtros utiles
- cards limpias con bordes sutiles
- sombras suaves
- tipografia moderna y fuerte
- acentos controlados
- animaciones discretas pero sofisticadas

No usar colores estridentes sin razon ni estilos que rompan la coherencia del producto.

## Stack del Proyecto

- **Framework principal**: Astro 5.x
- **UI interactiva**: React 18
- **Lenguaje**: TypeScript cuando aplique en componentes nuevos o refactors
- **Estilos**: Tailwind CSS

## Librerias Prioritarias

Usar primero lo que ya existe en el proyecto o lo que mejor sirva para una experiencia premium y consistente.

### UI
- Tailwind CSS
- `clsx`
- `tailwind-merge`
- `lucide-react`
- `class-variance-authority` si ayuda a estandarizar variantes

### Charts
- `recharts` para la mayoria de visualizaciones comunes
- `@tanstack/react-table` para tablas analiticas

### Motion
- `framer-motion` para entradas, hover, cambios de estado y detalles premium

## Regla de Oro de Implementacion

Construir como si fuera un producto real de analytics, pero **limitado intencionalmente al universo de dashboards**.

Eso significa:
- si algo mejora la calidad del dashboard, si entra
- si algo expande el producto hacia un SaaS ficticio, no entra

## Estructura Real del Repo

Referencias actuales utiles:
- `src/pages/index.astro`
- `src/pages/demo.astro`
- `src/pages/contacto.astro`
- `src/layouts/LayoutDemo.astro`
- `src/layouts/LayoutBasic.astro`
- `src/components/`

Antes de crear nuevas piezas, revisar si conviene reutilizar layouts, wrappers o componentes globales existentes.

## Convenciones de Implementacion

### Arquitectura de Paginas
- Astro debe encargarse de estructura de pagina, layout y composicion general.
- React debe encargarse de widgets interactivos, tablas, charts y filtros conectados.
- Mantener separacion clara entre layout, secciones y widgets.

### Datos
- La data puede ser hardcodeada, pero debe verse plausible y estar estructurada.
- Preferir mocks consistentes por dominio en lugar de arrays sueltos sin contexto.
- Mantener relaciones entre metricas para que los dashboards se sientan creibles.
- Si se agregan datasets, organizarlos por modulo o caso de uso.

### Diseño de Componentes
- Crear componentes reutilizables para cards, metricas, headers de widgets, estados vacios y tablas.
- Evitar duplicar patrones visuales con pequeñas variaciones manuales.
- Las props deben representar intencion de negocio, no solo estilos.

### Navegacion
- La navegacion principal debe contener solo dashboards.
- No agregar menus que prometan funcionalidades inexistentes.
- La demo debe comunicar foco y especializacion.

### Charts y Widgets
- Cada grafica debe responder una pregunta clara.
- Combinar KPIs, charts grandes, comparativos, tablas, rankings e insights.
- No saturar una vista con widgets sin relacion narrativa.

### Motion
- Usar animacion con moderacion y criterio.
- Priorizar transiciones de entrada, hover states, cambios de tabs, filtros y feedback visual.
- Evitar animaciones decorativas que resten seriedad al producto.

## Criterios de Calidad

Toda nueva implementacion debe cumplir con esto:
- verse como software enterprise premium
- ser coherente con el resto de la suite
- tener composicion clara
- sentirse util y no solo decorativa
- funcionar bien en desktop y mobile
- evitar elementos placeholder sin proposito real

## Guardrails Para Copilot

- No proponer features de SaaS fuera del alcance de dashboards.
- No rellenar la navegacion con modulos falsos.
- No convertir la demo en dashboard admin generico.
- No usar texto lorem ipsum si se puede usar copy creible orientado a negocio.
- No agregar complejidad tecnica innecesaria para simular profundidad.
- No romper la identidad visual entre dashboards.

## Preferencias de Desarrollo

- Favorecer componentes claros, reutilizables y faciles de escalar.
- Priorizar legibilidad visual y consistencia de espaciado.
- Mantener naming semantico basado en dominio analitico.
- Si hay que elegir entre mas features o mejor acabado visual, priorizar mejor acabado visual.

## Resultado Esperado

El producto final debe percibirse como una **suite especializada de dashboards premium** dentro de un portafolio profesional, no como un SaaS a medio construir.

Cada decision de UI, arquitectura y contenido debe reforzar esa idea.
