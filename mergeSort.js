function ownSort(arr) {
	if (arr.length <= 1) return arr;

	if (arr.length === 2) {
		const a = arr[0];
		const b = arr[1];

		if (a > b) {
			arr[0] = b;
			arr[1] = a;
		}
		return arr;
	}

	let min = Infinity;
	let max = -Infinity;

	while (true) {
		let i = 0;
		while (true) {
			if (i + 1 > arr.length - 1) {
				break;
			}
			const [a, b] = mergeSort(arr.slice(i, i + 2));
			arr[i] = a;
			arr[i + 1] = b;
			i += 1;
			if (a < min) {
				min = a;
			}
			if (b > max) {
				max = b;
			}
		}
		if (min === arr[0] && max === arr[arr.length - 1]) return arr;
	}
}
const input = [3, 2, 1];
const input1 = [3, 2, 1, 13, 8, 5, 0, 1];
const input2 = [105, 79, 100, 110];
const input3 = [];
const input4 = [99];
const input5 = [2, 1];

// console.log(ownSort(input1));
// console.log(ownSort(input2));
// console.log(ownSort(input3));
// console.log(ownSort(input4));
// console.log(ownSort(input5));

function mergeSort(arr) {
	if (arr.length <= 1) {
		return arr;
	}

	const half = arr.length / 2;

	const firstHalf = arr.slice(0, half);
	const secondHalf = arr.slice(half);

	const firstSorted = mergeSort(firstHalf);
	const secondSorted = mergeSort(secondHalf);

	const sortedArr = [];

	while (firstSorted.length > 0 || secondSorted.length > 0) {
		const left = firstSorted[0];
		const right = secondSorted[0];
		if (left < right || right === undefined) {
			sortedArr.push(firstSorted.shift());
		} else {
			sortedArr.push(secondSorted.shift());
		}
	}
	return sortedArr;
}

console.log(mergeSort(input1));
console.log(mergeSort(input2));
console.log(mergeSort(input3));
console.log(mergeSort(input4));
console.log(mergeSort(input5));
