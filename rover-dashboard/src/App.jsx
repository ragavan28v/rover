import { useState } from 'react';
import MissionControlLayout from './components/MissionControlLayout';
import LoadingScreen from './components/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  if (isLoading) {
    return <LoadingScreen onComplete={() => setIsLoading(false)} />;
  }

  return <MissionControlLayout />;
}

export default App;
