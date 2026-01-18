import React, { useState } from "react";

function EmployeeTax() {
  const [basic, setBasic] = useState("");
  const [total, setTotal] = useState(0);
  const [grade, setGrade] = useState("");
  const [bonus, setBonus] = useState(0);

  const calcSalary = () => {
    const b = Number(basic);
    const da = 0.3 * b;
    const hra = 0.1 * b;
    const sa = 0.05 * b;
    setTotal(b + da + hra + sa);
  };

  const checkGrade = () => {
    if (total >= 10000 && total <= 20000) setGrade("A");
    else if (total <= 30000) setGrade("B");
    else if (total <= 40000) setGrade("C");
    else setGrade("EXC");
  };

  const checkBonus = () => {
    if (grade === "A") setBonus(0.15 * basic);
    else if (grade === "B") setBonus(0.12 * basic);
    else if (grade === "C") setBonus(0.06 * basic);
    else setBonus(0.05 * basic);
  };

  return (
    <div className="calc-wrapper">
      <h1 className="title">EMPLOYEE TAX</h1>

      <div className="panel">
        <label>BASIC PAY</label>
        <input
          type="number"
          placeholder="Enter Basic Pay"
          value={basic}
          onChange={(e) => setBasic(e.target.value)}
        />

        <label>OUTPUT</label>
        <div className="output-box">
          <p>Total Salary: {total}</p>
          <p>Grade: {grade}</p>
          <p>Bonus: {bonus}</p>
        </div>

        <div className="button-grid">
          <button onClick={calcSalary}>TOTAL SALARY</button>
          <button onClick={checkGrade}>CHECK GRADE</button>
          <button onClick={checkBonus}>CHECK BONUS</button>
        </div>
      </div>
    </div>
  );
}

export default EmployeeTax;
