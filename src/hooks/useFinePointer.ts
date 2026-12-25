import { useEffect, useState } from 'react'

/** true em dispositivos com mouse/trackpad (efeitos de cursor só fazem sentido aí). */
export default function useFinePointer() {
  const [fine, setFine] = useState(false)
  useEffect(() => {
    const m = window.matchMedia('(pointer: fine)')
    const update = () => setFine(m.matches)
    update()
    m.addEventListener('change', update)
    return () => m.removeEventListener('change', update)
  }, [])
  return fine
}
