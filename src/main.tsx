import { Component, ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EAF5FF] flex items-center justify-center p-6 text-center">
          <div className="bg-white border-2 border-sky-200 rounded-3xl p-6 max-w-md space-y-4 shadow-sm">
            <h1 className="font-display text-2xl font-extrabold text-slate-800">
              Ôi, có chút trục trặc nhỏ!
            </h1>
            <p className="text-sm text-slate-600">
              Bé hoặc phụ huynh hãy bấm nút bên dưới để tải lại trò chơi nhé.
            </p>
            <button
              type="button"
              onClick={() => {
                try {
                  window.localStorage.removeItem('be_vui_hoc_profile_v1');
                } catch {
                  // Ignore storage errors
                }
                window.location.reload();
              }}
              className="min-h-[48px] px-6 rounded-2xl bg-sky-500 text-white font-bold cursor-pointer"
            >
              Tải lại ứng dụng
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);
