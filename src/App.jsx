import { useState } from "react";
import EyeChanger from "./EyeChanger";
import Input from "./Input";
import Counter from "./Counter";
// 인풋 밸류따기
// <input
//   onChange={(e) => {
//     setIcecreamLength((prev) => e.target.value.length);
//   }}
//   placeholder="영어로 아이스크림 이름"
//   type="text"
// />

// function App() {
//   const [backgroundColor, setBackgroundColor] = useState("red");
//   const change = () => {
//     setBackgroundColor((prev) => {
//       if (prev == "red") {
//         return "orange";
//       } else if (prev == "orange") {
//         return "yellow";
//       } else if (prev == "yellow") {
//         return "green";
//       } else if (prev == "green") {
//         return "blue";
//       } else if (prev == "blue") {
//         return "navy";
//       } else if (prev == "navy") {
//         return "purple";
//       } else if (prev == "purple") {
//         return "red";
//       }
//     });
//   };

//   return (
//     //<EyeChanger />
//     <>
//       <div
//         onClick={change}
//         style={{
//           width: "100px",
//           height: "100px",
//           backgroundColor: backgroundColor,
//         }}
//       ></div>
//     </>
//   );
// }

// 배열방법
//   function App() {
//   const colors = ["red", "orange", "yellow", "green", "blue", "navy", "purple"];
//   const [index, setIndex] = useState(0);

//   const change = () => setIndex((prev) => (prev + 1) % colors.length);
//   return (
//     //<EyeChanger />
//     <>
//       <div
//         onClick={change}
//         style={{
//           width: "100px",
//           height: "100px",
//           backgroundColor: colors[index],
//         }}
//       ></div>
//     </>
//   );
// }

// 오브젝트 방법

// function App() {
//   const colorMap = {
//     red: "orange",
//     orange: "yellow",
//     yellow: "green",
//     green: "blue",
//     blue: "navy",
//     navy: "purple",
//     purple: "red",
//   };

//   const [backgroundColor, setBackgroundColor] = useState("red");

//   const change = () => {
//     setBackgroundColor((prev) => colorMap[prev]);
//   };

//   return (
//     <div
//       onClick={change}
//       style={{
//         width: 100,
//         height: 100,
//         backgroundColor,
//       }}
//     ></div>
//   );
// }

// 오브젝트 2개 컨트롤
// function App() {
//   const [backgroundCol, setBackgroundCol] = useState("black");
//   const [size, setSize] = useState("small");
//   const bg = {
//     black: "red",
//     red: "pink",
//     pink: "yellow",
//     yellow: "black",
//   };
//   const changeColor = () => {
//     setBackgroundCol((prev) => bg[prev]);
//   };

//   const sizes = {
//     small: "10px",
//     medium: "50px",
//     large: "100px",
//   };
//   const changeSize = () => {
//     setSize(
//       (prev) => {
//         if (prev == "small") {
//           return "medium";
//         } else if (prev == "medium") {
//           return "large";
//         } else {
//           return "small";
//         }
//       }
//       // prev === "small" ? "medium" : prev === "medium" ? "large" : "small"
//     );
//   };

//   return (
//     <>
//       <div
//         style={{
//           width: sizes[size],
//           height: sizes[size],
//           backgroundColor: backgroundCol,
//         }}
//       ></div>
//       <button onClick={changeSize}>Size</button>
//       <button onClick={changeColor}>Color</button>
//     </>
//   );
// }

function App() {
  const [count, setCount] = useState(0);
  const price = 1500;
  const total = price * count;

  return (
    <>
      <Counter count={count} setCount={setCount} />
      <span>총 가격 : {total}</span>
    </>
  );
}

export default App;
