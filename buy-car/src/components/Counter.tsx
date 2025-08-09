type CounterProps = {
  count: number;
  setCount: (value: number) => void; // function type
};

function Counter({ count, setCount }: CounterProps) {
  // Increase function (can also be inside App)
  const increase = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <h1>Counter: {count}</h1>
      <button onClick={increase}>Increase</button>
    </div>
  );
}

export default Counter;