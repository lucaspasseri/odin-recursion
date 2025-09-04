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

module.exports = { compare };
