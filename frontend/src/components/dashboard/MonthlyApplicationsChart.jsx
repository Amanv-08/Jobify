
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function MonthlyApplicationsChart({ stats, statsLoading }) {

    /* Convert monthly statistics into chart data */
    const monthlyChartData = stats?.monthlyStats?.map((item) => {

        const monthName = new Date(
            item._id.year,
            item._id.month - 1
        ).toLocaleString('en-US', {
            month: 'short'
        });

        return {
            month: `${monthName} ${item._id.year}`,
            applications: item.totalApplications
        };

    }) || [];

    return (
        <div className='bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-10'>

            <h2 className='text-xl font-bold text-white mb-6'>
                Monthly Applications
            </h2>

            {statsLoading ? (
                <p className='text-slate-400'>
                    Loading graph...
                </p>
            ) : monthlyChartData.length === 0 ? (
                <p className='text-slate-400'>
                    No monthly application data available.
                </p>
            ) : (

                <ResponsiveContainer width='100%' height={300}>

                    <LineChart data={monthlyChartData}>

                        <CartesianGrid
                            strokeDasharray='3 3'
                            stroke='#334155'
                        />

                        <XAxis
                            dataKey='month'
                            stroke='#94a3b8'
                        />

                        <YAxis
                            stroke='#94a3b8'
                            allowDecimals={false}
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#0f172a',
                                border: '1px solid #334155',
                                borderRadius: '8px',
                                color: '#fff'
                            }}
                        />

                        <Line
                            type='monotone'
                            dataKey='applications'
                            stroke='#22c55e'
                            strokeWidth={3}
                            dot={{ r: 5 }}
                            activeDot={{ r: 7 }}
                        />

                    </LineChart>

                </ResponsiveContainer>
            )}

        </div>
    );
}

export default MonthlyApplicationsChart;