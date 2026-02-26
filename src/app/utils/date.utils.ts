const BE_OFFSET = 543;

export function toBuddhistEra(yearCE: number): number {
  return yearCE + BE_OFFSET;
}

export function toCommonEra(yearBE: number): number {
  return yearBE - BE_OFFSET;
}

export function formatYear(yearCE: number, lang: 'th' | 'en'): string {
  if (lang === 'th') {
    return `พ.ศ. ${toBuddhistEra(yearCE)}`;
  }
  return `${yearCE} CE`;
}
