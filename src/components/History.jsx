const History = ({ history }) => {
  return (
    <div className="history">
      <h3>History</h3>
      {history.length === 0 && <p>No calculations yet</p>}
      <ul>
        {history.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default History;
