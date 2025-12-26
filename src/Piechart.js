import { Cell,Pie,Sector,PieChart,Legend,PieLabelRenderProps,ResponsiveContainer} from 'recharts';
import React, {PureComponent} from "react";

// #region Sample data


// #endregion
const RADIAN = Math.PI / 180;
const COLORS = ['#A000FF', '#FF9304', '#FDE006'];

const renderCustomizedLabel = ({cx,cy,midAngle,innerRadius,outerRadius,percent,index})=>{
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const ncx = Number(cx);
  const x = ncx + radius * Math.cos(-midAngle * RADIAN);
  const ncy = Number(cy);
  const y = ncy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" 
    textAnchor={x > ncx ? 'start' : 'end'} 
    dominantBaseline="central">
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export default function PieChartComponent({ data }) {
  return ( <>
    <ResponsiveContainer width="100%" height={250}>
    <PieChart width={400} height={400}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        labelLine={false}
        label={renderCustomizedLabel}
        outerRadius={80}
        fill="#8884d8"
        dataKey="value" >
        {data.map((entry, index) => (
          <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]}/>

        ))}
      </Pie>
      <Legend iconType="rect" verticalAlign="bottom"/>
    </PieChart>
    </ResponsiveContainer>
    </>
  );
}