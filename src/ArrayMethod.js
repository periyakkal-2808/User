import React from 'react';
function ArrayMethod(){
const arr=[1,2,3]
arr.pop();
arr.push(4);
arr.shift();
arr.unshift("hello");
const arr1=[" app "," ban "," che "]
arr1.splice(0,1)
const arr2=[" app "," ban "," che "]
const arr3 = arr1.slice(1,2)
return(
    <>
    <div>
        <p>pop:{arr}</p>
        <p>push:{arr}</p>
        <p>shift:{arr}</p>
        <p>unshift:{arr}</p>
        <p>splice:{arr1}</p>
        <p>slice:{arr3}</p>
    </div>
    </>
)
}
export default ArrayMethod;
