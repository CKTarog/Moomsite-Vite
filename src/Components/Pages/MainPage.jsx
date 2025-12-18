import '/src/App.css'
import {Navbar, ScrollSpy, NavMain, Info, CardCarousel, LikesDislikes, Hobbies, Drawings, SingKaraoke, Songs} from '/src/Components'

function App() {
  return (
    <>
    <Navbar>
      <NavMain />
    </Navbar>
    <ScrollSpy>
      <CardCarousel />
      <Info />
      <LikesDislikes />
      <Hobbies>
        <Drawings />
        <SingKaraoke />
        <Songs />
      </Hobbies>
    </ScrollSpy>
    </>
  )
}

export default App
