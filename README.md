# Comandos

## Iniciar proyecto
ng new angular-app

## Componentes
```
ng generate component components/counter
// o
ng g c components/counter
```

## Guards
Los guards sirven para proteger nuestras vistas

Para crear un guard usamos:
```
ng g guard guards/auth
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



