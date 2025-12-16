import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Activity, Brain, BatteryWarning, Scale, AlertTriangle, HeartCrack, Frown } from 'lucide-react';

const ImpactCard = ({ icon: Icon, title, items, delay }) => (
    <motion.div
        className="glass-card"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay, duration: 0.5 }}
        style={{ height: '100%' }}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
            <div style={{ padding: '10px', background: 'rgba(255,255,255,0.1)', borderRadius: '12px', color: '#f472b6' }}>
                <Icon size={32} />
            </div>
            <h3 style={{ fontSize: '1.5rem' }}>{title}</h3>
        </div>
        <ul style={{ listStyle: 'none', space: 'y-4' }}>
            {items.map((item, idx) => (
                <li key={idx} style={{ marginBottom: '1rem', display: 'flex', alignItems: 'start', gap: '0.5rem', color: '#cbd5e1' }}>
                    <span style={{ color: '#f472b6', marginTop: '4px' }}>•</span>
                    {item}
                </li>
            ))}
        </ul>
    </motion.div>
);

const Impact = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="section container">
            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.8 }}
            >
                <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>
                    The Human Cost
                </h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    <ImpactCard
                        icon={Activity}
                        title="Physical Health"
                        delay={0.2}
                        items={[
                            <span>Massive weight loss: <strong>86kg → 72kg</strong> (14kg dropped).</span>,
                            "Chronic low energy and fatigue affecting study hours.",
                            "Weakened immune system due to poor nutrition.",
                            "Risk of long-term nutrient deficiencies."
                        ]}
                    />

                    <ImpactCard
                        icon={Brain}
                        title="Mental Well-being"
                        delay={0.4}
                        items={[
                            "Persistent anxiety and cognitive load from financial worry.",
                            "Reduced self-confidence and feelings of autonomy.",
                            "Internalized guilt needing to ask for help repeatedly.",
                            "Social isolation and distraction from academic goals."
                        ]}
                    />
                </div>

                {/* Highlight Box */}
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={isInView ? { scale: 1, opacity: 1 } : {}}
                    transition={{ delay: 0.6, duration: 0.5 }}
                    className="glass-card"
                    style={{
                        marginTop: '3rem',
                        borderColor: '#ef4444',
                        background: 'linear-gradient(45deg, rgba(239, 68, 68, 0.1), transparent)',
                        textAlign: 'center'
                    }}
                >
                    <AlertTriangle style={{ color: '#ef4444', marginBottom: '1rem' }} size={40} />
                    <h3 style={{ color: '#ef4444', marginBottom: '0.5rem' }}>Critical Risk</h3>
                    <p>Continuing on this path risks long-term physical deterioration and academic burnout.</p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default Impact;
