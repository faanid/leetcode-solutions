function minWindow(s: string, t: string): string {
    if (t.length > s.length) return "";

    const map: Map<string, number> = new Map();

    for (const char of t) {
        map.set(char, (map.get(char) ?? 0) + 1);
    }

    let left: number = 0;
    let required: number = t.length;

    let minLength: number = Infinity;
    let start: number = 0;

    for (let right: number = 0; right < s.length; right++) {
        const char: string = s[right];

        if (map.has(char)) {
            if (map.get(char)! > 0) {
                required--;
            }

            map.set(char, map.get(char)! - 1);
        }

        while (required === 0) {
            if (right - left + 1 < minLength) {
                minLength = right - left + 1;
                start = left;
            }

            const leftChar: string = s[left];

            if (map.has(leftChar)) {
                map.set(leftChar, map.get(leftChar)! + 1);

                if (map.get(leftChar)! > 0) {
                    required++;
                }
            }

            left++;
        }
    }

    return minLength === Infinity
        ? ""
        : s.substring(start, start + minLength);
}