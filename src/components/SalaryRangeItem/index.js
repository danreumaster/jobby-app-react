import './index.css'

const SalaryRangeItem = props => {
  const {item, isChecked, onChangeSalaryItem} = props
  const {salaryRangeId, label} = item

  const onChangeSalary = () => {
    onChangeSalaryItem(salaryRangeId)
  }

  return (
    <li className="salary-range-list-item">
      <input
        id={salaryRangeId}
        type="radio"
        name="salary"
        checked={isChecked}
        onChange={onChangeSalary}
      />
      <label htmlFor={salaryRangeId}>{label}</label>
    </li>
  )
}
export default SalaryRangeItem
