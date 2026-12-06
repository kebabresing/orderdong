import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error?.message || 'Terjadi kesalahan yang tidak terduga.'
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('[ErrorBoundary] Uncaught UI error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleResetAndReload = () => {
    try {
      localStorage.removeItem('jasdor_cart');
      localStorage.removeItem('jasdor_selected_outlet');
      localStorage.removeItem('jasdor_user_lat');
      localStorage.removeItem('jasdor_user_lng');
      localStorage.removeItem('jasdor_user_acc');
    } catch {
      // ignore storage errors
    }
    window.location.hash = '';
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f2f2f7] flex items-center justify-center p-5">
          <div className="w-full max-w-[380px] bg-white rounded-3xl border border-[#ececec] shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#fef2f2] text-[#bf1926] mx-auto flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                  d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"
                />
              </svg>
            </div>
            <div>
              <h1 className="text-[17px] font-extrabold text-[#1d1d1f]">
                Halaman Mengalami Kendala
              </h1>
              <p className="text-[12.5px] text-[#6e6e73] mt-1 leading-relaxed">
                Tenang, pesanan kamu aman. Coba muat ulang halaman atau reset data sementara jika kendala berlanjut.
              </p>
            </div>
            <div className="space-y-2 pt-1">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full h-11 rounded-full bg-[#1659b7] hover:bg-[#124a9a] text-white text-[13.5px] font-extrabold transition cursor-pointer"
              >
                Muat Ulang Halaman
              </button>
              <button
                type="button"
                onClick={this.handleResetAndReload}
                className="w-full h-10 rounded-full bg-[#f2f2f7] hover:bg-[#e5e5ea] text-[#1d1d1f] text-[12.5px] font-bold transition cursor-pointer"
              >
                Reset Data &amp; Muat Ulang
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
