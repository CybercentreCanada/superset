import { FormatIpv4 } from '../formatters';

export const Ipv4ValueRenderer = (params: {
  value: any;
  valueFormatted: any;
}) => {
  const valueToDisplay = params.valueFormatted ?? params.value;
  return valueToDisplay !== null ? FormatIpv4(Number(valueToDisplay)) : null;
};

export default Ipv4ValueRenderer;
