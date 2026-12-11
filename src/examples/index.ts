import type { ComponentType } from 'react';
import { PseudoScatterPlot } from './001-pseudo-scatter-plot/PseudoScatterPlot';
import { PseudoBarChart } from './002-pseudo-bar-chart/PseudoBarChart';
import { PseudoLineChart } from './003-pseudo-line-chart/PseudoLineChart';
import { RespondingToResize } from './004-responding-to-resize/RespondingToResize';
import { ResponsivePseudoScatterPlot } from './005-responsive-pseudo-scatter-plot/ResponsivePseudoScatterPlot';
import { LoadingAndSummarizingData } from './006-loading-and-summarizing-data/LoadingAndSummarizingData';
import { ScatterplotBasic } from './007-scatterplot-basic/ScatterplotBasic';
import { ScatterPlot } from './008-scatter-plot/ScatterPlot';
import { ClickableCircles } from './009-clickable-circles/ClickableCircles';
import { Hovering } from './010-hovering/Hovering';
import { Tooltips } from './011-tooltips/Tooltips';
import { VanillaTooltips } from './012-vanilla-tooltips/VanillaTooltips';
import { InteractiveColorLegend } from './013-interactive-color-legend/InteractiveColorLegend';
import { ScatterPlotWithMenus } from './014-scatter-plot-with-menus/ScatterPlotWithMenus';
import { ScatterPlotExplorer } from './015-scatter-plot-explorer/ScatterPlotExplorer';
import { SpeciesBarChart } from './016-species-bar-chart/SpeciesBarChart';
import { ScatterPlotAndBarChart } from './017-scatter-plot-and-bar-chart/ScatterPlotAndBarChart';
import { BrushScatterToBars } from './018-brush-scatter-to-bars/BrushScatterToBars';
import { SingleHistogram } from './019-single-histogram/SingleHistogram';
import { BasicHistogram } from './020-basic-histogram/BasicHistogram';
import { SmallMultiplesHistograms } from './021-small-multiples-histograms/SmallMultiplesHistograms';

import { HistogramWithBrushing } from './022-histogram-with-brushing/HistogramWithBrushing';
import { CrossfilteredHistograms } from './023-crossfiltered-histograms/CrossfilteredHistograms';
import { CrossfilteringRecordsTable } from './024-crossfiltering-records-table/CrossfilteringRecordsTable';

import { LabeledMarksAndChannels } from './025-labeled-marks-and-channels/LabeledMarksAndChannels';
import { RankedPopulationBarChart } from './026-ranked-population-bar-chart/RankedPopulationBarChart';
import { GroupedBarChart } from './027-grouped-bar-chart/GroupedBarChart';
import { StackedBarChart } from './028-stacked-bar-chart/StackedBarChart';
import { NormalizedStackedBarChart } from './029-normalized-stacked-bar-chart/NormalizedStackedBarChart';
import { SimpleLineChart } from './030-simple-line-chart/SimpleLineChart';
import { MultiLineChart } from './031-multi-line-chart/MultiLineChart';
import { StackedAreaAndStreamgraph } from './032-stacked-area-and-streamgraph/StackedAreaAndStreamgraph';

import { SimpleCountyMap } from './033-simple-county-map/SimpleCountyMap';
import { CountyChoropleth } from './034-county-choropleth/CountyChoropleth';
import { ForceDirectedNetwork } from './035-force-directed-network/ForceDirectedNetwork';
import { TreeOfWorldCountries } from './036-tree-of-world-countries/TreeOfWorldCountries';
import { Treemap } from './037-treemap/Treemap';
import { ScatterplotMatrix } from './038-scatterplot-matrix/ScatterplotMatrix';
import { ParallelCoordinatesWithBrushing } from './039-parallel-coordinates-with-brushing/ParallelCoordinatesWithBrushing';
import { CoordinatedMapTimeHistogram } from './040-coordinated-map-time-histogram/CoordinatedMapTimeHistogram';
import { QuantizedVoronoiTooltip } from './041-quantized-voronoi-tooltip/QuantizedVoronoiTooltip';
import { RankedLanguagesByCensusPopulation } from './042-ranked-languages-by-census-population/RankedLanguagesByCensusPopulation';
import { LanguagePopulationGroupedBars } from './043-language-population-grouped-bars/LanguagePopulationGroupedBars';
import { Dendrogram } from './044-dendrogram/Dendrogram';
import { CirclePacking } from './045-circle-packing/CirclePacking';

import { InteractiveStarWarsNetwork } from './046-interactive-star-wars-network/InteractiveStarWarsNetwork';

import { ColorScaleTypes } from './047-color-scale-types/ColorScaleTypes';

import { ColorSchemeGallery } from './048-color-scheme-gallery/ColorSchemeGallery';

import { ColorVisionSimulation } from './049-color-vision-simulation/ColorVisionSimulation';

import { SpeciesScatterPlot } from './050-species-scatter-plot/SpeciesScatterPlot';

import { AccessibleScatterPlot } from './051-accessible-scatter-plot/AccessibleScatterPlot';

import { MigrantDeathsExplorer } from './052-migrant-deaths-explorer/MigrantDeathsExplorer';

import { MusicStreamgraph } from './053-riaa-music-format-streamgraph/MusicStreamgraph';

import { ColorScaleLaboratory } from './054-color-scale-laboratory/ColorScaleLaboratory';

import { ChoroplethColorDesign } from './055-choropleth-color-design/ChoroplethColorDesign';

import { VisualEncodingLaboratory } from './056-visual-encoding-laboratory/VisualEncodingLaboratory';

export interface Example {
  id: string;
  name: string;
  component: ComponentType;
}

export const examples: Example[] = [
  {
    id: '1',
    name: 'Pseudo Scatter Plot',
    component: PseudoScatterPlot,
  },
  {
    id: '2',
    name: 'Pseudo Bar Chart',
    component: PseudoBarChart,
  },
  {
    id: '3',
    name: 'Pseudo Line Chart',
    component: PseudoLineChart,
  },
  {
    id: '4',
    name: 'Responding to Resize',
    component: RespondingToResize,
  },
  {
    id: '5',
    name: 'Responsive Pseudo Scatter Plot',
    component: ResponsivePseudoScatterPlot,
  },
  {
    id: '6',
    name: 'Loading and Summarizing Data',
    component: LoadingAndSummarizingData,
  },
  {
    id: '7',
    name: 'Basic Scatter Plot',
    component: ScatterplotBasic,
  },
  {
    id: '8',
    name: 'Scatter Plot',
    component: ScatterPlot,
  },
  {
    id: '9',
    name: 'Clickable Circles',
    component: ClickableCircles,
  },
  {
    id: '10',
    name: 'Hovering',
    component: Hovering,
  },
  {
    id: '11',
    name: 'Tooltips',
    component: Tooltips,
  },
  {
    id: '12',
    name: 'Vanilla Tooltips',
    component: VanillaTooltips,
  },
  {
    id: '13',
    name: 'Interactive Color Legend',
    component: InteractiveColorLegend,
  },
  {
    id: '14',
    name: 'Scatter Plot with Menus',
    component: ScatterPlotWithMenus,
  },
  {
    id: '15',
    name: 'Scatter Plot Explorer',
    component: ScatterPlotExplorer,
  },
  {
    id: '16',
    name: 'Species Bar Chart',
    component: SpeciesBarChart,
  },
  {
    id: '17',
    name: 'Scatter Plot and Bar Chart',
    component: ScatterPlotAndBarChart,
  },
  {
    id: '18',
    name: 'Brush Scatter to Bars',
    component: BrushScatterToBars,
  },
  {
    id: '19',
    name: 'Interactive Histogram',
    component: SingleHistogram,
  },
  {
    id: '20',
    name: 'Basic Histogram',
    component: BasicHistogram,
  },
  {
    id: '21',
    name: 'Small Multiples of Histograms',
    component: SmallMultiplesHistograms,
  },
  {
    id: '22',
    name: 'Histogram with Brushing',
    component: HistogramWithBrushing,
  },
  {
    id: '23',
    name: 'Crossfiltered Histograms',
    component: CrossfilteredHistograms,
  },
  {
    id: '24',
    name: 'Matching Records Table',
    component: CrossfilteringRecordsTable,
  },
  {
    id: '25',
    name: 'Labeled Marks and Channels',
    component: LabeledMarksAndChannels,
  },
  {
    id: '26',
    name: 'Ranked Population Bar Chart',
    component: RankedPopulationBarChart,
  },
  { id: '27', name: 'Grouped Bar Chart', component: GroupedBarChart },
  { id: '28', name: 'Stacked Bar Chart', component: StackedBarChart },
  {
    id: '29',
    name: 'Normalized Stacked Bar Chart',
    component: NormalizedStackedBarChart,
  },
  { id: '30', name: 'Simple Line Chart', component: SimpleLineChart },
  { id: '31', name: 'Multiple-Line Chart', component: MultiLineChart },
  {
    id: '32',
    name: 'Stacked Area and Streamgraph',
    component: StackedAreaAndStreamgraph,
  },
  { id: '33', name: 'Simple County Map', component: SimpleCountyMap },
  { id: '34', name: 'County Choropleth', component: CountyChoropleth },
  { id: '35', name: 'Force-Directed Network', component: ForceDirectedNetwork },
  {
    id: '36',
    name: 'Tree of World Countries',
    component: TreeOfWorldCountries,
  },
  { id: '37', name: 'Treemap', component: Treemap },
  { id: '38', name: 'Scatterplot Matrix', component: ScatterplotMatrix },
  {
    id: '39',
    name: 'Parallel Coordinates with Brushing',
    component: ParallelCoordinatesWithBrushing,
  },
  {
    id: '40',
    name: 'Coordinated Map and Time Histogram',
    component: CoordinatedMapTimeHistogram,
  },
  {
    id: '41',
    name: 'Quantized Voronoi Tooltip',
    component: QuantizedVoronoiTooltip,
  },
  // prettier-ignore
  { id: '42', name: 'Ranked Languages by Census Population', component: RankedLanguagesByCensusPopulation },
  // prettier-ignore
  { id: '43', name: 'Language Population Grouped Bars', component: LanguagePopulationGroupedBars },
  { id: '44', name: 'Dendrogram', component: Dendrogram },
  { id: '45', name: 'Circle Packing', component: CirclePacking },
  {
    id: '46',
    name: 'Interactive Star Wars Network',
    component: InteractiveStarWarsNetwork,
  },
  { id: '47', name: 'D3 Color Scale Types', component: ColorScaleTypes },
  { id: '48', name: 'D3 Color Scheme Gallery', component: ColorSchemeGallery },
  {
    id: '49',
    name: 'Color Vision Deficiency Simulation',
    component: ColorVisionSimulation,
  },
  { id: '50', name: 'Species Scatter Plot', component: SpeciesScatterPlot },
  {
    id: '51',
    name: 'Accessible Scatter Plot',
    component: AccessibleScatterPlot,
  },
  {
    id: '52',
    name: 'Migrant Deaths Explorer',
    component: MigrantDeathsExplorer,
  },
  {
    id: '53',
    name: 'RIAA Music Format Streamgraph',
    component: MusicStreamgraph,
  },
  {
    id: '54',
    name: 'Color-Scale Laboratory',
    component: ColorScaleLaboratory,
  },
  {
    id: '55',
    name: 'Choropleth Color Design',
    component: ChoroplethColorDesign,
  },
  {
    id: '56',
    name: 'Visual Encoding Laboratory',
    component: VisualEncodingLaboratory,
  },
];

export const examplesMap = new Map(examples.map((ex) => [ex.id, ex]));

export const defaultExample = '1';
