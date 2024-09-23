// This component it can be reused for anything thatt has steps.
const Instrucctions = ({ title, steps }) =>
    <section
        className="instructions"
    >
        <h2>{title}</h2>
        {
            steps.map((step, i) =>
                <p key={i}>{step}</p>
            )
        }
    </section>


export default Instrucctions;