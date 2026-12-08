import { Component, type ReactNode } from 'react'

/**
 * Si un trozo diferido no llega (red caída o despliegue nuevo), pinta el
 * respaldo en lugar de vaciar la página.
 */
export default class LazyBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children
  }
}
