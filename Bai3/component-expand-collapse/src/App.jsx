import { useState } from 'react';
import './App.css';

function App() {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggle = () => {
    setIsExpanded((prev) => !prev);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Conditional Rendering</h1>
      </header>

      <main className="content">
        <button
          type="button"
          className="toggle-button"
          onClick={handleToggle}
          aria-expanded={isExpanded}
        >
          {isExpanded ? 'Đóng giới thiệu' : 'Xem giới thiệu'}
        </button>

        {isExpanded && (
          <section className="intro-box">
            <h2>Giới thiệu</h2>
            <p>
              Trong ReactJs, đôi khi bạn có một số component và tùy thuộc vào từng
              điều kiện ví dụ như trạng thái của state, props,... mà bạn muốn hiển
              thị một hoặc một số component nào đó. Khi đó bạn có thể sử dụng
              Conditional rendering để render ra component mà bạn mong muốn.
            </p>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
