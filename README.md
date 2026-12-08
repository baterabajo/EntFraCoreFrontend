### Frontend: EntFraCoreFrontend -Entity Framework - Database-First

### Angular 22 + .NET Core Web API + SQL Server: Crear App Full Stack- Sql Server -Base de Datos CrudApDbFirst

### Backend: EntFraCoreDbFirst. -https://github.com/baterabajo/EntFraCoreFrontend

### Backend C# EntFraCoreDbFirst Visual Studio 2022

### Frontend Angular EntFraCoreFrontend Visual Studio Code

<details>

<summary>Ver Desarrollo FrontEnd:</summary>

\-![ClienComponet](/Images/ClienComponet.png)
\-![ProductComponet](/Images/ProductComponet.png)
\-![InvoiceComponet](/Images/InvoiceComponet.png)

```
Crear aplicación en angular
Instalar librerias
Crear variables de entorno global
Crear Interfaces (DTOs)
Crear servicio departamento
Crear servicio empleado
Crear componente toolbar(layout)
Crear componentes lista, nuevo y editar
Configurar rutas de navegación
Crear nuevo empleado
Mostrar lista empleados
Editar Empleado
Eliminar empleado

```

</details>

<details>

<summary>Ver Tecnologías utilizadas</summary>
- C#
- .NET 10
- SQL Server
- Entity Framework Core
- Database-First
- MVC Client Razor
- Visual studio 2026 IDE (Desarrollo)
</details>
<details>

<summary>Ver comandos Angular - node js</summary>
-Comandos node js

```
-ng version
Node.js version v18.18.0 detected.
The Angular CLI requires a minimum Node.js version of v18.19.

-instalar Angular Material
ng add @angular/material


npm list @angular/material
── @angular/material@22.3.0

ng generate environments
```

```
ng build
ng serve --open
ng serve
ng new AngularInvoce --skip-tests
ng add @angular/material
ng generate environments
	ng g environment
ng g i interfaces/clients
ng g i interfaces/products
ng g s services/clientsService
ng g s services/ProductService
ng g s services/invocetService
ng g c components/myToolBar
ng g c components/clientAddEdit
ng g c components/productAddEdit
ng g c components/productList
ng g c components/invoiceList
ng g c components/invoiceAddEdit

```

</details>

<details>
<summary>Ver comandos de instalación Packages Angular</summary>
-npm list --depth=0

```
Angular\AngularInvoce
├── @angular/build@22.3.0
├── @angular/cdk@22.3.0
├── @angular/cli@22.3.0
├── @angular/common@22.3.2
├── @angular/compiler-cli@22.3.2
├── @angular/compiler@22.3.2
├── @angular/core@22.3.2
├── @angular/forms@22.3.2
├── @angular/material@22.3.0
├── @angular/platform-browser@22.3.2
├── @angular/router@22.3.2
├── @material/icon-button@14.0.0
├── prettier@3.10.1
├── rxjs@7.8.2
├── sweetalert2@11.26.26
├── tslib@2.9.1
└── typescript@6.0.3
```

</details>

<details>

<summary>Ver Comandos node js - Crear projecto Angular</summary>

```
-node -v
v18.18.0

-ng version
Node.js version v18.18.0 detected.
The Angular CLI requires a minimum Node.js version of v18.19.

1. Instalar Node.js 26 LTS dentro de NVM
nvm install 26.13.1
2. Activar Node.js 26
nvm use 26.13.1
4. Actualizar Angular CLI


ng new AngularInvoce --skip-tests

E:\Angular>cd AngularInvoce
E:\Angular\AngularInvoce>code .

-instalar Angular Material
ng add @angular/material

npm list @angular/material
── @angular/material@22.3.0

```

</details>

<details>

<summary>Crear Entornos Desarrollo y Produccion angular.json - app.routes.ts- app.ts</summary>

-Genera la carpeta src/environments/ y configura las sustituciones de archivos en

```
-ng generate environments

src/
 └── environments/
      ├── environment.ts
      └── environment.development.ts

environment.development.ts

-  angular.json

export const environment = {
  production: false,
  apiUrl: 'https://localhost:44359/api',
};


export const environment = {
  production: false,
  apiUrl: 'https://localhost:44359/api',
};

- app.routes.ts

import { Routes } from '@angular/router';
import { ClientList } from './components/client-list/client-list';
import { ProductList } from './components/product-list/product-list';
import { InvoiceList } from './components/invoice-list/invoice-list';

export const routes: Routes = [
  { path: '', redirectTo: 'clients', pathMatch: 'full' },
  { path: 'clients', component: ClientList },
  { path: 'products', component: ProductList },
  { path: 'invoices', component: InvoiceList },
];

- app.ts

import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MyToolBar } from './components/my-tool-bar/my-tool-bar';

@Component({
  imports: [RouterOutlet, MyToolBar],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('AngularInvoce');
}

```

</details>

<details>

<summary>Ver En el archivo Program.cs - Configuración de CORS en ASP.NET Core</summary>

-https://github.com/baterabajo/EntFraCoreDbFirst/blob/main/EntFraCoreDbFirst/Program.cs

| Método             | Responsabilidad                                    |
| ------------------ | -------------------------------------------------- |
| `AddCors()`        | Registra el servicio de configuración de CORS.     |
| `AddPolicy()`      | Crea una política llamada `myPolicy`.              |
| `WithOrigins()`    | Indica qué frontend puede acceder a la API.        |
| `AllowAnyHeader()` | Permite cualquier encabezado HTTP.                 |
| `AllowAnyMethod()` | Permite métodos HTTP como GET, POST, PUT y DELETE. |
| `UseCors()`        | Activa la política de CORS en la aplicación.       |

configura CORS (Cross-Origin Resource Sharing) en tu ASP.NET Core Web API .NET 10 para permitir que Angular pueda consumir tus endpoints

builder.Services.AddCors(opt => {
opt.AddPolicy("myPolicy", policy =>
{
policy.WithOrigins("https://localhost:4200/").WithHeaders().WithMethods();
});
});

2. Activar CORS en la aplicación
   app.UseCors("myPolicy");

</details>

<details>
<summary>Ver Crear-servicios - components- Interfaces</summary>

-![IntserCompt](/Images/IntserCompt.png)

```

E:\Angular\AngularInvoce>
--Crear Interfaces

ng g i interfaces/clients
ng g i interfaces/products
ng g i interfaces/invoice

--Crar servicios
ng g s services/clientsService
ng g s services/ProductService
ng g s services/invocetService

--Creo componente
ng g c components/myToolBar
ng g c components/clientAddEdit
ng g c components/productAddEdit
ng g c components/productList
ng g c components/invoiceList
ng g c components/invoiceAddEdit

```

</details>

<details>
<summary>Ver Crear reposotorio en GitHub</summary>

```
git init
git add README.md
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/baterabajo/EntFraCoreFrontend.git
git push -u origin main
…or push an existing repository from the command line
git remote add origin https://github.com/baterabajo/EntFraCoreFrontend.git
git branch -M main
git push -u origin main

git remote add origin https://github.com/baterabajo/EntFraCoreFrontend.git
git add .
git commit -m "Initial commit - Angular Frontend"
git branch -M main
git push -u origin main

git add README.md
git commit -m "Update README"
git push

```

</details>

#· Manual de autenticación JWT

## 1. Introducción

JWT (JSON Web Token) es un mecanismo de autenticación que permite identificar a un usuario mediante un token firmado digitalmente.

<details>
<summary>JWT (JSON Web Token) es un mecanismo de autenticación Tegnologias utilizadas</summary>

En este proyecto utilizamos:

- **Backend:** ASP.NET Core Web API .NET 10.
- **Frontend:** Angular con TypeScript.
- **Base de datos:** SQL Server.
- **ORM:** Entity Framework Core Database First.
- **Autenticación:** JWT.
- **Contraseñas:** BCrypt.

### Flujo de autenticación

1. El usuario ingresa correo y contraseña en Angular.
2. Angular envía las credenciales al backend.
3. ASP.NET Core consulta el usuario en SQL Server.
4. BCrypt verifica la contraseña.
5. ASP.NET Core genera un JWT.
6. La API devuelve el token a Angular.
7. Angular almacena el token.
8. El interceptor agrega el token a las peticiones HTTP.
9. ASP.NET Core valida el token antes de permitir el acceso a los controladores protegidos.

---

</details>



<details>
<summary>2. Crear la tabla de usuarios en SQL Server</summary>

Creamos la tabla `Tb_User` para almacenar los usuarios del sistema.

```sql
CREATE TABLE Tb_User
(
    Id INT IDENTITY(1,1) PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL,
    Email NVARCHAR(150) NOT NULL UNIQUE,
    PasswordHash NVARCHAR(500) NOT NULL,
    IsActive BIT NOT NULL DEFAULT 1,
    CreatedAt DATETIME2 NOT NULL DEFAULT GETDATE()
);
```

### Descripción de los campos

| Campo | Descripción |
|---|---|
| Id | Identificador del usuario |
| Name | Nombre del usuario |
| Email | Correo electrónico |
| PasswordHash | Contraseña almacenada como hash BCrypt |
| IsActive | Estado del usuario |
| CreatedAt | Fecha de creación |

**Importante:** nunca debemos almacenar contraseñas en texto plano.

---

</details>

<details>
<summary>3. Configurar Entity Framework Database First</summary>


Después de crear la tabla, actualizamos los modelos de Entity Framework.

Desde la consola Package Manager de Visual Studio:

```powershell
Scaffold-DbContext "Name=ConnectionString" Microsoft.EntityFrameworkCore.SqlServer -OutputDir Data/Model -Context dbFirstContext -contextDir Data -Force
```

Se genera el modelo `TbUser`:

```csharp
public partial class TbUser
{
    public int Id { get; set; }
    public string Name { get; set; } = null!;
    public string Email { get; set; } = null!;
    public string PasswordHash { get; set; } = null!;
    public bool IsActive { get; set; }
    public DateTime CreatedAt { get; set; }
}
```

---

</details>

<details>
<summary>4. Instalar los paquetes NuGet</summary>

Desde Visual Studio:

```powershell
Install-Package Microsoft.AspNetCore.Authentication.JwtBearer -Version 10.0.1

Install-Package BCrypt.Net-Next
```

- `Microsoft.AspNetCore.Authentication.JwtBearer`: permite validar los tokens JWT.
- `BCrypt.Net-Next`: permite generar y verificar hashes de contraseñas.

---

</details>

<details>
<summary>5. Configurar JWT en appsettings.json del Projecto backend EntFraCoreDbFirst</summary>

Agregamos la configuración JWT:

```json
"Jwt": {
  "Key": "REEMPLAZAR_POR_UN_SECRETO_ALEATORIO_LARGO",
  "Issuer": "EntFraCoreDbFirst",
  "Audience": "AngularInvoce",
  "DurationInMinutes": 60
}
```

| Propiedad | Responsabilidad |
|---|---|
| Key | Clave secreta para firmar el token |
| Issuer | Emisor del token |
| Audience | Aplicación destinataria |
| DurationInMinutes | Tiempo de duración del token |

**Seguridad:** la clave es un secreto. En producción debe almacenarse en variables de entorno o un gestor de secretos. No debe publicarse en GitHub.

---

</details>

<details>
<summary>6. Configurar JWT en Program.cs</summary>


Agregamos los espacios de nombres:

```csharp
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.Text;
```

Configuramos la autenticación:

```csharp
var jwtKey = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("JWT Key no configurada.");

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,

            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],

            IssuerSigningKey = new SymmetricSecurityKey(
                Encoding.UTF8.GetBytes(jwtKey))
        };
    });

builder.Services.AddAuthorization();
```

### Configurar el middleware

En la configuración de la aplicación:

```csharp
app.UseHttpsRedirection();

app.UseCors("myPolicy");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();
```

**Importante:** `UseAuthentication()` debe ejecutarse antes de `UseAuthorization()`.

---

</details>

<details>
<summary>7. Crear AuthDto.cs</summary>

Creamos los DTO para recibir las credenciales y devolver la respuesta.

```csharp
namespace EntFraCoreDbFirst.DTOs
{
    public class AuthDto
    {
        public record LoginRequest(
            string Email,
            string Password
        );

        public record LoginResponse(
            string Token,
            string Name,
            string Email
        );
    }
}
```

- `LoginRequest`: recibe correo y contraseña.
- `LoginResponse`: devuelve el JWT y los datos básicos del usuario.

---
</details>

<details>
<summary> 8. Crear AuthController.cs</summary>

Creamos el controlador encargado de autenticar al usuario y generar el token.

Ruta:

```csharp
[Route("api/[controller]/[action]")]
[ApiController]
public class AuthController : ControllerBase
```

Método Login:

```csharp
[HttpPost]
public async Task<IActionResult> Login(
    [FromBody] AuthDto.LoginRequest dto)
{
    // 1. Buscar usuario por correo
    var user = await _context.TbUsers
        .FirstOrDefaultAsync(u => u.Email == dto.Email);

    if (user == null || !user.IsActive)
        return Unauthorized("Usuario o contraseña incorrectos.");

    // 2. Verificar contraseña
    bool passwordValid = BCrypt.Net.BCrypt.Verify(
        dto.Password,
        user.PasswordHash
    );

    if (!passwordValid)
        return Unauthorized("Usuario o contraseña incorrectos.");

    // 3. Crear claims
    var claims = new[]
    {
        new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
        new Claim(ClaimTypes.Name, user.Name),
        new Claim(ClaimTypes.Email, user.Email)
    };

    // 4. Obtener configuración JWT
    var key = _configuration["Jwt:Key"]!;
    var issuer = _configuration["Jwt:Issuer"]!;
    var audience = _configuration["Jwt:Audience"]!;
    var duration = _configuration.GetValue<int>(
        "Jwt:DurationInMinutes");

    // 5. Generar token
    var securityKey = new SymmetricSecurityKey(
        Encoding.UTF8.GetBytes(key));

    var credentials = new SigningCredentials(
        securityKey,
        SecurityAlgorithms.HmacSha256);

    var token = new JwtSecurityToken(
        issuer: issuer,
        audience: audience,
        claims: claims,
        expires: DateTime.UtcNow.AddMinutes(duration),
        signingCredentials: credentials);

    var tokenString = new JwtSecurityTokenHandler()
        .WriteToken(token);

    // 6. Responder
    return Ok(new AuthDto.LoginResponse(
        tokenString,
        user.Name,
        user.Email));
}
```

**Nota:** el controlador necesita inyectar `dbFirstContext` e `IConfiguration`. No debe tener `[Authorize]` a nivel de clase, porque el Login debe ser público.

---

</details>

<details>
<summary>## 9. Proteger InvoiceController</summary>



Para exigir autenticación en las operaciones de facturas agregamos:

```csharp
using Microsoft.AspNetCore.Authorization;
```

Y colocamos `[Authorize]`:

```csharp
[Authorize]
[Route("api/[controller]/[action]")]
[ApiController]
public class InvoiceController : ControllerBase
{
}
```

Ahora las peticiones a este controlador necesitan un JWT válido.

---


</details>

<details>
<summary>PARTE 2. ANGULAR- 10. Crear AuthService</summary>

Archivo:

`src/app/services/auth.ts`

Este servicio se comunica con el backend.

```typescript
import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  name: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);

  private apiUrl = 'https://localhost:44359/api/Auth';

  login(request: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(
      `${this.apiUrl}/Login`,
      request
    );
  }

  logout(): void {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('name');
  }
}
```

La ruta utilizada es:

```text
POST https://localhost:44359/api/Auth/Login
```

---

</details>

<details>
<summary>11. Angular- Crear el componente Login</summary>

Comando Angular CLI:

```bash
ng generate component auth/login --standalone
```

El formulario utiliza Angular Reactive Forms y Angular Material.

Campos:

- Email.
- Password.

Ejemplo de validación:

```typescript
loginForm = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', Validators.required]
});
```

### Método Login

```typescript
login(): void {

  if (this.loginForm.invalid) {
    this.loginForm.markAllAsTouched();
    return;
  }

  const request = this.loginForm.getRawValue();

  this.authService.login({
    email: request.email!,
    password: request.password!
  }).subscribe({

    next: (response) => {

      sessionStorage.setItem('token', response.token);

      sessionStorage.setItem('name', response.name);

      this.router.navigate(['/invoices']);
    },

    error: (err) => {
      console.error('Error de login:', err);
      alert('Usuario o contraseña incorrectos');
    }

  });
}
```

El proceso guarda el JWT y redirige al usuario a la pantalla de facturas.

---


</details>

<details>
<summary>Angular- 12. Crear el interceptor JWT</summary>


Comando:

```bash
ng generate interceptor auth/auth
```

Archivo:

`src/app/auth/auth.interceptor.ts`

Código:

```typescript
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  const token = sessionStorage.getItem('token');

  if (token) {

    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });

    return next(clonedRequest);
  }

  return next(req);
};
```

### ¿Qué hace el interceptor?

Agrega automáticamente el JWT al encabezado HTTP:

```http
Authorization: Bearer TOKEN
```

Así no necesitamos agregar manualmente el token en cada servicio.

---

</details>

<details>
<summary>Angular- 13. Registrar el interceptor en app.config.ts</summary>



Configuramos el cliente HTTP para utilizar el interceptor.

```typescript
import { ApplicationConfig } from '@angular/core';
import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';

import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { authInterceptor } from './auth/auth.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideHttpClient(
      withInterceptors([authInterceptor])
    )
  ]
};
```

Con esto Angular utilizará el interceptor en las peticiones HTTP.

---

</details>

<details>
<summary>Angular-  14. Crear AuthGuard</summary>

Comando:

```bash
ng generate guard auth/auth
```

Seleccionar `CanActivate`.

Archivo:

`src/app/auth/auth.guard.ts`

```typescript
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = () => {

  const router = inject(Router);

  const token = sessionStorage.getItem('token');

  if (token) {
    return true;
  }

  router.navigate(['/login']);

  return false;
};
```

El guard comprueba que exista un token antes de permitir la navegación.

**Importante:** este guard comprueba la presencia del token, no valida su firma ni su vencimiento. La validación real la realiza ASP.NET Core.

---

## 15. Configurar las rutas en app.routes.ts

Protegemos las rutas de clientes, productos y facturas.

```typescript
import { Routes } from '@angular/router';

import { ClientList } from './components/client-list/client-list';
import { ProductList } from './components/product-list/product-list';
import { InvoiceList } from './components/invoice-list/invoice-list';
import { LoginComponent } from './auth/login/login';

import { authGuard } from './auth/auth.guard';

export const routes: Routes = [

  { path: 'login', component: LoginComponent },

  {
    path: 'clients',
    component: ClientList,
    canActivate: [authGuard]
  },

  {
    path: 'products',
    component: ProductList,
    canActivate: [authGuard]
  },

  {
    path: 'invoices',
    component: InvoiceList,
    canActivate: [authGuard]
  },

  { path: '', redirectTo: 'login', pathMatch: 'full' }

];
```

---

</details>

<details>
<summary>Angular- 16. Implementar Logout</summary>

En `AuthService` tenemos:

```typescript
logout(): void {
  sessionStorage.removeItem('token');
  sessionStorage.removeItem('name');
}
```

En el componente de la barra de navegación:

```typescript
logout(): void {
  this.authService.logout();

  this.router.navigate(['/login']);
}
```

El botón HTML:

```html
<button mat-button (click)="logout()">
  <mat-icon>logout</mat-icon>
  Logout
</button>
```

Al cerrar sesión eliminamos el token almacenado y regresamos al Login.

---

</details>

<details>
<summary>Angular- 17. Usuario de prueba</summary>

Credenciales creadas para realizar las pruebas:

| Campo | Valor |
|---|---|
| Email | admin@demo.com |
| Password | Admin123* |

Estas credenciales son únicamente para desarrollo y pruebas. No deben utilizarse en producción.

## 18. Probar el Login en Swagger

Ejecutamos el backend desde Visual Studio.

Dirección de Swagger:

```text
https://localhost:44359/swagger/index.html
```

Buscamos:

```text
POST /api/Auth/Login
```

Enviamos:

```json
{
  "email": "admin@demo.com",
  "password": "Admin123*"
}
```

Si las credenciales son correctas, obtenemos:

```json
{
  "token": "JWT_GENERADO",
  "name": "Administrador",
  "email": "admin@demo.com"
}
```

La respuesta HTTP será:

```text
200 OK
```


</details>

<details>
<summary>Angular- 19. Probar el Login desde Angular</summary>

Ejecutamos el frontend:

```bash
ng serve
```

Abrimos:

```text
http://localhost:4200
```

Ingresamos las credenciales de prueba.

Comprobamos:

1. Angular envía las credenciales.
2. La API verifica el usuario.
3. La API genera el JWT.
4. Angular recibe el token.
5. Angular guarda el token.
6. Angular navega a `/invoices`.

</details>

<details>
<summary>Angular- 20. Probar el acceso protegido</summary>

Cuando Angular consulta las facturas, el interceptor envía:

```http
GET /api/Invoice/GetTbInvoiceAll
Authorization: Bearer JWT_GENERADO
```

ASP.NET Core valida:

- La firma del token.
- El emisor.
- La audiencia.
- La fecha de expiración.

Si el token es válido, permite el acceso.

Si no hay un token válido, responde:

```text
401 Unauthorized
```

---

# PARTE 4. CONCEPTOS IMPORTANTES

</details>

<details>
<summary>Angular- 21. Estructura de un JWT</summary>


Un JWT está compuesto por tres partes:

```text
HEADER.PAYLOAD.SIGNATURE
```

| Parte | Descripción |
|---|---|
| Header | Algoritmo utilizado para firmar |
| Payload | Claims o información del usuario |
| Signature | Firma digital que permite verificar la integridad |

Un JWT firmado no está cifrado por defecto. No debemos incluir contraseñas ni información confidencial en sus claims.


</details>

<details>
<summary>Angular- 22. Diferencia entre AuthGuard y Authorize</summary>

| Angular | ASP.NET Core |
|---|---|
| AuthGuard | Authorize |
| Controla la navegación | Protege los endpoints |
| Se ejecuta en el frontend | Se ejecuta en el backend |
| Comprueba si existe un token | Valida el JWT |

**Importante:** AuthGuard no reemplaza a `[Authorize]`. La seguridad real de la API debe estar implementada en el backend.

</details>

<details>
<summary>Angular- 23. Resumen de archivos</summary>

### Backend ASP.NET Core

| Archivo | Responsabilidad |
|---|---|
| appsettings.json | Configuración JWT |
| Program.cs | Configuración de autenticación |
| AuthDto.cs | DTO de Login |
| AuthController.cs | Autenticación y generación del token |
| InvoiceController.cs | Controlador protegido |
| TbUser.cs | Modelo del usuario |

### Frontend Angular

| Archivo | Responsabilidad |
|---|---|
| services/auth.ts | Comunicación con API |
| auth/login/login.ts | Formulario de Login |
| auth/auth.interceptor.ts | Envío automático del JWT |
| auth/auth.guard.ts | Protección de rutas |
| app.config.ts | Registro del interceptor |
| app.routes.ts | Configuración de rutas |
| components/my-tool-bar/my-tool-bar.ts | Cierre de sesión |

---

## 24. Recomendaciones de seguridad

- Utilizar HTTPS.
- No guardar contraseñas en texto plano.
- Utilizar BCrypt para proteger las contraseñas.
- No publicar la clave JWT en GitHub.
- Mantener una duración limitada del token.
- No almacenar información sensible en los claims.
- Validar siempre el JWT en el backend.
- Considerar una estrategia de almacenamiento más segura para producción, como cookies `HttpOnly`, `Secure` y `SameSite`, con protección CSRF adecuada.
- Implementar una estrategia de renovación y revocación de tokens si los requisitos del sistema lo necesitan.

## 25. Conclusión

La autenticación JWT permite integrar Angular con ASP.NET Core Web API de forma segura mediante tokens firmados.

Angular administra el formulario de acceso, almacena el token y lo envía mediante un interceptor. ASP.NET Core valida el token y autoriza el acceso a los controladores protegidos.

De esta manera, se separan las responsabilidades del frontend y backend, manteniendo la autenticación centralizada en la API.

</details>

