# Face Detection API

## Overview
This project implements a RESTful API for face detection, allowing asynchronous processing of face detection requests. It follows best practices for REST API design, specified using OpenAPI 3.0 YAML. The API supports creating new face detection requests, fetching the status of requests including results, listing all requests, and deleting a request.

## Requirements
- Node-ts
- Docker & Docker Compose
- Any modern web browser to test the API endpoints

## Tech Stack
- Backend: Node-ts
- Database: SQLite
- Authentication: API Key (Note: The actual implementation of authentication is not detailed here. Please ensure to implement or set up API key authentication as per your security requirements.)

## Getting Started
`docker-compose build`
`docker-compose up`

### Prerequisites
Ensure you have Docker and Docker Compose installed on your system.

### Setup
Clone the repository from GitHub to your local machine:


### Running the Application
To start the application, run: docker-compose up build


This command builds the Docker image if it's not already built and starts the service. The API will be available at `http://localhost:3001`.

### API Endpoints
The API supports the following operations:

- **POST** `/face-detection` - Create a new face detection request.
- **GET** `/face-detection/:id` - Get the status of a specific face detection request, including results when available.
- **GET** `/face-detection` - Get a list of all face detection requests.
- **DELETE** `/face-detection/:id` - Delete a specific face detection request.

### Using the API
To interact with the API, you can use tools like Postman or any HTTP client of your choice. Or Swagger api `localhost:3001/api-docs`
### OpenAPI Specification
The OpenAPI 3.0 YAML file detailing all API endpoints and their specifications should be included in the repository. Refer to this document for detailed information on request and response structures.

### Notes
- The face detection processing is asynchronous. Results will be available via a callback URL provided in the request or can be fetched later using a GET request.
- An embedded SQLite database is used to store the requests and their statuses.
- Authentication is handled via API key. Ensure to implement this securely.

## Development Notes
This project prioritizes clear, understandable commit messages and a logical commit history.

## Contributors
- [Mohammad Halid]

## Questions or Contributions
For questions or contributions, please open an issue


