// Write your code here
import {Legend, PieChart, Pie, Cell} from 'recharts'

import './index.css'

const VaccinationByAge = props => {
  const {resourceOfAge} = props
  console.log(resourceOfAge)
  const ageColorMapping = {
    '18-44': '#2cc6c6',
    '45-60': '#a3df9f',
    'Above 60': '#64c2a6',
  }
  if (!resourceOfAge || resourceOfAge.length === 0) {
    return null
  }
  return (
    <div className="barchartOfAgeContainer">
      <h1 className="vaccineByAgeText">Vaccination by Age</h1>
      <PieChart className="pieChart" width={1000} height={300}>
        <Pie
          cx="50%"
          cy="50%"
          data={resourceOfAge}
          startAngle={0}
          endAngle={360}
          outerRadius={120}
          dataKey="count"
          nameKey="age"
        >
          {resourceOfAge.map(entry => (
            <Cell key={entry.age} fill={ageColorMapping[entry.age]} />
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

export default VaccinationByAge
