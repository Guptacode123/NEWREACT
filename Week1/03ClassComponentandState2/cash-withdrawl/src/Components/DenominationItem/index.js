
import './index.css'

const DenominationItem=props=>{
    const {destinationDetails, withdrawAmount}=props
    const{value}=destinationDetails
    const onDenomination=()=>{
        withdrawAmount(value)
    }
    return(
        <li className="button">
            <button type="button" className="denomination-button" onClick={onDenomination}>{value}</button>
        </li>
    )
}

export default DenominationItem