function scalar(input: any, out: string): string | undefined {
	if (typeof input === 'string') {
		out += input;
		input = input.length;
		return out + (input !== (input & 255) ? 's' + input : (sizes[input] ??= 's' + input));
	}
	if (typeof input === 'number') {
		if (input - input !== 0) return out + 'l';
		return out + (input !== (input & 255) ? 'n' + input : (numbers[input] ??= 'n' + input));
	}
	if (input === null) return out + 'l';
	if (typeof input === 'boolean') return out + (input ? 't' : 'f');
	if (typeof input === 'bigint') return out + 'n' + input;
	return;
}

function write(input: any, out: string, seen?: any[]): string | undefined {
	let owner, tmp;
	for (;;) {
		if (input === null || typeof input !== 'object') return scalar(input, out);
		if (input instanceof RegExp) return scalar('' + input, out) + 'e';
		if (input instanceof Date) return scalar(+input, out) + 'e';
		if (seen && (tmp = seen.indexOf(input) + 1)) return scalar(tmp, out) + '~';

		if (owner || typeof input.toJSON !== 'function' || ArrayBuffer.isView(input)) break;
		owner = input;
		input = input.toJSON();
	}

	let map, keys, kept;
	let i = 0;
	if (seen) seen.push(owner || input);
	else seen = [owner || input];

	if (Array.isArray(input)) {
		while (i < input.length) {
			tmp = input[i++];
			out = scalar(tmp, out) ?? write(tmp, out, seen) ?? out + 'l';
		}
		out = scalar(i, out) + 'a';
	} else if (input instanceof Set) {
		for (tmp of input) out = scalar(tmp, out) ?? write(tmp, out, seen) ?? out + 'l';
		out = scalar(input.size, out) + 'o';
	} else {
		if (input instanceof Map) {
			keys = [];
			map = [];
			for (tmp of input) {
				if (typeof tmp[0] === 'string') keys.push(tmp[0]);
				else if ((tmp = write(tmp[1], write(tmp[0], '', seen) ?? 'u', seen))) map.push(tmp + 'n');
			}
		} else if (input[Symbol.toStringTag] && !ArrayBuffer.isView(input)) {
			throw new Error('Unsupported value');
		}

		for (tmp of (keys = sort(keys ?? Object.keys(input)))) {
			if (kept) kept[i] = tmp;
			tmp = map ? input.get(tmp) : input[tmp];
			if ((tmp = scalar(tmp, out) ?? write(tmp, out, seen))) {
				out = tmp;
				i++;
			} else (kept ??= [...keys]).pop();
		}
		out += (kept ? sort(kept) : keys).i;
		if (map) for (tmp of map.sort()) out += tmp;
	}

	seen.pop();
	return out;
}

function sort(raw: string[]) {
	let n = raw.length;
	let key, hit: any;
	let i = n,
		slot = 0;
	while (i--) {
		key = raw[i];
		slot = (slot * 5 + key.length * key.charCodeAt(key.length >> 1)) & 1023;
	}

	hit = cache[slot];
	if (hit && hit.length == n) {
		while (++i < n && raw[i] === hit.raw[i]);
		if (i == n && hit.i[0]) return hit; // flatten the cached id
	}

	hit = [...raw].sort();
	hit.i = write(hit, '') + 'o';
	hit.raw = raw;
	return n > 300 || hit.i.length > 4096 ? hit : (cache[slot] = hit);
}

/**
 * Canonicalize a value into a stable identity string. Two structurally-equal
 * inputs return the same id, regardless of key order.
 *
 * @example
 * ```ts
 * identify({ a: 1, b: 2 }) === identify({ b: 2, a: 1 }); // true
 * ```
 */
export function identify<T>(input: T): string {
	return write(input, '') ?? 'u';
}

let numbers: string[] = [],
	cache: any[] = Array(1024),
	sizes: string[] = [];
