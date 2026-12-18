import { FormatIpv4 } from '../formatters';

export const Ipv4ValueRenderer = (params: {
  value: any;
  valueFormatted: any;
}) => {
  return params.value !== null ? FormatIpv4(Number(params.value)) : null;
};

export default Ipv4ValueRenderer;
