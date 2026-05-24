'use client'
// import SalesLineChart from "@/components/SalesLineChart";
const SalesLineChart = dynamic(()=> import ('@/components/SalesLineChart'))
import dynamic from "next/dynamic";
import { useState } from "react"
const SalesBarChart = dynamic(()=> import ('@/components/Charts').then((mod)=> mod.SalesBarChart));
const SalesAreaChart = dynamic(()=> import('@/components/Charts').then((mod)=> mod.SalesAreaChart));


const Dashboard = () => {
    const [showChart, setShowChart] = useState(false);

    
  return (
    <div className="p-5">
        <h2>Dashboard</h2>

        <div>
            <button onClick={()=>setShowChart(!showChart)}>Click to Show Chart</button>
            {
                showChart && <SalesLineChart></SalesLineChart>
            }

            <SalesBarChart/>
            <SalesAreaChart/>


        </div>
    </div>
  )
}

export default Dashboard