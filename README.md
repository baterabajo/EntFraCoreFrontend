### Frontend: EntFraCoreFrontend -Entity Framework - Database-First

### Angular 22 + .NET Core Web API + SQL Server: Crear App Full Stack- Sql Server -Base de Datos CrudApDbFirst

### Backend: EntFraCoreDbFirst. -https://github.com/baterabajo/EntFraCoreFrontend

### Backend C# EntFraCoreDbFirst Visual Studio 2022

### Frontend Angular EntFraCoreFrontend Visual Studio Code

<details>

<summary>Ver Desarrollo FrontEnd:</summary>

\-![ClienComponet](AngularInvoce/Images/ClienComponet.png)
\-![ProductComponet](AngularInvoce/Images/ProductComponet.png)
\-![InvoiceComponet](AngularInvoce/Images/InvoiceComponet.png)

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

<summary>Ver comandos Angular </summary>
-Camandos node js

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
<summary>Ver comandos de instalación Packages</summary>

```npm list --depth=0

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

🔗 [Ver código Program.cs](AngularInvoce/package.json)

</details>

<details>

<summary>Ver Desarrollo FrontEnd:</summary>

-![ClienComponet](AngularInvoce/Images/ClienComponet.png)
\-![ProductComponet](AngularInvoce/Images/ProductComponet.png)
\-![InvoiceComponet](AngularInvoce/Images/InvoiceComponet.png)

<summary>Ver Desarrollo FrontEnd:</summary>

-![ClienComponet](AngularInvoce/Images/ClienComponet.png)
\-![ProductComponet](AngularInvoce/Images/ProductComponet.png)
\-![InvoiceComponet](AngularInvoce/Images/InvoiceComponet.png)

| Elemento              | Responsabilidad                                                    |
| --------------------- | ------------------------------------------------------------------ |
| DTO                   | Transportar información entre el cliente y la API.                 |
| JSON                  | Formato de intercambio de información entre Angular y .NET.        |
| Entity Framework Core | Acceder, consultar, modificar y guardar datos en la base de datos. |
| Entidad `TbInvoce`    | Representar la factura y su estructura en la base de datos.        |

</details>

<details>

<summary>Ver Comandos de node js Crear projecto Angular</summary>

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

<summary>Craer Entornos Desarrollo y Produccion angular.json - app.routes.ts- app.ts</summary>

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
<summary>Ver Comandos de node js Crear projecto Angular</summary>
```
ng g i interfaces/clients
ng g i interfaces/products
ng g i interfaces/invoice

```
</details>

<details>

<summary>Ver En el archivo Program.cs - Configuración de CORS en ASP.NET Core</summary>

-https://github.com/baterabajo/EntFraCoreDbFirst/blob/main/EntFraCoreDbFirst/Program.cs

| Método | Responsabilidad |
|---|---|
| `AddCors()` | Registra el servicio de configuración de CORS. |
| `AddPolicy()` | Crea una política llamada `myPolicy`. |
| `WithOrigins()` | Indica qué frontend puede acceder a la API. |
| `AllowAnyHeader()` | Permite cualquier encabezado HTTP. |
| `AllowAnyMethod()` | Permite métodos HTTP como GET, POST, PUT y DELETE. |
| `UseCors()` | Activa la política de CORS en la aplicación. |

configura CORS (Cross-Origin Resource Sharing) en tu ASP.NET Core Web API .NET 10 para permitir que Angular pueda consumir tus endpoints

builder.Services.AddCors(opt => {
          opt.AddPolicy("myPolicy", policy =>
          {
              policy.WithOrigins("https://localhost:4200/").WithHeaders().WithMethods();
          });
      });

2. Activar CORS en la aplicación
app.UseCors("myPolicy");
```

</details>

<details>
<summary>Ver Crear-servicios - components- Interfaces</summary>

-![IntserCompt](AngularInvoce/Images/IntserCompt.png)

```
 E:\Angular\AngularInvoce>
 --Crear Interfaces
ng g i interfaces/products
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
