const Card = ({ name }) => {
  return (
    <div className="card">
      <h1>{name}</h1>
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Rem,
        accusamus.
      </p>
      <button type="button">View Profile</button>
    </div>
  );
};

export default Card;
