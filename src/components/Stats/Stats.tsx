import './Stats.css';

const Stats = () => {
    const stats = [
        { label: 'Years of Experience', value: '10+' },
        { label: 'Happy Customers', value: '25K+' },
        { label: 'Active Users', value: '5M' },
    ];

    return (
        <section className="stats-v2">
            <div className="container stats-grid-v2">
                {stats.map((stat, index) => (
                    <div key={index} className="stat-card-v2 animate-fade-up" style={{ animationDelay: `${index * 0.1}s` }}>
                        <span className="stat-value-v2">{stat.value}</span>
                        <span className="stat-label-v2">{stat.label}</span>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Stats;
