import Hero from './components/Hero';
import Analysis from './components/Analysis';
import Impact from './components/Impact';
import Proposal from './components/Proposal';
import Conclusion from './components/Conclusion';

function App() {
  return (
    <div className="App">
      <Hero />
      <Analysis />
      <Impact />
      <Proposal />
      <Conclusion />

      {/* Global Background Elements */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        background: 'radial-gradient(circle at 50% 0%, #1e1b4b 0%, #000000 100%)',
        pointerEvents: 'none'
      }} />
    </div>
  );
}

export default App;
