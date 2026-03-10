import React from "react";

function LogicTest() {
    const reverseString = (str) => {
        return str.split("").reverse().join("");
    };

    const largestNumber = (arr) => {
        return Math.max(...arr);
    };

    const removeDuplicates = (arr) => {
        return [...new Set(arr)];
    };

    return (
        <div>
            <h3>Javascript Logical Test</h3>
            <p>Reverse String: {reverseString("React")}</p>
            <p>Largest Number: {largestNumber([5, 9, 2, 7, 12])}</p>
            <p>RemoveDuplicated: {removeDuplicates([1, 2, 2, 3, 4, 4, 8, 4, 6, 7, 9, 5, 4, 3]).join(", ")}</p>
        </div>
    )
}

export default LogicTest;