export const FormatIpv4 = (v: any) => {
  if (v === null) {
    return '';
  }
  const value = Number(v.value ?? v);
  const converted = `${(value >> 24) & 0xff}.${(value >> 16) & 0xff}.${
    (value >> 8) & 0xff
  }.${value & 0xff}`;
  return converted;
};
