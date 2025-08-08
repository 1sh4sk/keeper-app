import React, { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Note from "./Note";
import CreateArea from "./CreateArea";

function App() {
  const [noteItems, setNoteItems] = useState([]);

  function handleClick(input) {
    console.log(input);
    setNoteItems((prevValue) => {
      return [...prevValue, input];
    });
  }

  function deleteNoteItem(id) {
    setNoteItems((prevItems) => {
      return prevItems.filter((item, index) => {
        return index !== id;
      });
    });
  }

  return (
    <div>
      <Header />
      <CreateArea onClick={handleClick} />
      {noteItems.map((item, index) => (
        <Note
          key={index}
          id={index}
          title={item.title}
          content={item.content}
          onClick={deleteNoteItem}
        />
      ))}

      <Footer />
    </div>
  );
}

export default App;
