import { motion } from 'framer-motion';

const Conclusion = () => {
    return (
        <section className="section" style={{ textAlign: 'center', minHeight: '60vh' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="glass-card"
                    style={{ padding: '4rem 2rem', background: 'linear-gradient(180deg, rgba(20, 20, 25, 0) 0%, rgba(168, 85, 247, 0.1) 100%)' }}
                >
                    <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Final Conclusion</h2>
                    <p style={{ fontSize: '1.2rem', maxWidth: '800px', margin: '0 auto 2rem', color: '#e2e8f0', lineHeight: '1.8' }}>
                        Increasing my allowance to <span style={{ color: '#a855f7', fontWeight: 'bold' }}>₦100,000 per month</span> is the most responsible choice.
                        It is not a request for luxury, but a strategic investment in my physical health, mental clarity, and academic performance.
                    </p>

                    <div style={{ marginTop: '3rem' }}>
                        <p style={{ fontSize: '0.9rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '2px' }}>
                            Designed & Presented by Kobi
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Conclusion;
