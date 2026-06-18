import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Counter } from './components/Counter'
import { Timer } from './components/Timer'

export const  App = () => {
  const localValue = window.matchMedia('(prefers-color-scheme: dark}').matches;
  const [isDark, setIsDark] = useState(false)//useLocalStorage("isDark",false);
  const [cities, setCities] = useState("");

  return (
    <div className="App"
      data-theme={isDark ? "dark" : "light"}
    >
      <Navbar
        title="React with TS"
        subheading={"Working with Typescript"}
        isChecked={isDark}
        handleChange={()=>setIsDark(!isDark)}
      ></Navbar>


      <Timer></Timer>


      <Footer></Footer>
    </div>
  )
}
