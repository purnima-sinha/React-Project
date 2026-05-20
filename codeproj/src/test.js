




const findIntersection = (...args) => {
    let commonElArr = [];
    for (let i=0;  i < args?.length; i++) {
        // arr will be ith array to be passed    
       const arr = args[i];
       for(let  j=i; j<args?.length; j++) {
        // args[j] would  be another arrays  to compare
        args[j].forEach(el => {
            if(arr?.find(el)) {
                commonElArr.push(el)
            }
        });
       }
    }
    return commonElArr; 
}

console.log(findIntersection([1, 2, 3], [2, 3, 4], [3, 4, 5]));


// Write a function called findIntersection that accepts an infinite number of arrays (passed as arguments)
// and returns a single array containing the elements that are present in all the input arrays. The function 
// should return the intersection of all arrays, considering only unique elements.
console.log(findIntersection([1, 2, 3], [2, 3, 4], [3, 4, 5])); // Output: [3]
console.log(findIntersection(["apple", "orange"], ["banana", "orange"], ["orange", "grape"])); // Output: ["orange"]
console.log(findIntersection([1, 2], [3, 4])); // Output: []















import React, {useEffect, useState, useRef} from 'react';
 
const Child = ({stateA, stateB}) => {
   useEffect(() => {
       console.log(stateA, stateB);
   }, [stateA]);
 
   return null;
}



1, 100, 2, 100

 
const Parent = () => {
   const [stateA, setStateA] = useState(1);
   const [stateB, setStateB] = useState(100);
   const timerRefs = useRef({});
   const [statetest, setStateTest] = useState('initial  val');
   useEffect(() => {
     timerRefs.current.timerA = setTimeout(() => {
           setStateA((prevStateA) => prevStateA + 1);
       }, 500)
 
       timerRefs.current.timerB = setTimeout(() => {
           setStateB((prevStateB) => prevStateB + 1);
       }, 700)
 
       return () => {
         clearTimeout(timerRefs.current.timerA)
         clearTimeout(timerRefs.current.timerB)
       }
   }, []);

   const parentFuncA = () => {
    console.log("parentFuncA called");
    setStateTest('Val  changed in func')
    // 
   }

   const parentFuncB = () => {
    console.log("parentFuncA called");
    // other func implementation code goes here
   }
 
   return 
   <>
   <Child stateA={stateA} stateB={stateB}  parentFuncA = {parentFuncA}  parentFuncB={parentFuncB} />
   <Child2 stateA={stateA} stateB={stateB}  parentFuncA = {parentFuncA}  parentFuncB={parentFuncB}   statetest={statetest}/>
   </>

}


has context menu


has context menu



