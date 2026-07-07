interface TipsProps {
  tips?: string[];
}

export function Tips({ tips }: TipsProps) {
  if (tips === undefined || tips.length === 0) {
    return null;
  }

  return (
    <section
      style={{
        backgroundColor: '#f7f7f7',
        borderRadius: 8,
        color: '#555',
        marginTop: 24,
        padding: 18,
      }}
    >
      <h3 style={{ fontSize: 16, marginBottom: 10 }}>练习提示</h3>
      <ul style={{ listStylePosition: 'inside', lineHeight: 1.8 }}>
        {tips.map((tip) => (
          <li key={tip}>{tip}</li>
        ))}
      </ul>
    </section>
  );
}
