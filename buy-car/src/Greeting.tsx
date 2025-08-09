// Step 1: Define a type for props
type GreetingProps = {
  name: string;  // name must be a string
};

// Step 2: Create component with props
function Greeting({ name }: GreetingProps) {
  return <p>Hello {name}, welcome to React + TSX!</p>;
}

export default Greeting;