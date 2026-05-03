import { Route, Routes } from "react-router-dom"
import Home from "./Home"
import MovieDetail from "./MovieDetail"


const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
      </Routes>

    </div>
  )
}

export default App