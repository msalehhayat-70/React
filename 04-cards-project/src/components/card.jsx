function Card(props) {
  return (
    <div className="card">

      <div className="top">
        <img src={props.logo} alt="" />

        <button>Save ♡</button>
      </div>

      <p>
        {props.company} • {props.time}
      </p>

      <h2>{props.title}</h2>

      <div className="tags">
        <span>{props.type}</span>
        <span>{props.level}</span>
      </div>

      <div className="bottom">
        <h3>{props.salary}</h3>

        <button>Apply Now</button>
      </div>

    </div>
  );
}

export default Card;