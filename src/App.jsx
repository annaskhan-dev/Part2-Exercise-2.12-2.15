import { useEffect, useState } from "react";
import personedit from "./services/persons";
import Notification from "./components/Notification";

function App() {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNumber] = useState("");
  const [filter, setFilter] = useState("");

  const [message, setMessage] = useState(null);
  const [messageType, setMessageType] = useState("success");

  useEffect(() => {
    personedit.getAll().then((initialPeople) => {
      setPersons(initialPeople);
    });
  }, []);

const AddPersons = (event) => {
  event.preventDefault();

  // 1. Check duplicate name
  const existingPerson = persons.find(
    (p) => p.name.toLowerCase() === newName.toLowerCase()
  );

  if (existingPerson) {
    setMessage(`${newName} already exists in phonebook`);
    setMessageType("error");

    setTimeout(() => {
      setMessage(null);
    }, 3000);

    return; // 
  }

  const personObject = {
    name: newName,
    number: newNumber,
  };

  personedit.create(personObject).then((returnedPerson) => {
    setPersons(persons.concat(returnedPerson));

    setMessage(`Added ${newName}`);
    setMessageType("success");

    setTimeout(() => {
      setMessage(null);
    }, 3000);

    setNewName("");
    setNumber("");
  });
};

  const Deleteperson = (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      personedit
        .remove(id)
        .then(() => {
          setPersons(persons.filter((p) => p.id !== id));

          setMessage(`Deleted ${name}`);
          setMessageType("success");

          setTimeout(() => {
            setMessage(null);
          }, 3000);
        })
        .catch(() => {
          setMessage(`Information of ${name} has already been removed from server`);
          setMessageType("error");

          setTimeout(() => {
            setMessage(null);
          }, 3000);
        });
    }
  };

  const personsToShow = persons.filter((p) =>
    p.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>Phonebook</h2>

      <Notification message={message} type={messageType} />

      <div>
        Search:{" "}
        <input value={filter} onChange={(e) => setFilter(e.target.value)} />
      </div>

      <h2>Add new</h2>

      <form onSubmit={AddPersons}>
        <div>
          Name:{" "}
          <input value={newName} onChange={(e) => setNewName(e.target.value)} />
        </div>

        <div>
          Phone:{" "}
          <input value={newNumber} onChange={(e) => setNumber(e.target.value)} />
        </div>

        <button type="submit">Add</button>
      </form>

      <h2>Numbers</h2>

      <ul>
        {personsToShow.map((person) => (
          <li key={person.id}>
            {person.name} - {person.number}
            <button onClick={() => Deleteperson(person.id, person.name)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;