function Developer(props) {
  return (
    <div>
      <p>Name: {props.name}</p>

      <p>Language: {props.language}</p>

      <p>Level: {props.level}</p>
    </div>
  );
}

function DeveloperProps() {
  return (
    <div>
      <Developer
        name="Kasahun"
        language="JavaScript"
        level="Beginner"
      />

      <Developer
        name="Abebe"
        language="Python"
        level="Intermediate"
      />
    </div>
  );
}

export default DeveloperProps;