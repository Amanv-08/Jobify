
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function ApplicationStatusChart({ stats, statsLoading }) {

    const chartData = [
        {
            status: 'Pending',
            count: stats?.statusStats.find(
                (item) => item._id === 'pending'
            )?.count || 0
        },
        {
            status: 'Shortlisted',
            count: stats?.statusStats.find(
                (item) => item._id === 'shortlisted'
            )?.count || 0
        },
        {
            status: 'Rejected',
            count: stats?.statusStats.find(
                (item) => item._id === 'rejected'
            )?.count || 0
        },
        {
            status: 'Accepted',
            count: stats?.statusStats.find(
                (item) => item._id === 'accepted'
            )?.count || 0
        }
    ];

    return (
        <div className='bg-slate-900 border border-slate-800 rounded-2xl p-6 mb-10'>

            <h2 className='text-xl font-bold text-white mb-6'>
                Application Status Overview
            </h2>

            {statsLoading ? (
                <p className='text-slate-400'>
                    Loading graph...
                </p>
            ) : stats ? (

                <ResponsiveContainer width='100%' height={300}>

                    <BarChart data={chartData}>

                        <CartesianGrid
                            strokeDasharray='3 3'
                            stroke='#334155'
                        />

                        <XAxis dataKey='status' stroke='#94a3b8' />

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

                        <Bar
                            dataKey='count'
                            fill='#3b82f6'
                            radius={[6, 6, 0, 0]}
                        />

                    </BarChart>

                </ResponsiveContainer>

            ) : (
                <p className='text-slate-400'>
                    Statistics unavailable.
                </p>
            )}

        </div>
    );
}

export default ApplicationStatusChart;