import './App.css';

export default function LearnMore() {
  return (
    <div className="learn-more-page">
      <h1>Learn More</h1>
      <p>
        The Daily Drawing Practice App is built with React. 
        It's component-based architecture allowed me to break the app into small, 
        reusable parts, such as the image viewer, category selector, and timer,
        which makes the code easier to maintain and update. <br /><br />
        The sidebar for category selection and the buttons for cycling images 
        are controlled using React's state management (useState) and side 
        effects (useEffect), ensuring that the displayed content updates 
        instantly whenever the user changes settings. <br /><br />
        The session timer is powered by JavaScript's setInterval 
        inside a React hook, and it updates in real time without slowing 
        down the interface. When time runs out, the timer uses conditional 
        rendering and CSS animations to flash as a visual alert and make a ringing noise. <br /><br />
        Although the backend (written in FastAPI) isn't currently in use, 
        it's ready for future features such as storing more images, tracking 
        daily streaks, or syncing settings across devices. <br /><br />
        This approach of React on the frontend and FastAPI as a backend API, 
        means the app can easily grow into a full-featured, cloud-synced drawing companion.
      </p>
    </div>
  );
}

