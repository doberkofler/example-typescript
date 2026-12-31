// index signatures

type fooType = {
	n1: number;
	n2: number;
	s: string;
};

const fooKeys: {
	n1: 'n1';
	n2: 'n2';
	s: 's';
} = {
	n1: 'n1',
	n2: 'n2',
	s: 's',
};

const foo: fooType = {
	n1: 1,
	n2: 1,
	s: '1',
};

foo['n1'] = 2;
foo['n2'] = 2;
foo['s'] = '2';
foo[fooKeys.n1] = 3;
foo[fooKeys.s] = '3';

const n1 = 'n1';
foo[n1] = 4;

// Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'fooType'.
// No index signature with a parameter of type 'string' was found on type 'fooType'.(7053)
const setToZero_a = (obj: fooType, key: string): void => {
	// @ts-expect-error TS7053 -- A plain string key cannot index fooType without an index signature.
	obj[key] = 0;
};

// Type 'number' is not assignable to type 'never'.(2322)
const setToZero_b = (obj: fooType, key: keyof fooType): void => {
	// @ts-expect-error TS2322 -- Assigning a number to the intersection of all value types yields never.
	obj[key] = 0;
};
setToZero_a(foo, 'n1');
setToZero_b(foo, 'n1');

const setToZero_c = (obj: fooType, key: 'n1' | 'n2'): void => {
	obj[key] = 0;
};
setToZero_c(foo, 'n1');
setToZero_c(foo, 'n2');

let typedKey: keyof fooType;
for (typedKey in foo) {
	const value = foo[typedKey]; // "value" has type "string | number"
	console.log(`key of "${typedKey}" is "${typeof value}"`);
}

// Element implicitly has an 'any' type because expression of type 'string' can't be used to index type 'fooType'.
// No index signature with a parameter of type 'string' was found on type 'fooType'.(7053)
for (const key in foo) {
	// @ts-expect-error TS7053 -- for...in keys are typed as string, which cannot index fooType.
	console.log(`key of "${key}" is "${typeof foo[key]}"`);
}

// A for...in key cannot be annotated with a narrower type (TS2404):
// `for (const key: keyof fooType in foo)` is rejected because the key is always a string.

const getProp = (obj: fooType, key: keyof fooType): string => {
	if (key === fooKeys.s) {
		const value = obj[key];
		return value;
	} else {
		return '';
	}
};
console.log(getProp(foo, 's'));
