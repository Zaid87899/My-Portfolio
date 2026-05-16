import Navbar from './component/Navbar'
import About from './section/About'
import Contact from './section/Contact'
import Home from './section/Home'
import Skills from './section/Skills'
import Footer from './section/Footer'
import Projects from './section/Projects'



export default function App(){
    return(
<div className="relative gradient text-white">
 <Navbar/>
 <Home/>
 <About/>
 <Skills/>
 <Projects/>
 <Contact/>
 <Footer/>
 </div>
    )
}