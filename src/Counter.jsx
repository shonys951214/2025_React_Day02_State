const Counter = ({ count, setCount }) => {
  const plus = () => setCount((prev) => prev + 1);
  const minus = () => setCount((prev) => (prev > 0 ? prev - 1 : 0));
  return (
    <>
      <button onClick={minus}>-</button>
      <span>아메리카노 갯수 : {count}</span>
      <button onClick={plus}>+</button>
    </>
  );
};

export default Counter;
