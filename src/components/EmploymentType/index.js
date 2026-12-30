import EmploymentTypeItem from '../EmploymentTypeItem'
import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const EmployementType = props => {
  const {selectedEmploymentTypesList, onChangeEmploymentFilter} = props

  const onChangeEmploymentTypeItem = id => {
    let updatedSelectedEmploymentTypesList
    if (selectedEmploymentTypesList.includes(id)) {
      updatedSelectedEmploymentTypesList = selectedEmploymentTypesList.filter(
        item => item !== id,
      )
    } else {
      updatedSelectedEmploymentTypesList = [...selectedEmploymentTypesList, id]
    }

    onChangeEmploymentFilter(updatedSelectedEmploymentTypesList)
  }

  return (
    <div className="employment-type-container">
      <h1 className="employment-type-heading">Type of Employment</h1>
      <ul className="employment-type-list">
        {employmentTypesList.map(item => (
          <EmploymentTypeItem
            key={item.employmentTypeId}
            item={item}
            onChangeEmploymentTypeItem={onChangeEmploymentTypeItem}
            isChecked={selectedEmploymentTypesList.includes(
              item.employmentTypeId,
            )}
          />
        ))}
      </ul>
    </div>
  )
}
export default EmployementType
