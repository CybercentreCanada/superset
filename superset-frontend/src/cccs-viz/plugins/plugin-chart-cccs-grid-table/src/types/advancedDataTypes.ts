import { FormatIpv4 } from '../formatters';
import BooleanRenderer from '../renderers/BooleanRenderer';
import Ipv4ValueRenderer from '../renderers/Ipv4ValueRenderer';
import JsonValueRenderer from '../renderers/JsonValueRenderer';
import TimestampValueRenderer from '../renderers/TimestampValueRenderer';

// Key is column advanced type, value is renderer
export const rendererMap = new Map();
rendererMap.set('IPV4', Ipv4ValueRenderer);
rendererMap.set('JSON', JsonValueRenderer);
rendererMap.set('JSONB', JsonValueRenderer);
rendererMap.set('DATE', TimestampValueRenderer);
rendererMap.set('DATETIME', TimestampValueRenderer);
rendererMap.set('TIMESTAMP WITHOUT TIME ZONE', TimestampValueRenderer);
rendererMap.set('TIMESTAMP WITH TIME ZONE', TimestampValueRenderer);
rendererMap.set('DATETIMETZ', TimestampValueRenderer);
rendererMap.set('BOOLEAN', BooleanRenderer);

export const formatterMap = new Map<string, (v: any) => string>([
  ['IPV4', FormatIpv4],
  ['INTERNET_ADDRESS', FormatIpv4],
]);
