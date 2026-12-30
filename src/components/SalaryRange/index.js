import SalaryRangeItem from '../SalaryRangeItem'
import './index.css'

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const SalaryRange = props => {
  const {selectedSalaryRangeId, onChangeSalaryFilter} = props

  const onChangeSalaryItem = id => {
    onChangeSalaryFilter(id)
  }

  return (
    <div className="salary-range-container">
      <h1 className="salary-range-heading">Salary Range</h1>
      <ul className="salary-range-list">
        {salaryRangesList.map(item => (
          <SalaryRangeItem
            key={item.salaryRangeId}
            item={item}
            isChecked={item.salaryRangeId === selectedSalaryRangeId}
            onChangeSalaryItem={onChangeSalaryItem}
          />
        ))}
      </ul>
    </div>
  )
}
export default SalaryRange
