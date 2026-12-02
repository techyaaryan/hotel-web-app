import { useEffect } from 'react';
import { initStayPilot } from './staypilot';
import './index.css';

export default function App() {
  useEffect(() => {
    return initStayPilot();
  }, []);

  return (
    <>
      <div id="app" />
      <dialog id="dialog">
        <button className="close" onClick={() => window.closeDialog?.()} aria-label="Close">
          ✕
        </button>
        <div id="dialogContent" />
      </dialog>
    </>
  );
}
