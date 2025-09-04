function mergeSort(arr) {
	if (arr.length <= 1) {
		return arr;
	}

	const mid = Math.floor(arr.length / 2);
	const firstHalf = mergeSort(arr.slice(0, mid));
	const secondHalf = mergeSort(arr.slice(mid));

	console.log({ firstHalf, secondHalf });

	const sortedArr = [];

	let i = 0;
	let j = 0;
	while (i < firstHalf.length && j < secondHalf.length) {
		if (firstHalf[i] < secondHalf[j]) {
			sortedArr.push(firstHalf[i]);
			i += 1;
		} else {
			sortedArr.push(secondHalf[j]);
			j += 1;
		}
	}

	return [...sortedArr, ...firstHalf.slice(i), ...secondHalf.slice(j)];
}

const input = [3, 2, 1];
const input1 = [3, 2, 1, 13, 8, 5, 0, 1];
const input2 = [105, 79, 100, 110];
const input3 = [];
const input4 = [99];
const input5 = [2, 1];

console.log(mergeSort(input1));
console.log(mergeSort(input2));
console.log(mergeSort(input3));
console.log(mergeSort(input4));
console.log(mergeSort(input5));
