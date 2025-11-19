import dynamic from 'next/dynamic'

const InteractiveMap = dynamic(() => import('./InteractiveMapClient'), {
  ssr: false,
})

export default InteractiveMap
