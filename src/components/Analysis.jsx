import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

const Analysis = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const currentData = {
        labels: ['Food (Basic)', 'Data', 'Printing', 'Miscellaneous'],
        datasets: [
            {
                data: [21, 37, 10, 32],
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                ],
                borderWidth: 1,
            },
        ],
    };

    const comparisonData = {
        labels: ['Current Allowance', 'Real Necessities'],
        datasets: [
            {
                label: 'Amount (₦)',
                data: [50000, 68000],
                backgroundColor: ['rgba(255, 99, 132, 0.5)', 'rgba(54, 162, 235, 0.5)'],
                borderColor: ['rgba(255, 99, 132, 1)', 'rgba(54, 162, 235, 1)'],
                borderWidth: 2,
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom',
                labels: { color: 'white' }
            },
            title: {
                display: true,
                text: 'Current Spending Breakdown (50k)',
                color: 'white'
            }
        }
    };

    const barOptions = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: true,
                text: 'Allowance vs. Real Needs',
                color: 'white'
            }
        },
        scales: {
            y: {
                beginAtZero: true,
                ticks: { color: '#a1a1aa' },
                grid: { color: 'rgba(255,255,255,0.1)' }
            },
            x: {
                ticks: { color: 'white' },
                grid: { display: false }
            }
        }
    };

    return (
        <section ref={ref} className="section container">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8 }}
            >
                <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
                    The Financial Reality
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <div className="glass-card">
                        <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>Current Allocation</h3>
                        <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
                            <Doughnut data={currentData} options={chartOptions} />
                        </div>
                        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#a1a1aa' }}>
                            Only <strong>21%</strong> spent on food (basic meals). No room for groceries or emergencies.
                        </p>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ marginBottom: '1rem', color: 'var(--text-secondary)' }}>The Deficit</h3>
                        <div style={{ height: '300px' }}>
                            <Bar data={comparisonData} options={barOptions} />
                        </div>
                        <p style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#a1a1aa' }}>
                            Real monthly needs total <strong>₦68,000</strong>, creating a recurring deficit of ₦18,000 that impacts health and focus.
                        </p>
                    </div>
                </div>

            </motion.div>
        </section>
    );
};

export default Analysis;
