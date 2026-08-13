const isPowerOfTwo = (number) => {
  //your code here
	return number>0 && ((number & (number-1))===0);
};
 console.log(isPowerOfTwo(1024));	
console.log(isPowerOfTwo(100));	
 console.log(isPowerOfTwo(0));
console.log(isPowerOfTwo(-2));

const num = parseInt(prompt("Enter a number"));
alert(isPowerOfTwo(num));
