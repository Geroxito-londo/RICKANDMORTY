# Architecture

## Data Flow

```mermaid
flowchart LR
  A["Usuario navega o cambia filtros"] --> B["TanStack Router"]
  B --> C["nuqs sincroniza search params"]
  C --> D["Hook del modulo"]
  D --> E["TanStack Query"]
  E --> F["Service del recurso"]
  F --> G["fetch a Rick and Morty API"]
  G --> H["Schema Zod valida respuesta"]
  H --> I["Cache de Query"]
  I --> J["Componentes UI"]
```

## Capas

- `app/`: router, layout global y providers.
- `design-system/`: componentes atomicos y templates compartidos.
- `modules/`: logica de negocio por recurso.
- `shared/`: utilidades, schemas compartidos y tema global.

## Flujo por modulo

```mermaid
flowchart TD
  A["Page"] --> B["Feature hook"]
  B --> C["Feature service"]
  C --> D["request() compartido"]
  D --> E["Rick and Morty API"]
  E --> F["Zod schema"]
  F --> G["TanStack Query cache"]
  G --> H["Card / Detail UI"]
```

## Uso de endpoints multiples

- Character detail -> episodes relacionados con `/episode/1,2,3`
- Character detail -> locations relacionadas con `/location/1,2,3`
- Location detail -> residents con `/character/1,2,3`
- Episode detail -> characters con `/character/1,2,3`
