# Neural Charts Angular

[English](#quick-start) · [Español](#español)

Standalone Angular adapter for Charts Web. Use Angular 22.2.3 or later within Angular 22 and a compatible Charts Web version. The component owns the Angular lifecycle, and the renderer supplies SVG and interaction.

## Quick start

```sh
npm install @neural-charts/angular @neural-charts/web
```

Import `NeuralChart` in a standalone component, provide typed data and options and choose a stable instance ID.

```ts
import { Component } from '@angular/core';
import { NeuralChart, type ChartData, type ChartOptions } from '@neural-charts/angular';

@Component({
  selector: 'app-visits-chart',
  imports: [NeuralChart],
  template: '<nc-chart [data]="data" [options]="options" instanceId="visits" />',
})
export class VisitsChart {
  readonly data: ChartData = {
    type: 'line',
    axes: { x: { type: 'linear' }, y: { type: 'linear' } },
    series: [{
      id: 'visits',
      name: 'Visits',
      data: [{ id: 'monday', x: 0, y: 29 }, { id: 'tuesday', x: 1, y: 46 }],
    }],
  };

  readonly options: ChartOptions = { title: 'Daily visits' };
}
```

Give each chart an ID that remains stable during updates and hydration. Update inputs immutably. Use the Angular outputs to handle point activation, selection, visibility, viewport changes and diagnostics. Node tooling, Angular peer ranges and renderer compatibility are listed in the [package manifest](https://www.npmjs.com/package/@neural-charts/angular). See the [Angular guide](https://charts.neuralui.org/docs/angular?framework=angular) and [interactive charts](https://charts.neuralui.org/).

## Español

Adaptador standalone para Angular 22.2.3 o posterior dentro de Angular 22. Instala el adaptador y una versión compatible del renderer Web.

```sh
npm install @neural-charts/angular @neural-charts/web
```

El [ejemplo anterior](#quick-start) importa `NeuralChart` y enlaza datos y opciones tipados a `<nc-chart>`. Asigna un `instanceId` estable y sustituye las referencias de los datos al actualizarlos. Usa los outputs de Angular para recibir la activación de puntos, la selección, los cambios de visibilidad y viewport, y los diagnósticos.

Consulta la [guía de Angular](https://charts.neuralui.org/docs/angular?framework=angular&lang=es) y los [ejemplos interactivos](https://charts.neuralui.org/).

## License

MIT. [License text](https://github.com/PedroMorenoTrujillo/neural-charts-angular/blob/main/LICENSE).
