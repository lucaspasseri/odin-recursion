function fibs(n, arr = []) {
	if (n <= 0) return arr;
	arr.push(0);
	if (n === 1) return arr;
	arr.push(1);

	while (arr.length < n) {
		const prev = arr[arr.length - 1];
		const prevPrev = arr[arr.length - 2];
		arr.push(prev + prevPrev);
	}
	return arr;
}

function fibsRec(n) {
	if (n <= 0) {
		return [];
	}
	if (n === 1) {
		return [0];
	}

	if (n === 2) {
		return [0, 1];
	}

	const prevFibsRec = fibsRec(n - 1);

	const prev = prevFibsRec[prevFibsRec.length - 1];
	const prevPrev = prevFibsRec[prevFibsRec.length - 2];

	prevFibsRec.push(prev + prevPrev);
	return prevFibsRec;
}

function compare(f1, f2, arr) {
	function test(fn, value) {
		const start = performance.now();
		const result = fn(value);
		const duration = performance.now() - start;

		return [result, duration];
	}

	arr.forEach(value => {
		const [result1, duration1] = test(f1, value);
		const [result2, duration2] = test(f2, value);

		console.log({ f1: `${result1} - ${duration1}` });
		console.log({ f2: `${result2} - ${duration2}` });
	});
}

const tests = [-3, 0, 1, 2, 3, 8, 20, 40, 80];

compare(fibs, fibsRec, tests);

function fibsRecWithConsoleMessage(n) {
	console.log("This was printed recursively");
	if (n <= 0) {
		return [];
	}
	if (n === 1) {
		return [0];
	}

	if (n === 2) {
		return [0, 1];
	}

	const prevFibsRec = fibsRecWithConsoleMessage(n - 1);

	const prev = prevFibsRec[prevFibsRec.length - 1];
	const prevPrev = prevFibsRec[prevFibsRec.length - 2];

	prevFibsRec.push(prev + prevPrev);
	return prevFibsRec;
}

console.log(fibsRecWithConsoleMessage(8));
