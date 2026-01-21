import React from 'react'
import { Bookmark } from 'lucide-react'
import Card from './components/Card'
import User from './components/User'

// const arr =[10,12,13,14]
// const arr = [
//   {
//     user: "Bimal",
//     age: 34
//   },
//   {
//     user: "Aalu",
//     age: 34
//   }, {
//     user: "Hari",
//     age: 34
//   }, {
//     user: "Kaka",
//     age: 34
//   }]

// arr.map(function (ele) {
//   console.log(ele)
//   // console.age(ele.user) give me all name
// })
const jobOpenings = [
  {
    id: 1,
    companyName: "Google",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    datePosted: "5 days ago",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: "NRs. 12000/hr",
    location: "Kathmandu, Nepal"
  },
  {
    id: 2,
    companyName: "Meta (Facebook)",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Logo.svg",
    datePosted: "2 weeks ago",
    tag: "Full Time",
    tag2: "Mid Level",
    pay: "NRs. 10000/hr",
    location: "Lalitpur, Nepal"
  },
  {
    id: 3,
    companyName: "Amazon",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    datePosted: "10 days ago",
    tag: "Part Time",
    tag2: "Junior Level",
    pay: "NRs. 8500/hr",
    location: "Kathmandu, Nepal"
  },
  {
    id: 4,
    companyName: "Apple",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
    datePosted: "3 weeks ago",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: "NRs. 15000/hr",
    location: "Kathmandu, Nepal"
  },
  {
    id: 5,
    companyName: "Netflix",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    datePosted: "1 week ago",
    tag: "Part Time",
    tag2: "Mid Level",
    pay: "NRs. 11000/hr",
    location: "Lalitpur, Nepal"
  },
  {
    id: 6,
    companyName: "Microsoft",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
    datePosted: "10 weeks ago",
    tag: "Full Time",
    tag2: "Junior Level",
    pay: "NRs. 9000/hr",
    location: "Kathmandu, Nepal"
  },
  {
    id: 7,
    companyName: "Tesla",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
    datePosted: "4 days ago",
    tag: "Full Time",
    tag2: "Senior Level",
    pay: "NRs. 14000/hr",
    location: "Kathmandu, Nepal"
  },
  {
    id: 8,
    companyName: "Spotify",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/2/26/Spotify_logo_with_text.svg",
    datePosted: "6 days ago",
    tag: "Part Time",
    tag2: "Junior Level",
    pay: "NRs. 8000/hr",
    location: "Lalitpur, Nepal"
  },
  {
    id: 9,
    companyName: "Adobe",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/a/ad/Adobe_Logo.svg",
    datePosted: "2 days ago",
    tag: "Full Time",
    tag2: "Mid Level",
    pay: "NRs. 10500/hr",
    location: "Kathmandu, Nepal"
  },
  {
    id: 10,
    companyName: "IBM",
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IBM_logo.svg",
    datePosted: "8 weeks ago",
    tag: "Full Time",
    tag2: "Junior Level",
    pay: "NRs. 7500/hr",
    location: "Kathmandu, Nepal"
  }
];

// console.log(jobOpenings)
//passing an array 
export default function App() {
  return (
    <div className="parent">
        {/* {jobOpenings.map(function(bimal){ */}
        {jobOpenings.map(function(bimal){
        // {jobOpenings.map(function(bimal,index){
          //index or it can be anything that we want 





          //note we cannot direct print bimal because object cannot be direct print 
          //instead of using bimal we use dot opertaion like bimal.name bimal.pay
          //  return bimal

          // return <h1>{bimal.pay}</h1>

          //hence the oyutput come in this


          //parent card

//this catrd think all are the crads but donot identify which one so we passed key on this 
//


//we can directly pass key after the Card <Card key ={index} ............./> but we are professional so we pass key inside div


          return <Card company ={bimal.companyName} post ={bimal.post} garnetime = {bimal.tag} garnetime2 = {bimal.tag2}
          paisa ={bimal.pay} thau = {bimal.location}   datehaleko ={bimal.datePosted}  logo = {bimal.brandLogo}/> })}





    </div>

  )
}
//  <div>
// // {/* <>
// //   {/* <Card /> */}
// //   <User />
// // </>     */}
// // //  </div>




//       {/* <User name ="Bimal " />
//       <User name ="Aalu  " />
//       <User name ="Hari  " />
//       <User name ={arr[2]}  /> 
//       This will return arr.map 4 times 
//       */}



//       {/* {arr.map(function(ele) {
//         // return "Bimal" this print my name bimal four times
// // THis will print the value of the items inside arr
//         return <h1>{ele}</h1> */}
//       {/* //we can also perform arithemetic operation on this that is 
// //return ele*2 

// //This gives every value multiplying by 2
//  */}

//       {/* })} */}
