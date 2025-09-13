# Cat API Frontend

A modern Angular application that provides a user-friendly interface to explore and learn about different cat breeds using data from The Cat API. This project is built by XpertGroup as a demonstration of Angular best practices and clean architecture.

## Features

- **User Authentication**: Secure login and registration system
- **Cat Breed Browser**: Comprehensive list of cat breeds with search and filter capabilities
- **Breed Details**: Detailed information about each breed including origin, temperament, and characteristics
- **Responsive Design**: Optimized for desktop and mobile devices
- **Modern UI**: Clean and intuitive user interface built with Angular Material
- **Type-Safe**: Full TypeScript implementation for better development experience
- **Modular Architecture**: Well-organized components and services following Angular best practices

## Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (version 16 or higher)
- **npm** or **yarn** (comes with Node.js)
- **Angular CLI** (install globally with `npm install -g @angular/cli`)

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd cat-api-frontend-main
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   ng serve
   ```

4. **Open your browser**

   Navigate to `http://localhost:4200` to access the application.

## Usage

- **Login/Register**: Create an account or log in to access the application
- **Browse Breeds**: View the complete list of cat breeds
- **Search & Filter**: Use the search functionality to find specific breeds
- **View Details**: Click on any breed to see detailed information
- **User Profile**: Access your user information from the user menu

## Project Structure

```md
src/
├── app/
│   ├── app.component.*          # Main application component
│   ├── app.config.ts            # Application configuration
│   ├── app.module.ts            # Main application module
│   ├── app.routing.module.ts    # Routing configuration
│   ├── auth.guard.ts            # Authentication guard
│   ├── services/                # Application services
│   │   ├── cats/
│   │   │   ├── cat-breed.service.ts    # Cat breed API service
│   │   │   └── cat-breed.service.spec.ts
│   │   └── users/
│   │       ├── user-auth.service.ts    # User authentication service
│   │       └── user-auth.service.spec.ts
│   └── views/                   # Application views/components
│       ├── cats/
│       │   ├── cat-breed-list/  # Breed list component
│       │   └── cat-breed-detail/# Breed detail component
│       └── users/
│           ├── user-login/      # Login component
│           ├── user-register/   # Registration component
│           └── user-info/       # User information component
├── assets/                      # Static assets
├── environments/                # Environment configurations
└── styles.scss                  # Global styles
```

## Technologies Used

- **Angular 17+**: Modern web framework for building scalable applications
- **TypeScript**: Typed superset of JavaScript for better development experience
- **SCSS**: Enhanced CSS with variables, nesting, and mixins
- **Angular CLI**: Command-line interface for Angular development
- **RxJS**: Reactive programming library for handling asynchronous operations
- **Angular Material**: UI component library for consistent design
- **The Cat API**: External API for cat breed data

## API Integration

This application integrates with [The Cat API](https://thecatapi.com/) to fetch comprehensive cat breed information. The API provides:

- Breed names, descriptions, and characteristics
- Origin countries and life expectancy
- Temperament and behavior traits
- High-quality images for each breed

## Development

### Running Tests

```bash
ng test
```

### Building for Production

```bash
ng build --prod
```

### Code Linting

```bash
ng lint
```

## Contributing

We welcome contributions to improve the Cat API Frontend! Here's how you can contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

Please ensure your code follows the existing coding standards and includes appropriate tests.

## Code of Conduct

This project follows a code of conduct to ensure a welcoming environment for all contributors. Please be respectful and constructive in all interactions.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [The Cat API](https://thecatapi.com/) for providing the cat breed data
- [Angular](https://angular.io/) for the excellent framework
- [XpertGroup](https://xpertgroup.com) for sponsoring this project

---
