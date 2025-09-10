Introduction:
                Map,Fliter and Reduce are array methods in JS, Each one will iterate over an array and perform transformation or commutation and returns the new array based on the result of the function

Map: 
            Map() is the which is used to create a new array from a exisiting one by applying a function to each one of the element in first array.

Syntax : 

            var new_array = arr.map(function callback(element, index, array) {
            // Return value for new_array
            }[, thisArg])

Filter:
            Filter() takes each element in the array and applies a condition statement , if the condition is true then the element gets pushed to output array.

Syntax:
            var new_array = arr.filter(function callback(element, index, array) {
            // Return true or false
            }[, thisArg])

Reduce:
            The Reduce() used to reduce the number of elements in an array to a single element , to get output function it uses reducer function on each element of an array.

Syntax:
            arr.reduce(callback[, initialValue])
