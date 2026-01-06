import { Link } from "react-router-dom"


export function Navbar(){
    return(
        <>
            <nav>
                <div className = "flex-container">

                    <div className = "obj1">
                        <Link to = "/">
                            <h1>{"Home"}</h1>
                        </Link>
                    </div>
                
                    <div className = "obj2">
                        <Link to = "/Location">
                            <h1>{"Location"}</h1>
                        </Link>
                    </div>

                    <div className = "obj3">
                        <Link to = "/About">
                            <h1>{"About"}</h1>
                        </Link>
                    </div>

                </div>
            </nav>
            
        </>
    )
}
export default Navbar