import React from 'react';
import { render, unmountComponentAtNode } from 'react-dom';
import { getClockTime } from './lib';
const { Component } = React;

class Clock extends Component {
    constructor(props) {
        super(props);
        this.state = getClockTime();
    }
    componentDidMount() {
        console.log("Starting clock");
        this.ticking = setInterval(() => this.setState(getClockTime()), 1000);
    }
    componentWillUnmount() {
        // cuando se presion en button con el evento 'onClose' el 'ClockComponent' es desmontado.
        // Justo antes de que este component sea removido del DOM, el 'ticking' interval es limpiado para que ya no se
        // ejecute en segundo plano.
        clearInterval(this.ticking);
        console.log("Stopping clock");
    }

    render() {
        const { hours, minutes, seconds, timeOfDay } = this.state
        return (
            <div className="clock">
                <span>{hours}</span>
                <span>:</span>
                <span>{minutes}</span>
                <span>:</span>
                <span>{seconds}</span>
                <span>{timeOfDay}</span>
                <button onClick={this.props.onClose}>x</button>
            </div>
        )
    }
};

render(
    <Clock onClose={() => unmountComponentAtNode(document.getElementById("react-container"))} />,
    document.getElementById("react-container")
);

export default Clock;