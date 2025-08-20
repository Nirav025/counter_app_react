import { Component } from "react";



class ClassCounter extends Component {
    constructor() {
        super()

        this.state = {
            count: 0,
        }
    }


    plus = () => {
        this.setState({
            count: this.state.count + 1,
        })
    }

    minus = () => {
        this.setState({
            count: this.state.count > 0 ? this.state.count - 1 : 0
        })
    }


    render() {
        return (
            <>

                <div className="card counter-card m-5">
                    <div className="counter-title">Counter Using Class Component</div>

                    <div className="d-flex justify-content-center align-items-center">

                        <button onClick={this.minus} id="decrement" className="counter-btn btn-decrement">-</button>
                        <div id="counter" className="counter-display">{this.state.count}</div>
                        <button onClick={this.plus} id="increment" className="counter-btn btn-increment">+</button>

                    </div>
                </div>


                
               

            </>
        )
    }

}


export default ClassCounter;