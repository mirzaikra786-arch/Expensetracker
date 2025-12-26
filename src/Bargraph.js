import {BarChart,Bar,XAxis,YAxis,Tooltip,CartesianGrid,Legend,Cell,ResponsiveContainer} from 'recharts';
// #region Sample data
// #endregion
function Bargraph({data})  {
return( <>
 <div>
<ResponsiveContainer width="417" height={345} >
<BarChart data={data} layout="vertical" width={300}
margin={{ top:5, right:20, left:60, bottom:5 }}>
<XAxis 
type='number' axisLine={false} display="none" />
<YAxis 
type='category' 
height="150" dataKey="name" axisLine={false} 
stroke='black'/>
<Bar dataKey="value" fill="#8884d8" barSize={25} radius={[0,20,20,0]}/>
</BarChart> 
</ResponsiveContainer> 
</div>
</>);
}

export default Bargraph;