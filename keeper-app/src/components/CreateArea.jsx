import React, { useState } from "react";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import Zoom from "@mui/material/Zoom";

function CreateArea(props) {
  const [input, setInput] = useState({
    title: "",
    content: ""
  });

  const [isExpanded, setExpanded] = useState(true);

  function handleChange(event) {
    const { name, value } = event.target;

    setInput((prevValue) => {
      return {
        ...prevValue,
        [name]: value
      };
    });
  }

  function handleClick() {
    setExpanded(!isExpanded);
  }

  return (
    <div>
      <form onSubmit={(e) => e.preventDefault()} className="create-note">
        {isExpanded && (
          <input
            name="title"
            placeholder="Title"
            onChange={handleChange}
            value={input.title}
          />
        )}

        <textarea
          name="content"
          onClick={handleClick}
          placeholder="Take a note..."
          rows={isExpanded ? "3" : "1"}
          onChange={handleChange}
          value={input.content}
        />
        <Zoom in={isExpanded}>
          <Fab
            onClick={() => {
              props.onClick(input);
              setInput({
                title: "",
                content: ""
              });
            }}
          >
            <AddIcon />
          </Fab>
        </Zoom>
      </form>
    </div>
  );
}

export default CreateArea;
