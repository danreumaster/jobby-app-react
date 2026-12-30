import './index.css'

const EmploymentTypeItem = props => {
  const {item, onChangeEmploymentTypeItem, isChecked} = props
  const {employmentTypeId, label} = item

  const onChangeEmploymentType = () => {
    onChangeEmploymentTypeItem(employmentTypeId)
  }

  return (
    <li className="employment-type-item">
      <input
        type="checkbox"
        checked={isChecked}
        id={employmentTypeId}
        onChange={onChangeEmploymentType}
      />
      <label htmlFor={employmentTypeId}>{label}</label>
    </li>
  )
}
export default EmploymentTypeItem
