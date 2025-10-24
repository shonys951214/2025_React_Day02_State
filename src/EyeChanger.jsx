import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

const EyeChanger = () => {
  //        변수  ,   함수                변수의 기본값
  const [isEyeOff, setIsEyeOff] = useState(false);
  return (
    <>
      {isEyeOff ? (
        <Eye onClick={() => setIsEyeOff((prev) => !prev)} />
      ) : (
        <EyeOff onClick={() => setIsEyeOff((prev) => !prev)} />
      )}
    </>
  );
};
// function App() {
//   const [eye, fill] = useState(true);
//   const handleEye = () => {
//     fill(!eye);
//   };
//   return (
//     <>
//       <div onClick={handleEye}>
//         {eye ? <i class="ri-eye-off-fill"></i> : <i class="ri-eye-fill"></i>}
//       </div>
//     </>
//   );
// }
export default EyeChanger;
