import './App.css';
import Navbar from './Components/Navbar';
import Textform from './Components/Textform';

function App() {
  return (
    <>
      <Navbar Title="TextUtils" />

      {/* margin-top added so content doesn't hide behind navbar */}
      <div className="container my-3 mt-5 pt-4">
        <Textform heading="Enter the text to analyze here :" />
      </div>
    </>
  );
}

export default App;