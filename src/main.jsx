import { createRoot } from 'react-dom/client'
import React from 'react'


let div = document.getElementById("root");


let Heading = ()=>{
  return (

    <h1>Welcome to React Web Development</h1>
  )
}

let Para = ()=>{
  return (

    <p>React is a JavaScript library used to build fast, interactive, and reusable user interfaces. It allows developers to break the UI into small independent components.</p>
  )
}

let Img = ()=>{
  return (
    <img width={200} src="/vite.svg" alt="" />
  )
}

let List = ()=>{
  return (
    <div>
    <h3>Advantages of React</h3>
    <ul>
      <li>Component-based architecture</li>
      <li>Reusable code</li>
      <li>Easy to learn and maintain</li>
      <li>Strong developer community support</li>
      <li>Supports JSX for easy UI creation</li>
      <li>Large ecosystem of libraries and tools</li>

    </ul>
    </div>
  )

}

let Table = ()=>{
  return (

    <div>
    <h3>Comparison of Web Technologies</h3>
    <table border={2} cellPadding={5} cellSpacing={5}>
      <tr>
        <td>Technology</td>
        <td>Type</td>
        <td>Usage</td>
      </tr>
      <tr>
        <td>HTML</td>
        <td>Markup Language</td>
        <td>Provides structure for web pages</td>
      </tr>


      <tr>
        <td>CSS</td>
        <td>Style Sheet</td>
        <td>Adds styling and layout</td>
      </tr>
      <tr>
        <td>Javascript</td>
        <td>Programming Language</td>
        <td>Adds interactivity</td>
      </tr>
      <tr>
        <td>React</td>
        <td>JavaScript Library</td>
        <td>Builds reusable UI components</td>
      </tr>
    </table>
  </div>
  )
}


createRoot(div).render(
  <div>
    <Heading/>
    <Para/>
    <Img/>
    <List/>
    <Table/>
  </div>
);
