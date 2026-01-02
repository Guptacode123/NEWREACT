import {Component} from 'react'
import './index.css'
import DenominationItem from '../DenominationItem'

class CashWithdrawl extends Component {
    state={amount:2000}

    withdrawAmount=value=>{
        this.setState(prevState=>({amount:prevState.amount-value}))
    }

    render(){
        const{amount}=this.state
        return(
            <div className='cash-withdrawl-container'>
                <div className="card-container">
                    <div className='user-details'>
                        <div className='user-profile'>
                            S
                        </div>
                        <p className='user-name'>Sarah Williams</p>
                    </div>
                    <div className='balance-details'>
                        <p className='balance-heading'>Your Balance</p>
                        <div className="baance-account-container">
                            <p className="balance-amount">{amount}</p>
                            <p className='in-rupees'>In Rupees</p>
                        </div>
                    </div>
                    <div className='withdrawl-section'>
                        <p className='balance-amount'>Withdraw</p>
                        <p className='balance-heading'>CHOOSE SUM (IN RUPEES)</p>
                        <ul className='denominations-list'>
                            {this.props.denominationsList.map((eachDestinatiion) =>(
                                <DenominationItem key={eachDestinatiion.id} destinationDetails={eachDestinatiion}  withdrawAmount={this.withdrawAmount}/>
                            ))}
                        </ul>
                    </div>

                </div>
            </div>
        )
    }
}


export default CashWithdrawl