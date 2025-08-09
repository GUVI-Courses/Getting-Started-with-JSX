import React from "react";

export default class GButton extends React.Component {
  constructor(props) {
    super(props);

    this.state = { label: this.props.label };
  }

  render() {
    return <button>{this.state.label}</button>;
  }
}
