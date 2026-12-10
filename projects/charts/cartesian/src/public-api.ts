export { NeuralCartesianChart } from './lib/cartesian-chart';
export type { CartesianChartData } from '@neural-charts/web/cartesian';
export { ChartDownloadFormat, ChartDownloadMenuPosition, ChartToolbarAction, ChartToolbarPosition, ChartZoomPosition } from '@neural-charts/web/cartesian';
export type { ChartOptions, ChartZoomOptions, ChartPlotActivation } from '@neural-charts/web';
export { NeuralChartTitleTemplate, NeuralChartTooltipTemplate, NeuralChartLegendTemplate, NeuralChartAxisLabelTemplate, NeuralChartDataLabelTemplate } from './lib/content-templates';
export type { ChartTemplateContext } from './lib/content-templates';

// Shared Angular declarations for the primary entry point.
export { ChartHost as ɵChartHost, CHART_TEMPLATE as ɵCHART_TEMPLATE, CHART_STYLES as ɵCHART_STYLES } from './lib/chart-host';
export { StaticSvg as ɵStaticSvg, SvgAttributes as ɵSvgAttributes, parseSvg as ɵparseSvg, fallbackSvgNamespace as ɵfallbackSvgNamespace, SVG_TEMPLATE as ɵSVG_TEMPLATE, SVG_STYLES as ɵSVG_STYLES } from './lib/static-svg';
export type { SvgNode as ɵSvgNode } from './lib/static-svg';
