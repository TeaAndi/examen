# Informe: App Usuarios (app-usuarios)

## Portada
- **Nombre del estudiante:** [Tu nombre aquí]
- **Asignatura:** [Nombre de la asignatura]
- **Fecha de entrega:** [Fecha]
- **Título del proyecto:** App Usuarios

## Estructura del proyecto
- **Páginas:**
  - `usuarios`: listado de usuarios (name, email, city, company)
  - `usuario-detalle`: detalle ampliado del usuario
- **Servicios:**
  - `src/app/services/usuarios.service.ts`: consumo de la API, estado `loading` y `error`.
- **Rutas:**
  - `usuarios` → `src/app/usuarios/usuarios.page.ts`
  - `usuario-detalle` → `src/app/usuario-detalle/usuario-detalle.page.ts`

## Explicación técnica

- **Consumo de la API:**
  - Se utiliza `HttpClient` (Angular) en `UsuariosService`.
  - URL: `https://jsonplaceholder.typicode.com/users`.
  - `loadUsers()` realiza el GET, actualiza `users$`, `loading$` y `error$`.

- **Método de navegación utilizado:**
  - Se utiliza `NavigationExtras` state: al seleccionar un usuario en la lista se navega con `this.router.navigate(['usuario-detalle'], { state: { user } })`.
  - En la página detalle se recupera con `history.state.user`.

- **Lógica de carga y manejo de errores:**
  - `loading$` muestra `ion-spinner` mientras se obtienen los datos.
  - En error se publica un mensaje en `error$` y se muestra un botón `Reintentar`.

## Fragmentos de código relevantes

- **Servicio de consumo (resumen):**

```ts
// src/app/services/usuarios.service.ts
this.http.get<Usuario[]>(this.url)
  .pipe(
    tap(data => this.usersSubject.next(data)),
    catchError(err => { this.errorSubject.next('Error al obtener usuarios'); return of([]); }),
    finalize(() => this.loadingSubject.next(false))
  ).subscribe();
```

- **Navegación al detalle (resumen):**

```ts
this.router.navigate(['usuario-detalle'], { state: { user } });
```

- **Recuperación en detalle (resumen):**

```ts
this.user = history.state && history.state.user ? history.state.user : null;
```

## Evidencias

- Captura: Listado de usuarios (pantalla con spinner y luego lista).
- Captura: Detalle de un usuario seleccionado.
- Captura: Estado de error (mensaje y botón reintentar).

*(Incluye las capturas en el PDF final.)*

## Reflexión final

- **Aprendizaje:** consumo de APIs con Angular, uso de `HttpClient`, manejo de estados con `BehaviorSubject`, navegación entre páginas y paso de datos con `NavigationExtras`.
- **Mejoras futuras:** caching, paginación, buscar por nombre, usar store (NgRx) para manejo global, pruebas unitarias.
