
import "../designfile/Home.css"

import { Button } from '../Components/button.jsx'
import { Search } from '../Components/Searchbar.jsx'
import { Chat } from '../Components/Chatbot.jsx'

export function Home() {

  return (
    <> 
        <div className = "searchObj">
          <Search/>
        </div>

        <div className = "chatObj">
          <Chat/>
        </div>
        
    </>
  )
  
}

export default Home;
