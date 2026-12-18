import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught:", error);
    }
  }

  handleReload = () => {
    window.location.assign("/");
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-[#FFF9F7] px-4 text-center">
          <h1 className="text-3xl font-bold text-[#9C7696] mb-3">
            Algo salió mal
          </h1>
          <p className="text-slate-600 mb-6 max-w-md">
            Ocurrió un error inesperado al cargar la vista. Intenta recargar la página.
          </p>
          <button
            type="button"
            onClick={this.handleReload}
            className="cursor-pointer rounded-xl bg-[#9C7696] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#865d7f]"
          >
            Volver al inicio
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
