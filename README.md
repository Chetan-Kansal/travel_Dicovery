# Travel Discovery Website

A premium travel discovery platform designed to inspire wanderlust. Users can explore destinations, read blog posts, view detailed itineraries, and filter places by various criteria. The project features a responsive modern UI with smooth animations and a robust backend.

## Features

- **Interactive Map**: Browse destinations visually on an interactive map.
- **Rich Place Details**: High-quality images, comprehensive descriptions, and essential travel tips.
- **Blog Section**: engaging travel stories, guides, and articles.
- **Advanced Filtering**: Filter destinations by category, country, price, or rating.
- **Responsive Design**: Fully optimized for both desktop and mobile devices.
- **Premium UI**: Modern aesthetics inspired by top design standards (Canoply-style), featuring glassmorphism and smooth transitions.

## Tech Stack

### Client
- **React** (Vite)
- **Tailwind CSS** (Styling)
- **Leaflet & React-Leaflet** (Maps)
- **Axios** (API requests)
- **React Router DOM** (Routing)

### Server
- **Node.js**
- **Express**
- **MongoDB** (Mongoose)

## Getting Started

### Prerequisites
- Node.js installed
- MongoDB (running locally or a connection string)

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    ```

2.  **Navigate to the project directory**
    ```bash
    cd "FWD ag/travel-website"
    ```

3.  **Install Client Dependencies**
    ```bash
    cd client
    npm install
    ```

4.  **Install Server Dependencies**
    ```bash
    cd ../server
    npm install
    ```

### Running the Application

You need to run both the client and server concurrently in separate terminal windows.

**1. Start the Server**
```bash
cd server
# Start normally
npm start
# OR for development with hot-reload
npm run dev
```
The server will run on `http://localhost:5002` (or the port defined in `server.js`).

**2. Start the Client**
```bash
cd client
npm run dev
```
The client will run on `http://localhost:5173` (default Vite port). Open this URL in your browser to view the app.

## Project Structure

```
travel-website/
├── client/     # Frontend React application
│   ├── src/
│   ├── public/
│   └── ...
└── server/     # Backend Express application
    ├── controllers/
    ├── models/
    ├── routes/
    └── ...
```

## Contributing

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## License

[MIT](https://choosealicense.com/licenses/mit/)
