import { useCallback, useEffect, useRef, useState } from "react";

const Home = () => {
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [character, setCharacter] = useState(false);
  const [password, setPassword] = useState("");
  const passRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += "1234567890";
    if (character) str += "!@#$%^&*()_-+={}/`[]";

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
  }, [length, number, character]);

  const copyPassword = useCallback(() => {
    passRef.current?.select();
    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [passwordGenerator]);

  return (
    <div className="parent">
      <div className="card">
        <h2>Password Generator</h2>
        <input
          type="text"
          value={password}
          placeholder="password"
          readOnly
          ref={passRef}
          style={{ width: "200px", padding: "5px", margin: "5px" }}
        />{" "}
        <button type="button" onClick={copyPassword}>
          Copy
        </button>
        <br />
        <input
          type="range"
          min={6}
          max={100}
          value={length}
          onChange={(e) => setLength(e.target.value)}
        />
        <label htmlFor="password-length">Length: {length}</label>
        <br />
        <input
          id="include-number"
          type="checkbox"
          checked={number}
          onChange={() => setNumber((prev) => !prev)}
        />
        <label htmlFor="include-number">Number</label>
        <br />
        <input
          id="include-character"
          type="checkbox"
          checked={character}
          onChange={() => setCharacter((prev) => !prev)}
        />
        <label htmlFor="include-character">Character</label>
      </div>
    </div>
  );
};

export default Home;
