import { useEffect } from 'react'

export function withLogger(WrappedComponent, componentName) {
  return function WithLogger(props) {
    useEffect(() => {
      console.log(`[${componentName}] mounted`)
      return () => console.log(`[${componentName}] unmounted`)
    }, [])
    return <WrappedComponent {...props} />
  }
}
