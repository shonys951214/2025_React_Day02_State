const BoxColChanger = () => {
  const [col, changer] = useState("blue");
  return (
    <div
      onClick={() => {
        changer((prev) => !prev);
      }}
      style={{ width: "100px", height: "100px", backgroundColor: col }}
    ></div>
  );
};

export default BoxColChanger;
