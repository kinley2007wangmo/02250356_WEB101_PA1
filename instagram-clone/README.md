02250356_WEB101_PA1
# Instagram Clone (React)

##  Project Overview

This project is a React-based Instagram Clone built using Vite. The application recreates a mobile Instagram feed interface, focusing on component-based architecture, reusable UI design, and interactive features.

##  Objective

The goal of this assignment is to break down a real-world web application into reusable React components and implement both visual and interactive elements.

##  Component Structure

App
* Navbar
* Stories
* Post
    * PostHeader
    * PostImage
    *  PostActions
    *  Comments
* BottomNav

Each component follows the **Single Responsibility Principle**, meaning each component handles one specific task.

##  Technologies Used

* React.js (Vite)
* JavaScript (ES6)
* React Hooks (`useState`)
* CSS (Flexbox, responsive design)
* React Icons

##  Data Management

All post data is stored in:
```
src/data/postData.js
```

Data is dynamically rendered using `.map()` to display multiple posts.

##  Features Implemented
*  UI Features
    * Instagram-style Navbar (dark mode)
    * Stories section with horizontal scrolling
    * Feed layout with posts
    * Bottom navigation bar

*  Interactive Features
    * Like / Unlike posts 
    * Add comments 
    * Share posts 
    * Repost functionality 
    * Toggle comment input
    * Image & video support

##  Responsive Design

* Mobile-first design approach
* Scrollable stories section
* Flexible layout using Flexbox
* Works across mobile, tablet, and desktop views

##  Key Concepts Used

* Component-based architecture
* Props for data passing
* State management using `useState`
* Lifting state up (for comments)
* Conditional rendering
* Event handling

##  Testing

The application was tested on:

* Different screen sizes (mobile, tablet, desktop)
* Browser developer tools
* Multiple components interaction

##  GitHub Repository

 https://github.com/kinley2007wangmo/02250356_WEB101_PA1.git

##  Implementation Notes

* The application focuses only on frontend functionality
* No backend or authentication is implemented
* Designed to demonstrate React concepts and UI replication

##  Screenshots

###  Home Feed
![Home Feed](./public/screenshots/home.png)

###  Like Feature
Users can like/unlike posts dynamically.
![Like Feature](./public/screenshots/like.png)

###  Comment Section
![Comment Section](./public/screenshots/comment.png)

###  Mobile View
![Mobile View](./public/screenshots/mobile.png)

##  Conclusion

This project successfully demonstrates how a real-world application like Instagram can be broken down into reusable React components and implemented using modern frontend development practices.
