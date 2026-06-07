export const LETTER_MAP: Record<string, {key: string, pos: string}> = {
  'A': {key: '2', pos: '1'}, 'B': {key: '2', pos: '2'}, 'C': {key: '2', pos: '3'},
  'D': {key: '3', pos: '1'}, 'E': {key: '3', pos: '2'}, 'F': {key: '3', pos: '3'},
  'G': {key: '4', pos: '1'}, 'H': {key: '4', pos: '2'}, 'I': {key: '4', pos: '3'},
  'J': {key: '5', pos: '1'}, 'K': {key: '5', pos: '2'}, 'L': {key: '5', pos: '3'},
  'M': {key: '6', pos: '1'}, 'N': {key: '6', pos: '2'}, 'O': {key: '6', pos: '3'},
  'P': {key: '7', pos: '1'}, 'Q': {key: '7', pos: '2'}, 'R': {key: '7', pos: '3'}, 'S': {key: '7', pos: '4'},
  'T': {key: '8', pos: '1'}, 'U': {key: '8', pos: '2'}, 'V': {key: '8', pos: '3'},
  'W': {key: '9', pos: '1'}, 'X': {key: '9', pos: '2'}, 'Y': {key: '9', pos: '3'}, 'Z': {key: '9', pos: '4'},
};

export const SYMBOL_MAP_ENC: Record<string, string> = {
  '.': '_1',
  ',': '_*2',
  '?': '_*3',
  '!': '_*4',
  '@': '_*5',
  ':': '_*6',
  ' ': '_0_',
};

export const SYMBOL_MAP_DEC: Record<string, string> = Object.fromEntries(
  Object.entries(SYMBOL_MAP_ENC).map(([k, v]) => [v, k])
);

export const KEY_POS_TO_LETTER: Record<string, Record<string, string>> = {};
for (const [letter, {key, pos}] of Object.entries(LETTER_MAP)) {
  if (!KEY_POS_TO_LETTER[key]) KEY_POS_TO_LETTER[key] = {};
  KEY_POS_TO_LETTER[key][pos] = letter;
}

export function encodeToSKCL(input: string): string {
  let output = '';
  let wordKeys = '';
  let wordPos = '';

  const flushWord = () => {
    if (wordKeys.length > 0) {
      output += `${wordKeys}-${wordPos}`;
      wordKeys = '';
      wordPos = '';
    }
  };

  for (let i = 0; i < input.length; i++) {
    const char = input[i].toUpperCase();
    if (LETTER_MAP[char]) {
      wordKeys += LETTER_MAP[char].key;
      wordPos += LETTER_MAP[char].pos;
    } else {
      flushWord();
      if (SYMBOL_MAP_ENC[char]) {
        output += SYMBOL_MAP_ENC[char];
      } else if (SYMBOL_MAP_ENC[input[i]]) {
        output += SYMBOL_MAP_ENC[input[i]];
      } else {
        output += input[i]; // Preserve original character for unknown symbols
      }
    }
  }
  flushWord();
  return output;
}

export function decodeFromSKCL(input: string): string {
  let output = '';
  let i = 0;
  
  while (i < input.length) {
    let matchedSymbol = false;
    for (const [code, sym] of Object.entries(SYMBOL_MAP_DEC)) {
      if (input.startsWith(code, i)) {
        output += sym;
        i += code.length;
        matchedSymbol = true;
        break;
      }
    }
    if (matchedSymbol) continue;
    
    // Look for word encoding format: [KEYS]-[POSITIONS]
    const wordMatch = input.slice(i).match(/^([0-9]+)-([0-9]+)/);
    if (wordMatch) {
      const keys = wordMatch[1];
      const pos = wordMatch[2];
      if (keys.length === pos.length) {
        for (let j = 0; j < keys.length; j++) {
          const k = keys[j];
          const p = pos[j];
          if (KEY_POS_TO_LETTER[k] && KEY_POS_TO_LETTER[k][p]) {
            output += KEY_POS_TO_LETTER[k][p];
          } else {
            output += '?'; // Unmatched pos within key
          }
        }
      } else {
        output += wordMatch[0]; // If unbalanced, emit code directly
      }
      i += wordMatch[0].length;
      continue;
    }
    
    // Fallback pass-through for unencoded or unknown characters
    output += input[i];
    i++;
  }
  
  return output;
}
