import ListGroup from './Components/ListGroup';

// App component renders the fruit button and passes down props
function App() {
  // List of fruits that will be randomly selected
  const fruits = [
    'Pineapple',
    'Banana',
    'Orange',
    'Mango',
    'Grape'
  ];

  // Callback to log which fruit was clicked (currently goes to console)
  const handleClickFruit = (fruit: string) => {
    console.log("Clicked fruit:", fruit);
  };

  return (
    <div>
      <ListGroup
        items={fruits}
        heading="First React App Fruits Demo"
        onClickFruit={handleClickFruit}
      />
    </div>
  );
}

export default App;
