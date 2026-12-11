# Comandos

## Iniciar proyecto
```
npm install -g @angular/cli
ng new angular-app
```

## Servidor de desarrollo
```
ng serve
```

## Generar Componentes
```
ng generate component <Nombre de la carpeta>/<Nombre del componente>
// o
ng g c <Nombre de la carpeta>/<Nombre del componente>
```

## Generar Guards
Los guards sirven para proteger nuestras vistas

Para crear un guard usamos:
```
ng g guard <Nombre de la carpeta>/<Nombre del guard>
```

Ejemplo de guard:
```
import { inject } from '@angular/core';

import {
  CanActivateFn,
  Router
} from '@angular/router';

export const authGuard: CanActivateFn = (
  route,
  state
) => {
  const router = inject(Router);

  const token = localStorage.getItem('token');

  if (token) {
    return true;
  }

  return router.createUrlTree(['/login']);
};
```

Angular recomienda el uso de createUrlTree() en guards para las redirecciones.

## Generar Interceptors
```
ng g interceptor <Nombre de la carpeta>/<Nombre del interceptor>
```

## Generar Servicios
```
ng g service <Nombre de la carpeta>/<Nombre del servicio>
```

# Reactividad

## Signals
Variables sencillas reactivas:
```
import { signal } from '@angular/core';

count = signal(0);
```

Uso en plantillas:
```
<h2>{{ title() }}</h2>
```

## Computed
Variables computadas en base a signals o calculos:
```
import { computed, signal } from '@angular/core';

count = signal(0);
doubleCount = computed(() => this.count() * 2);
```

Uso en plantillas:
```
<h3>Doble: {{ doubleCount() }}</h3>
```

## Binding

### Click
```
//Controller
increment() {...}

// Template
<button (click)="increment()">
  incrementar
</button>
```

# Comunicacion de componentes

## Recibir informacion
```
import { input } from '@angular/core';

title = input.required<string>();
```

Uso en plantillas:
```
<app-counter title="Primer contador" />
```

## Emitir informacion
```
import { output, signal } from '@angular/core';

countChanged = output<number>();
count = signal(0);

increment() {
  this.count.update(value => value + 1);
  this.countChanged.emit(this.count());
}
```

En el componente que recibe el evento:
```
export class App {
  onCountChanged(value: number) {
    console.log(value);
  }
}
```

En su plantilla:
```
<app-counter
  title="Primer contador"
  (countChanged)="onCountChanged($event)"
/>
```

Aqui se debe de usar $event para recibir el valor.

# Flujos de control
## Condicional
```
@if (count() > 5) {
  <p>El contador es mayor a 5</p>
} @else {
  <p>El contador es pequeño</p>
}
```

## Iterativo
Tack identifica elementos unicos para evitar renderizar innecesariamente
```
// Controller
users = signal([
  'Juan',
  'Pedro',
  'Ana'
]);

// Template
@for (user of users(); track user) {
  <p>{{ user }}</p>
}
```