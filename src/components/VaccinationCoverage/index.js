// Write your code here
import {BarChart, XAxis, YAxis, Tooltip, Legend, Bar} from 'recharts'

import './index.css'

const VaccinationCoverage = props => {
  const {resourceOfCoverage} = props
  return (
    <div className="barchartOfCoverageContainer">
      <h1 className="chart-head">Vaccination Coverage</h1>
      <BarChart width={1000} height={300} data={resourceOfCoverage}>
        <XAxis dataKey="vaccineDate" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar
          dataKey="dose1"
          name="Dose 1"
          fill="#5a8dee"
          radius={[5, 5, 0, 0]}
        />
        <Bar
          dataKey="dose2"
          name="Dose 2"
          fill="#f54394"
          radius={[5, 5, 0, 0]}
        />
      </BarChart>
    </div>
  )
}

export default VaccinationCoverage
