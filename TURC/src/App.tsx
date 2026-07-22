import { ZeroChoiceContainer } from './components/ZeroChoiceContainer';

export function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-start p-3 md:p-8 selection:bg-cyan-500/30 selection:text-cyan-200">
      <ZeroChoiceContainer />
    </div>
  );
}

export default App;
