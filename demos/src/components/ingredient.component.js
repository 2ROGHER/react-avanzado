const Ingredient = ({ amount, measurement, name }) =>
(<li>
    <span className="amount">{amount} </span>
    <span className="measurenment">{measurement} </span>
    <span className="name">{name} </span>

</li>)

export default Ingredient;