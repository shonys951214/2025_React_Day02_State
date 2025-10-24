import { useState } from "react";

// 두개의 값 동시에 바꾸기
// 1. 삼항연산자로 한번에 하는 케이스
// const Age=() => {
//   const [age, setAge] = useState(1);
//   const old = () => {
//     setAge((prev) => prev + 1);
//   };

//   return (
//     <>
//       <span onClick={old}>{age < 8 ? "뭔가이상해" : "초딩뭔가이상해"}</span>
//       <button>나이 : {age}</button>
//     </>
//   );
// }

// export default Age;

// 2. 데이터로 묶어서 하나의 스테이트로 묶어서하기

const Age = () => {
  const [data, setData] = useStatete({ name: "이름", age: 1 });
  const old = () => {
    setData((prev) => {
      if (prev.age >= 7) return { name: "초딩이름", age: prev.age + 1 };
      else return { name: "이름", age: prev.age + 1 };
    });
  };
  return (
    <>
      <span>{data.name}</span>
      <button onClick={old}>나이 : {data.age}</button>
    </>
  );
};

export default Age;
