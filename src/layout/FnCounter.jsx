import { useState } from "react"


const FnCounter = () => {

    const[count, setCount] = useState(0)
   

    function plus (){
        setCount(count + 1)
    }

    function minus(){
        count > 0 ? setCount(count-1) : count
    }

    return(
        <>


         <div className="card counter-card m-5 FnCounter">
                    <div className="counter-title">Counter Using Fn Component</div>

                    <div className="d-flex justify-content-center align-items-center">

                        <button onClick={minus}  id="decrement" className="counter-btn btn-decrement">-</button>
                        <div id="counter" className="counter-display">{count}</div>
                        <button onClick={plus} id="increment" className="counter-btn btn-increment">+</button>

                    </div>
        </div>
        

        </>
    )


}

export default FnCounter;