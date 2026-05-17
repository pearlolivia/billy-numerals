import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { api } from './services/api.service'
import ROUTES from '@/ROUTES'
import { Button } from './components/Molecules'
import { toast } from 'react-toastify'
import { returnNumericValue } from './util'

function App() {
  const [numerals, setNumerals] = useState<string>('')
  const [numericValue, setNumericValue] = useState<number | null>(null)

  function onSubmit() {
    const { value, isValid } = returnNumericValue(numerals)
    if (!isValid) {
      toast.error('Invalid entry: Please try again.')
      return
    }
    setNumericValue(value)
  }

  return (
    <div className='my-auto relative'>
      <div className='flex flex-col gap-2'>
        <label>Enter Roman Numerals here</label>
        <input className='border' type='text' value={numerals} onChange={(e) => setNumerals(e.target.value)} />
        <Button onClick={onSubmit}>Enter</Button>
      </div>

      {!!numericValue && (
        <div className='absolute -top-20 left-1/2 -translate-x-1/2'>
          <h1 className='text-4xl font-bold'>{numericValue}</h1>
        </div>
      )}
    </div>
  )
}

export default App
