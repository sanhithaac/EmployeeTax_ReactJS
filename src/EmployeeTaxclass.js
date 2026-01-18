import React, { Component } from "react";

class EmployeeTaxClass extends Component {
  constructor(props) {
    super(props);
    this.state = {
      basic: "",
      total: 0,
      grade: "",
      bonus: 0,
    };
  }

  calcSalary = () => {
    const b = Number(this.state.basic);
    const da = 0.3 * b;
    const hra = 0.1 * b;
    const sa = 0.05 * b;
    this.setState({ total: b + da + hra + sa });
  };

  checkGrade = () => {
    const { total } = this.state;
    let grade = "";
    if (total >= 10000 && total <= 20000) grade = "A";
    else if (total <= 30000) grade = "B";
    else if (total <= 40000) grade = "C";
    else grade = "EXC";
    this.setState({ grade });
  };

  checkBonus = () => {
    const { grade, basic } = this.state;
    let bonus = 0;
    if (grade === "A") bonus = 0.15 * basic;
    else if (grade === "B") bonus = 0.12 * basic;
    else if (grade === "C") bonus = 0.06 * basic;
    else bonus = 0.05 * basic;
    this.setState({ bonus });
  };

  render() {
    return (
      <div className="calc-wrapper">
        <h1 className="title">EMPLOYEE TAX (CLASS)</h1>

        <div className="panel">
          <label>BASIC PAY</label>
          <input
            type="number"
            value={this.state.basic}
            onChange={(e) => this.setState({ basic: e.target.value })}
          />

          <div className="output-box">
            <p>Total Salary: {this.state.total}</p>
            <p>Grade: {this.state.grade}</p>
            <p>Bonus: {this.state.bonus}</p>
          </div>

          <div className="button-grid">
            <button onClick={this.calcSalary}>TOTAL SALARY</button>
            <button onClick={this.checkGrade}>CHECK GRADE</button>
            <button onClick={this.checkBonus}>CHECK BONUS</button>
          </div>
        </div>
      </div>
    );
  }
}

export default EmployeeTaxClass;
