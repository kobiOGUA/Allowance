import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Check, X, ShieldCheck, Zap } from 'lucide-react';

const ScenarioCard = ({ price, title, pros, cons, outcome, isRecommended, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5 }}
        className="glass-card"
        style={{
            position: 'relative',
            border: isRecommended ? '2px solid #a855f7' : '1px solid var(--glass-border)',
            transform: isRecommended ? 'scale(1.05)' : 'scale(1)',
            zIndex: isRecommended ? 2 : 1,
        }}
    >
        {isRecommended && (
            <div style={{
                position: 'absolute', top: '-15px', left: '50%', transform: 'translateX(-50%)',
                background: 'var(--primary-gradient)', padding: '0.25rem 1rem', borderRadius: '20px',
                fontSize: '0.8rem', fontWeight: 'bold'
            }}>
                RECOMMENDED
            </div>
        )}

        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: isRecommended ? '#d8b4fe' : 'var(--text-secondary)' }}>{title}</h3>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', margin: '0.5rem 0' }}>{price}</div>
            <div style={{ fontSize: '0.9rem', color: isRecommended ? '#a855f7' : '#64748b' }}>per month</div>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', color: '#94a3b8' }}>Benefits</h4>
            {pros.map((p, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                    <Check size={16} color="#4ade80" /> {p}
                </div>
            ))}
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', color: '#94a3b8' }}>Risks</h4>
            {cons.map((c, i) => (
                <div key={i} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#f87171' }}>
                    <X size={16} /> {c}
                </div>
            ))}
        </div>

        <div style={{ marginTop: 'auto', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <p style={{ fontSize: '0.9rem', fontStyle: 'italic', textAlign: 'center', color: isRecommended ? 'white' : '#94a3b8' }}>
                "{outcome}"
            </p>
        </div>
    </motion.div>
);

const Proposal = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="section container">
            <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
            >
                <h2 className="title-gradient" style={{ fontSize: '2.5rem', marginBottom: '1rem', textAlign: 'center' }}>
                    Allowance Scenarios
                </h2>
                <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem' }}>
                    Comparing the sustainability of different funding levels.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', alignItems: 'center' }}>

                    <ScenarioCard
                        title="Current Status"
                        price="₦50,000"
                        delay={0.1}
                        pros={["Basic food", "Data plan", "Printing"]}
                        cons={["Skipped meals", "Weight loss", "Constant stress", "No emergency fund"]}
                        outcome="Survival Mode only. High academic & health risk."
                    />

                    <ScenarioCard
                        title="Stability"
                        price="₦80,000"
                        delay={0.2}
                        pros={["Proper meals", "Groceries", "Basic emergencies"]}
                        cons={["Small buffer (~₦12k)", "Vulnerable to inflation"]}
                        outcome="Basic stability, reduced stress."
                    />

                    <ScenarioCard
                        title="Optimal"
                        price="₦100,000"
                        delay={0.3}
                        isRecommended={true}
                        pros={["Complete nutrition", "Full emergency cover", "Savings capability", "Mental peace"]}
                        cons={["None"]}
                        outcome="Guarantees health, maximum academic focus, and independence."
                    />
                </div>

            </motion.div>
        </section>
    );
};

export default Proposal;
