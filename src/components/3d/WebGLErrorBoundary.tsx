import React from 'react';

type WebGLErrorBoundaryProps = {
  children: React.ReactNode;
  fallback: React.ReactNode;
};

type WebGLErrorBoundaryState = {
  hasError: boolean;
};

export class WebGLErrorBoundary extends React.Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  state: WebGLErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): WebGLErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}
