// import images
import Hero_person from "./assets/images/Hero/Medhat Laz.jpg";

import html from "./assets/images/Skills/html5.png";
import bootstrap from "./assets/images/Skills/bootstrap.png";
import js from "./assets/images/Skills/js.png";
import typescript from "./assets/images/Skills/Typescript.png";
import reactjs from "./assets/images/Skills/react.png";
import css from "./assets/images/Skills/css3.png";
import tailwind from "./assets/images/Skills/tailwind.png";
import sass from "./assets/images/Skills/sass.png";
import git from "./assets/images/Skills/git.png";
import github from "./assets/images/Skills/github.png";
import redux from "./assets/images/Skills/redux.png";
import mui from "./assets/images/Skills/MUI.png";
import nextjs from "./assets/images/Skills/nextjs.png";
import nodejs from "./assets/images/Skills/nodejs.png";
import expressjs from "./assets/images/Skills/expressjs_logo.png";
import mongodb from "./assets/images/Skills/mongodb.png";
import mongoose from "./assets/images/Skills/mongoose.png";

import websiteAudit from "./assets/images/Services/website audit.png";
import mobileFriendly from "./assets/images/Services/mobile friendly.png";
import analytics from "./assets/images/Services/analytics.png";
import creativeDesign from "./assets/images/Services/creative design.png";
import eCommercePhoto from "./assets/images/Services/e-commerce.png";
import contentManagement from "./assets/images/Services/content management.png";

import freshCartApp from "./assets/images/Projects/Fresh Cart React.png";
import eCommerceProject from "./assets/images/Projects/e-commerce project.png";
import crudJsonServer from "./assets/images/Projects/crud json server.png";
import moviesApp from "./assets/images/Projects/Business Card Website.png";
import shoppingCart from "./assets/images/Projects/shopping cart.png";
import todoList from "./assets/images/Projects/Shooping.png";
import crudJS from "./assets/images/Projects/nazona.png";
import yummyBootstrap from "./assets/images/Projects/Dentalcenters.png";
import devFolioProject from "./assets/images/Projects/Whether.png";
import realEstateFreelanceProject from "./assets/images/Projects/CareMedH.png";
import codeAmyTask from "./assets/images/Projects/Car door.png";
import bloodBankProject from "./assets/images/Projects/Must.png";
import notesAppProject from "./assets/images/Projects/invoice-sigma.png";
import googleCloneNextProject from "./assets/images/Projects/Cart App.png";
import noxeMoviesAppProject from "./assets/images/Projects/e-commerce-edit.png";
import inifintElRowadFreelanceProject from "./assets/images/Projects/forelevators.png";
import person_project from "./assets/images/Projects/Projects.jpg";

import avatar1 from "./assets/images/Testimonials/avatar1.png";
import avatar2 from "./assets/images/Testimonials/avatar2.png";
import avatar3 from "./assets/images/Testimonials/avatar3.png";
import avatar4 from "./assets/images/Testimonials/avatar4.png";

import Hireme_person from "./assets/images/Hireme/photo.jpeg";

// import icons from react-icons
import { GrMail } from "react-icons/gr";
import { MdArrowForward, MdCall } from "react-icons/md";
import { BsInstagram } from "react-icons/bs";
import { TbSmartHome } from "react-icons/tb";
import { BiUser } from "react-icons/bi";
import { RiServiceLine, RiProjectorLine } from "react-icons/ri";
import { MdOutlinePermContactCalendar } from "react-icons/md";

export const content = {
  nav: [
    {
      link: "#home",
      icon: TbSmartHome,
    },
    {
      link: "#skills",
      icon: BiUser,
    },
    {
      link: "#services",
      icon: RiServiceLine,
    },
    {
      link: "#projects",
      icon: RiProjectorLine,
    },
    {
      link: "#contact",
      icon: MdOutlinePermContactCalendar,
    },
  ],
  hero: {
    title: "Front End Developer",
    firstName: "Medhat",
    LastName: "Laz",
    btnText: "Hire Me",
    image: Hero_person,
    hero_content: [
      {
        count: "1+",
        text: "Years of Experience in front end development",
      },
      {
        count: "20+",
        text: "Projects Worked in my career",
      },
    ],
  },
  skills: {
    title: "Skills",
    subtitle: "MY TOP SKILLS",
    skills_content: [
      {
        name: "HTML",
        para: "Lorem ipsum text  dummy",
        logo: html,
      },
      {
        name: "CSS",
        para: "Lorem ipsum text  dummy",
        logo: css,
      },
      {
        name: "JavaScript",
        para: "Lorem ipsum text  dummy",
        logo: js,
      },
      {
        name: "TypeScript",
        para: "Lorem ipsum text  dummy",
        logo: typescript,
      },
      {
        name: "Bootstrap",
        para: "Lorem ipsum text  dummy",
        logo: bootstrap,
      },
      {
        name: "Tailwind",
        para: "Lorem ipsum text  dummy",
        logo: tailwind,
      },
      {
        name: "MUI",
        para: "Lorem ipsum text  dummy",
        logo: mui,
      },
      {
        name: "Sass",
        para: "Lorem ipsum text  dummy",
        logo: sass,
      },
      {
        name: "Git",
        para: "Lorem ipsum text  dummy",
        logo: git,
      },
      {
        name: "Github",
        para: "Lorem ipsum text  dummy",
        logo: github,
      },
      {
        name: "React js",
        para: "Lorem ipsum text  dummy",
        logo: reactjs,
      },
      {
        name: "Redux & Redux toolkit",
        para: "Lorem ipsum text  dummy",
        logo: redux,
      },
      {
        name: "NextJS",
        para: "Lorem ipsum text  dummy",
        logo: nextjs,
      },
      {
        name: "NodeJS",
        para: "Lorem ipsum text  dummy",
        logo: nodejs,
      },
      // {
      //   name: "EXPRESSJS",
      //   para: "Lorem ipsum text  dummy",
      //   logo: expressjs,
      // },
      // {
      //   name: "MongoDB",
      //   para: "Lorem ipsum text  dummy",
      //   logo: mongodb,
      // },
      // {
      //   name: "Mongoose",
      //   para: "Lorem ipsum text  dummy",
      //   logo: mongoose,
      // },
    ],
    icon: MdArrowForward,
  },
  services: {
    title: "Services",
    subtitle: "WHAT I OFFER",
    service_content: [
      {
        title: "Website Audits",
        para: "Looking to improve your page performance, SEO, or user experience? Request a free site audit.",
        logo: websiteAudit,
      },
      {
        title: "Mobile Friendly",
        para: "A responsive design makes your website accessible to all users, regardless of their device.",
        logo: mobileFriendly,
      },
      {
        title: "Analytics",
        para: "Get insights into who is browsing your site so that you can make smarter business decisions.",
        logo: analytics,
      },
      {
        title: "Creative Design",
        para: "Clean, modern designs - optimized for performance, search engines, and converting users to customers.",
        logo: creativeDesign,
      },
      {
        title: "E-commerce",
        para: "Integration of eCommerce platforms, payment gateways, custom product templates, and more.",
        logo: eCommercePhoto,
      },
      {
        title: "Content Management",
        para: "Custom WordPress theme and plugin development. Easily update content without knowing how to code.",
        logo: contentManagement,
      },
    ],
  },
  Projects: {
    title: "Projects",
    subtitle: "MY CREATION",
    image: person_project,
    project_content: [
      {
        title: "Fresh Cart App",
        image: freshCartApp,
        description:
          "A Fresh Cart App is an e-commerce website with a Products ,Categories,Brands a shopping cart system, and a checkout process.",
        liveLink: "https://fresh-cart-react-kappa.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/fresh-cart-react.git",
      },
      {
        title: "E-commercs",
        image: googleCloneNextProject,
        description:
          "It's a Google clone project built using NextJS 14. I used Bootstrap 5, React Icons, and the Fake+API. You can type any keyword into the search bar and search for anything you want. I also added a 'I feel lucky' button, which is used to search for a random keyword, as well as adding an image search feature and creating a theme.",
        liveLink: "https://e-commercs-part-3.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/e-commercs-part-3",
      },
      {
        title: "E-commerce-Edit.",
        image: noxeMoviesAppProject,
        description:
          "E-Commerce Web Application A responsive e-commerce web application built using React The project includes product listing, shopping cart functionality, favorites system, product search, and routing between pages Technologies Used: React.js React Router Context API / Redux Toolkit Bootstrap / CSS Local Storage Features: Add and remove products from cart Favorite products system Product search functionality Responsive design Dynamic product details pages.",
        liveLink: "https://e-commerce-edit.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/E-commerce-Edit.git",
      },
      {
        title: "invoice-sigma",
        image: notesAppProject,
        description:
          "Notes App is a CRUD project with Authentication, Protected Routes, As you can see your notes, Add notes, Edit a note and Delete a note.",
        liveLink: "https://invoice-sigma-five.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/invoice.git",
      },
      {
        title: "E-Commerce",
        image: eCommerceProject,
        description:
          "It's an E-Commerce application where you can view the products' details, Add a product to the cart, You can also increase the amount of the product or decrease it, You can remove a product from the cart, You can also clear all of the products from the cart, And it's all built with React Redux toolkit in addition to using Redux persist library.",
        liveLink: "https://e-commerce-app-react-one.vercel.app/",
        codeLink:
          "https://github.com/Eng-MedhatLaz/E-Commerce-App-React.git",
      },
      {
        title: "CRUD JSON server  ",
        image: crudJsonServer,
        description:
          "It's a Crud application using JSON server API and I used the Redux toolkit.",
        liveLink: "https://cruds-pearl.vercel.app/",
        codeLink:
          "https://github.com/Eng-MedhatLaz/cruds.git",
      },
      {
        title: "Business Card Website",
        image: moviesApp,
        description:
          "A responsive business card website built using HTML and CSS.The project focuses on clean UI design, responsive layout, and modern styling techniques.Technologies Used:HTML5 CSS3 Features Responsive design Modern user interface Clean layout and styling Mobile-friendly structure",
        liveLink: "https://initcard-project-main.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/Initcard-project-main.git",
      },
      {
        title: "Shopping Cart",
        image: shoppingCart,
        description:
          "It's a shopping cart application using React and context API, You can add a product to the cart, Increase the quantity of the product or decrease it, And you can remove a product from the cart, And I used React Bootstrap.",
        liveLink: "https://shopping-cart-react-coral.vercel.app/store",
        codeLink: "https://github.com/Eng-MedhatLaz/Shopping-Cart-React.git",
      },
      {
        title: "shopping",
        image: todoList,
        description:
          "It's a todo list application where you can add a todo, You can also check this todo, You can edit this todo, You can delete a specific todo, And finally if you created more than one todo you can clear them all.",
        liveLink: "https://shopping-nine-phi.vercel.app/index.html",
        codeLink: "https://github.com/AhmedMonem122/Todo-List-React",
      },
      {
        title: "Nazona",
        image: crudJS,
        description:
          "It's an application made with HTML & CSS & JavaScript where you can add or create a product or a number of products together to 100 products, Read data from the user, Update or edit the product, Delete a specific product or delete all of the products, And finally you can search by title or category.",
        liveLink: "https://nazona.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/Nazona.git",
      },
      {
        title: "Car door",
        image: codeAmyTask,
        description:
          "Specialized in car repair, fault detection, vehicle protection, and post-maintenance warranty.",
        liveLink: "https://car-door.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/CarDoor.git",
      },
      {
        title: "CareMedHl",
        image: realEstateFreelanceProject,
        description:
          "CareMed Medical Website A responsive medical web application built using React The project provides a modern healthcare interface with clean UI design, responsive layouts, and organized components structure Technologies Used: Bootstrap / CSS .",
        liveLink: "https://care-med.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/Callie.git",
      },
      {
        title: "Must",
        image: bloodBankProject,
        description:
          "It's a big bootstrap multiPage website, It consists of 7 multiPages, I used HTML, CSS, Bootstrap, JavaScript, JQuery, And I used Owl Carousel.",
        liveLink: "https://musts.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/Must.git",
      },
      {
        title: "Dentalcenters",
        image: yummyBootstrap,
        description:
          "It's a big bootstrap template, I used animations, lightboxes, swiperjs, and some other stuff, And I used Sass.",
        liveLink: "https://dentalcenters.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/Dentalcenters.git",
      },
      {
        title: "PRODIGY_WD_04",
        image: devFolioProject,
        description:
          "Knowing the temperature.",
        liveLink: "https://musts-fip6.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/PRODIGY_WD_04.git",
      },
      {
        title: "forelevators",
        image: inifintElRowadFreelanceProject,
        description:
          "It's a freelance Bootstrap Landing page, I used HTML, CSS, Bootstrap, JavaScript.",
        liveLink: "https://forelevators.vercel.app/",
        codeLink: "https://github.com/Eng-MedhatLaz/Forelevators.git",
      },
    ],
  },
  Testimonials: {
    title: "Testimonials",
    subtitle: "MY CLIENT REVIEWS",
    testimonials_content: [
      {
        review:
          "“This is due to their excellent service, competitive pricing and customer support. It's thoroughly refreshing to get such a personal touch.”",
        img: avatar1,
        name: "JOHN DOE",
      },
      {
        review:
          "“This is due to their excellent service, competitive pricing and customer support. It's thoroughly refreshing to get such a personal touch.”",
        img: avatar2,
        name: "Tom Alex",
      },
      {
        review:
          "“This is due to their excellent service, competitive pricing and customer support. It's thoroughly refreshing to get such a personal touch.”",
        img: avatar3,
        name: "Johnny",
      },
      {
        review:
          "“This is due to their excellent service, competitive pricing and customer support. It's thoroughly refreshing to get such a personal touch.”",
        img: avatar4,
        name: "ROBBIN",
      },
    ],
  },
  Hireme: {
    title: "Hire Me",
    subtitle: "FOR YOUR PROJECTS",
    image1: Hireme_person,
    image2: Hireme_person,
    para: "I'm a freelance web developer with over one year of experience in building custom websites and web applications. I specialize in front-end development using HTML, CSS, JavaScript, Bootstrap, Tailwind, SASS, Git and Github, React, Redux and Redux toolkit.",
    btnText: "Hire Me",
  },
  Contact: {
    title: "Contact Me",
    subtitle: "GET IN TOUCH",
    social_media: [
      {
        text: "grandlaz1999@gmail.com",
        icon: GrMail,
        link: "mailto:grandlaz1999@gmail.com",
      },
      {
        text: "+20 1284077353",
        icon: MdCall,
        link: "https://wa.me/201284077353",
      },
      {
        text: "",
        icon: BsInstagram,
        link: "",
      },
    ],
  },
  Footer: {
    text: "All © Copy Right Reserved 2023",
  },
};
