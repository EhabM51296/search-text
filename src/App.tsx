import { useState } from "react";
import "./App.css";
import Select, { type MultiValue } from "react-select";


type OptionType = {
  value: string;
  label: string;
};
function App() {
  // available options to search for
  const options:OptionType[] = [
    { value: "chocolate", label: "Chocolate" },
    { value: "strawberry", label: "Strawberry" },
    { value: "vanilla", label: "Vanilla" },
  ];

  // selected options to search for
  const [selectedOptions, setSelectedOptions] = useState<MultiValue<OptionType>>([]);


  // set the options selected
  const handleChange = (selected: MultiValue<OptionType>) => {
    setSelectedOptions(selected);
  };

  // highlight the selected options in the list
   const highlightText = (text: string) => {
    const isHighlighted = selectedOptions.some(option => option.value.toLowerCase() === text.toLowerCase());
    return (
      <span
        style={{
          backgroundColor: isHighlighted ? "yellow" : "transparent",
        }}
      >
        {text}
      </span>
    );
  };

  // get the number of selected options
  const selectedCount = selectedOptions.length;

  return (
    <div>
      <Select options={options} value={selectedOptions} isMulti onChange={handleChange} />
      <p>Select your favorite flavors, to search for</p>

      <p>flavors we have:</p>
      <ul>
        {options.map((option) => (
          <li key={option.value}>{highlightText(option.label)}</li>
        ))}
      </ul>
      <p>Number of selected flavors: {selectedCount}</p>
    </div>
  );
}

export default App;
