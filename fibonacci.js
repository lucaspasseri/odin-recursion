function fibs(n) {
	if (n <= 0) return [];
	if (n === 1) return [0];

	const arr = [0, 1];

	while (arr.length < n) {
		const prev = arr[arr.length - 1];
		const prevPrev = arr[arr.length - 2];
		arr.push(prev + prevPrev);
	}
	return arr;
}

function fibsRec(n) {
	if (n <= 0) return [];
	if (n === 1) return [0];
	if (n === 2) return [0, 1];

	const prevFibsRec = fibsRec(n - 1); // more efficient
	// const prevFibsRec = [...fibsRec(n - 1)]; // immutability

	const prev = prevFibsRec[prevFibsRec.length - 1];
	const prevPrev = prevFibsRec[prevFibsRec.length - 2];

	prevFibsRec.push(prev + prevPrev);
	return prevFibsRec;
}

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

module.exports = { fibs, fibsRec, fibsRecWithConsoleMessage };
