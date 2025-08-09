import { useState } from 'react'
import Counter from './components/Counter';

import './App.css'

function App() {
  // count starts at 0
  const [count, setCount] = useState<number>(0);

     return(
<div>
  <Counter count={count} setCount={setCount} />

    
    </div>
     );
  
}

export default App
