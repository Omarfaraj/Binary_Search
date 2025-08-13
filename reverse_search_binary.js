function reverseBinarySearch(arr, target) {
	let left = 0;
	let right = arr.length - 1;

	while (left <= right) {
		const mid = Math.floor((left + right) / 2);

		if (arr[mid] === target) {
			return mid; //Target has been found
		} else if (arr[mid] > target) {
			left = mid + 1; //Searches the right half (descending order)
		}
	}
	return -1; //Target not found
}

/* Key implementation Notes
1. Works on descending-sorted array
2. Comparison direction are flipped compared to standard bnary search
3. Maintains O(log n) time complexity
4. Retruns target index or -1 if not found
*/

/* How to integrate it:
1. Where to place:
 .Create a utils/searchUtil.js file for search algorithms
 .Export the function: export { reverseBinarySearch }
 .Import where needed: import { reverseBinarySearch } from './utils/searchUtils'

2. When to use it:
 .When working with API response sorted in descending order
 .For time-series data sorted reverse-chronological(newest first)
 .When dealing with leadingborads (highest score first)
 .In performance-critical search on large scale dataset
*/
