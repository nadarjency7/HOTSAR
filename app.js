// Define the AngularJS module for the application
var app = angular.module('hotstarClone', ['ngRoute']);

// Configure the routes for the application
app.config(function($routeProvider) {
    $routeProvider
    .when('/home', {
        template: `
            <h3>Featured Content</h3>
            <div class="movie-column">
                <div class="card" ng-repeat="movie in featuredMovies">
                    <a ng-href="#">
                        <img ng-src="{{movie.image}}" alt="{{movie.title}}">
                        <h4>{{movie.title}}</h4>
                        <p>{{movie.description}}</p>
                    </a>
                </div>
            </div>
    
            <h3>Latest Releases</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="movie in latestReleases">
                    <a ng-href="#">
                        <img ng-src="{{movie.image}}" alt="{{movie.title}}">
                        <h4>{{movie.title}}</h4>
                    </a>
                </div>
            </div>
    
            <h3>All Movies</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="movie in moviesList">
                    <a ng-href="#">
                        <img ng-src="{{movie.image}}" alt="{{movie.title}}">
                        <h4>{{movie.title}}</h4>
                    </a>
                </div>
            </div>
    
            <h3>All Sports</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="sport in sports">
                    <a ng-href="#">
                        <img ng-src="{{sport.image}}" alt="{{sport.title}}">
                        <h4>{{sport.title}}</h4>
                    </a>
                </div>
            </div>
    
            <h3>All Series</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="series in seriesList">
                    <a ng-href="#">
                        <img ng-src="{{series.image}}" alt="{{series.title}}">
                        <h4>{{series.title}}</h4>
                    </a>
                </div>
            </div>
        `,
        controller: 'MainController'
    })
    
    .when('/search', {
        template: `
            <h3>Search</h3>
            <input type="text" ng-model="searchQuery" placeholder="Search for movies, shows, or sports..." />
            
            <h3>Search Results</h3>
            <div class="search-results" ng-if="searchResults.length === 0">No results found.</div>
            <div class="search-results" ng-repeat="result in searchResults">
                <div class="card">
                    <a ng-href="#">
                        <img ng-src="{{result.image}}" alt="{{result.title}}">
                        <h4>{{result.title}}</h4>
                    </a>
                </div>
            </div>
        `,
        controller: 'SearchController'
    })
    .when('/movies', {
        template: `
            <h3>Movies</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="movie in moviesList">
                    <a ng-href="#">
                        <img ng-src="{{movie.image}}" alt="{{movie.title}}">
                        <h4>{{movie.title}}</h4>
                    </a>
                    <video style="width: 100%; height: auto;" controls>
                        <source ng-src="{{movie.video}}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        `,
        controller: 'MoviesController'
    })
    
    .when('/series', {
        template: `
            <h3>Series</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="series in seriesList">
                    <a ng-href="#">
                        <img ng-src="{{series.image}}" alt="{{series.title}}">
                        <h4>{{series.title}}</h4>
                    </a>
                </div>
            </div>
        `,
        controller: 'MainController'
    })
    
    .when('/sports', {
        template: `
            <h3>Sports</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="sport in sports">
                    <a ng-href="#">
                        <img ng-src="{{sport.image}}" alt="{{sport.title}}">
                        <h4>{{sport.title}}</h4>
                    </a>
                </div>
            </div>
        `,
        controller: 'MainController'
    })
    .when('/movies', {
        template: `
            <h3>Movies</h3>
            <div class="scrollable-section">
                <div class="card" ng-repeat="movie in moviesList">
                    <a href="#" ng-click="playVideo(movie)">
                        <img ng-src="{{movie.image}}" alt="{{movie.title}}" loading="lazy">
                        <h4>{{movie.title}}</h4>
                    </a>
                </div>
            </div>
        `,
        controller: 'MoviesController'
    })
    
    
    .when('/profile', {
        template: `
            <div class="profile-container">
                <h3>User Profile</h3>
                <div class="profile-card">
                    <h4>{{user.name}}</h4>
                    <p>Email: {{user.email}}</p>
                    <p>Phone: {{user.phone}}</p>
                    <p>Subscription: {{user.subscription}}</p>
                    <ul>
                        <li ng-repeat="favorite in user.favorites">{{favorite}}</li>
                    </ul>
                </div>
            </div>
        `,
        controller: 'ProfileController'
    })
    
    .otherwise({
        redirectTo: '/home'
    });
});

// Controller for handling movie list 

app.controller('MoviesController', function($scope) {
    $scope.title = "Jio Hotstar Clone";

    $scope.moviesList = [
        {
            title: "Bagheera - The Saviour",
            image: "Images/Bacheera.avif",
            video: "Videos/Bagheera - The Saviour.mp4"
        },
        {
            title: "Game of Greed",
            image: "Images/Game of Greed.avif",
            video: "Videos/Game Of Greed.mp4"
        },
        {
            title: "THE WHITE LOTUS",
            image: "Images/The White Lotus.avif",
            video: "Videos/The White Lotus.mp4"
        },
        {
            title: "Interstellar",
            image: "Images/Interstellar.avif",
            video: "Videos/The White Lotus.mp4"
        },
        {
            title: "Parasite",
            image: "Images/Bacheera.avif",
            video: "Videos/Bagheera - The Saviour.mp4"
        },
        {
            title: "Avengers: Endgame",
            image: "Images/Avengers.avif",
            video: "Videos/The White Lotus.mp4"
        },
        {
            title: "Titanic",
            image: "Images/Titanic.avif",
            video: "Videos/The White Lotus.mp4"
        }
    ];

    // Function to open video in a new window
    $scope.playVideo = function(movie) {
        var videoPage = `
            <html>
            <head>
                <title>${movie.title}</title>
            </head>
            <body style="text-align:center; margin:0; padding:20px; background:#000; color:#fff;">
                <h2>${movie.title}</h2>
                <video width="80%" height="auto" controls autoplay>
                    <source src="${movie.video}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </body>
            </html>
        `;
        var newWindow = window.open("", "_blank");
        newWindow.document.write(videoPage);
        newWindow.document.close();
    };
});

// Main controller for handling data on various pages
app.controller('MainController', function($scope) {
    $scope.title = "Jio Hotstar Clone";
     
    $scope.featuredMovies = [
        {
            title: "Bagheera - The Saviour",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Bacheera.avif",
            description: ""
        },
        {
            title: "The White Lotus",
            image: "C:/Users/Jency/Documents/Hotsar/Images/The White Lotus.avif",
            description: ""
        },
        {
            title: "Game Of Greed",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Game of Greed.avif",
            description: ""
        },
        {
            title: "Hafta Vasooli",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Hafta Vasooli.avif",
            description: ""
        }
    ];

    $scope.latestReleases = [
        {
            title: "Aavesham",
            image: "Images/Aavesham.avif"
        },
        {
            title: "Deadpool & Wolverine",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Deadpool & Wolverine.avif"
        },
        {
            title: "Salaar: Part 1 - Ceasefire",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Salaar.avif"
        },
        {
            title: "Godzilla x Kong: The New Empire",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Godzilla x Kong.avif"
        },
        {
            title: "Sookshmadarshini",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Sookshmadarshini.avif"
        },
        {
            title: "Avengers: Endgame",
            image: "C:/Users/Jency/Documents/Hotsar/Images/Avengers.avif"
        },
        {
            title: "The Batman",
            image: "C:/Users/Jency/Documents/Hotsar/Images/The Batman.avif"
        }
    ];

    $scope.sports = [
        {
            title: "Cricket Live",
            image: "Images/Cricket.avif"
        },
        {
            title: "Football Live",
            image: "Images/Football.avif"
        },
        {
            title: "Basketball Live",
            image: "Images/Basketball.avif"
        },
        {
            title: "Tennis Live",
            image: "Images/Tennis.avif"
        },
        {
            title: "Formula 1 Live",
            image: "Images/Formuale.avif"
        },
        {
            title: "Hockey Live",
            image: "Images/Hockey.avif"
        }
    ];

    $scope.seriesList = [
        {
            title: "MasterChef",
            image: "Images/Masterchef.avif"
        },
        {
            title: "Dance +",
            image: "Images/Dance +.avif"
        },
        {
            title: "Koffee with Karan",
            image: "Images/Koffee with karn.avif"
        },
        {
            title: "Shark Tank",
            image: "Images/Shark Tank.avif"
        },
        {
            title: "Uppu Puli Karam",
            image: "Images/Uppu_Puli_Kaaram_serial.avif"
        },
        {
            title: "Doctors",
            image: "Images/Doctor.avif"
        },
        {
            title: "Mahabharat",
            image: "Images/Mahabarat.avif"
        },
        {
            title: "Live Telecast",
            image: "Images/live-telecast.avif"
        }
    ];
});

// Controller for handling user profile data
app.controller("ProfileController", function ($scope, $http) {
    const userEmail = "nadarjencycs@gmail.com"; // Change this dynamically as needed

    // Fetch user data from MongoDB
    $http.get(`http://localhost:3000/profile/${userEmail}`)
        .then(function (response) {
            $scope.user = response.data;
        })
        .catch(function (error) {
            console.error("Error fetching profile:", error);
            $scope.user = {
                name: "Jency Nadar",
                email: "nadarjencycs@gmail.com",
                phone: "9768671212",
                subscription: "Premium"
            };
        });
});


// Controller for handling search functionality
app.controller('SearchController', function($scope) {
    var allItems = [
        { title: "Bagheera - The Saviour", image: "C:/Users/Jency/Documents/Hotsar/Images/Bacheera.avif" },
        { title: "The White Lotus", image: "C:/Users/Jency/Documents/Hotsar/Images/The White Lotus.avif" },
        { title: "Game Of Greed", image: "C:/Users/Jency/Documents/Hotsar/Images/Game of Greed.avif" },
        { title: "Hafta Vasooli", image: "C:/Users/Jency/Documents/Hotsar/Images/Hafta Vasooli.avif" },
        { title: "Aavesham", image: "Images/Aavesham.avif" },
        { title: "Deadpool & Wolverine", image: "C:/Users/Jency/Documents/Hotsar/Images/Deadpool & Wolverine.avif" },
        { title: "Salaar: Part 1 - Ceasefire", image: "C:/Users/Jency/Documents/Hotsar/Images/Salaar.avif" },
        { title: "Godzilla x Kong: The New Empire", image: "C:/Users/Jency/Documents/Hotsar/Images/Godzilla x Kong.avif" },
        { title: "Sookshmadarshini", image: "C:/Users/Jency/Documents/Hotsar/Images/Sookshmadarshini.avif" },
        { title: "Avengers: Endgame", image: "C:/Users/Jency/Documents/Hotsar/Images/Avengers.avif" },
        { title: "The Batman", image: "Images/The Batman.avif" },
        { title: "Cricket Live", image: "Images/Cricket.avif" },
        { title: "Football Live", image: "Images/Football.avif" },
        { title: "Basketball Live", image: "Images/Basketball.avif" },
        { title: "Tennis Live", image: "Images/Tennis.avif" },
        { title: "Formula 1 Live", image: "Images/Formuale.avif" },
        { title: "Hockey Live", image: "Images/Hockey.avif" },
        { title: "MasterChef", image: "Images/Masterchef.avif" },
        { title: "Dance +", image: "Images/Dance +.avif" },
        { title: "Koffee with Karan", image: "Images/Koffee with karn.avif" },
        { title: "Shark Tank", image: "Images/Shark Tank.avif" },
        { title: "Uppu Puli Karam", image: "Images/Uppu_Puli_Kaaram_serial.avif" },
        { title: "Doctors", image: "Images/Doctor.avif" },
        { title: "Mahabharat", image: "Images/Mahabarat.avif" },
        { title: "Live Telecast", image: "Images/live-telecast.avif" },
    ];

    $scope.$watch('searchQuery', function(newQuery) {
        if (newQuery) {
            $scope.searchResults = allItems.filter(function(item) {
                return item.title.toLowerCase().includes(newQuery.toLowerCase());
            });
        } else {
            $scope.searchResults = [];
        }
    });
});

// Register
app.controller('RegistrationController', function($scope, $http) {
    $scope.user = {
        name: '',
        surname: '',
        photo: '',
        email: '',
        phone: '',
        deviceId: navigator.userAgent
    };
    
    $scope.sendOtp = function() {
        $http.post('/send-otp', { phone: $scope.user.phone })
            .then(function(response) {
                alert(response.data.message);
            });
    };

    $scope.verifyOtp = function(otp) {
        $http.post('/verify-otp', {
            ...$scope.user,
            otp: otp
        }).then(function(response) {
            alert(response.data.message);
        }).catch(function(error) {
            alert(error.data.message);
        });
    };
});
