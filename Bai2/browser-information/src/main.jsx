import ReactDOM from 'react-dom/client';

const element = <h4>Browser's details: {navigator.userAgent}</h4>;

ReactDOM.createRoot(document.getElementById('root')).render(element);
