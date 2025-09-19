// Write your code here
import {Legend, PieChart, Pie, Cell} from 'recharts'

import './index.css'

const VaccinationByGender = props => {
  const {resourceOfGender} = props
  const genderColorMapping = {
    Male: '#f54394',
    Female: '#5a8dee',
    Others: '#2cc6c6',
  }
  if (!resourceOfGender || resourceOfGender.length === 0) {
    return null
  }

  return (
    <div className="barchartOfGenderContainer">
      <h1 className="vaccineByGenderText">Vaccination by gender</h1>

      <PieChart className="pieChart" width={1000} height={300}>
        <Pie
          cx="50%"
          cy="50%"
          data={resourceOfGender}
          startAngle={180}
          endAngle={0}
          outerRadius={120}
          dataKey="count"
          nameKey="gender"
        >
          {resourceOfGender.map(entry => (
            <Cell key={entry.gender} fill={genderColorMapping[entry.gender]} />
          ))}
        </Pie>
        <Legend
          iconType="circle"
          layout="vertical"
          verticalAlign="middle"
          align="right"
        />
      </PieChart>
    </div>
  )
}
export default VaccinationByGender
