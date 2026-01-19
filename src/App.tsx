import { useEffect, useMemo, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Routes, Route } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import type { RootState } from './store'
import { increment } from './features/counterSlice'

function Home() {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()
  const ref = useRef<HTMLDivElement | null>(null)
  const countRef = useRef(0)


  useEffect(() => {
    console.log('Home mounted', count)
  }, [])
  // thường dùng để render tránh render nhiều lần 
  const countMemo = useMemo(() =>  <p> countMemo is {count}</p>, [count])

  // 2s
  return (
    <>
      {countRef.current % 2 === 0 && countRef.current > 0 && <div>Portfolio App</div>}
      <div ref={ref}>
        <div>
          <a href="https://vite.dev" target="_blank">
            <img src={viteLogo} className="logo" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank">
            <img src={reactLogo} className="logo react" alt="React logo" />
          </a>
        </div>
        <h1>Vite + React</h1>
        <div className="card">
          <button
            onClick={() => {
              dispatch(increment())
              // countRef.current += 1
            }}
          >
            count is {count}
          </button>
          {countMemo}
          <p>
            Edit <code>src/App.tsx</code> and save to test HMR
          </p>
        </div>
        <p className="read-the-docs">Click on the Vite and React logos to learn more</p>
      </div>
    </>
  )
}

// Home is a simple component; memoization wasn't applied here intentionally.

function About() {
    const count = useSelector((state: RootState) => state.counter.value)
  const countMemo = useMemo(() =>  <p> countMemo is {count}</p>, [count])

  return (
    <div style={{ padding: 20 }}>
      <h2>About</h2>
      <p>This is a minimal About page for the portfolio demo.</p>
      {countMemo}
    </div>
  )
}

function App() {
  return (
    <div>
      <nav style={{ padding: 12 }}>
        <Link to="/" style={{ marginRight: 12 }}>
          Home
        </Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  )
}

export default App
