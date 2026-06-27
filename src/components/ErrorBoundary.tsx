import React, { ErrorInfo, ReactNode } from "react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends React.Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error inside ErrorBoundary:", error, errorInfo);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF8F4] flex flex-col items-center justify-center p-6 text-center select-none">
          <div className="max-w-md w-full bg-white p-8 rounded-2xl shadow-md border border-[#FAF8F4]">
            <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-amber-100">
              <span className="text-2xl text-amber-600">📖</span>
            </div>
            <h1 className="text-2xl font-serif font-semibold text-gray-900 mb-2">
              Algo inesperado aconteceu
            </h1>
            <p className="text-sm text-gray-600 mb-6">
              Pedimos desculpas pelo inconveniente. O aplicativo de Estudo Bíblico encontrou um erro ao processar os dados.
            </p>
            <div className="p-3 bg-red-50 rounded-lg text-left text-xs font-mono text-red-700 max-h-32 overflow-y-auto mb-6">
              {this.state.error?.message ?? "Erro desconhecido"}
            </div>
            <button
              onClick={this.handleReset}
              className="w-full py-3 px-4 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-xl transition duration-150 shadow-sm"
            >
              Reiniciar Aplicativo
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
